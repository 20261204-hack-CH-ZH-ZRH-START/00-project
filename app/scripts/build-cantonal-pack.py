#!/usr/bin/env python3
"""
Deterministically compile GSK frozen 02_Cantonal_table.xlsx and 04_Sources_metadata.xlsx
into Zod-ready typed JSON packs for the Trusted Vaccine Navigator.
Zero third-party Python dependencies required (stdlib zipfile + xml + hashlib).
"""
import hashlib
import json
import re
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

ROOT = Path("/Users/lundrimazemi/Desktop/hackathon/hack-start")
DATA_DIR = ROOT / "data"
PACK_DIR = ROOT / "app/src/data/packs"
PACK_DIR.mkdir(parents=True, exist_ok=True)

VACCINE_NAME_MAP = {
    "Influenza": "influenza",
    "COVID-19": "covid19",
    "TBE (FSME)": "fsme",
    "Herpes zoster (shingles)": "herpes_zoster",
    "Diphtheria-tetanus-pertussis booster (± polio)": "dtpa",
    "Pneumococcal": "pneumococcal",
    "Meningococcal": "meningococcal",
    "RSV": "rsv",
}

AUTH_MAP = {
    "Allowed": "allowed",
    "Follow-up doses only": "follow_up_doses_only",
    "Not in cantonal list": "not_in_cantonal_list",
    "Not allowed": "not_in_cantonal_list",
}

RX_MAP = {
    "No, if the canton's general conditions are met (see Cantons)": "none_if_general_conditions_met",
    "Yes for the first dose (doctor)": "first_dose_doctor_only",
    "Yes, doctor only": "doctor_only",
}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def read_xlsx(path: Path) -> dict[str, list[list[str]]]:
    with zipfile.ZipFile(path) as z:
        ss: list[str] = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            ns = {"a": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
            for si in root.findall("a:si", ns):
                ss.append("".join(t.text or "" for t in si.findall(".//a:t", ns)))
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        ns = {
            "a": "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
            "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        }
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        relmap = {r.attrib["Id"]: r.attrib["Target"] for r in rels}
        out: dict[str, list[list[str]]] = {}
        for sh in wb.findall(".//a:sheet", ns):
            name = sh.attrib["name"]
            rid = sh.attrib["{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"]
            tgt = relmap[rid].lstrip("/")
            if not tgt.startswith("xl/"):
                tgt = "xl/" + tgt
            sroot = ET.fromstring(z.read(tgt))
            rows: list[list[str]] = []
            for row in sroot.findall(".//a:sheetData/a:row", ns):
                rvals: list[str] = []
                # Handle sparse cells by column letter
                for c in row.findall("a:c", ns):
                    ref = c.attrib.get("r", "")
                    col_letters = re.sub(r"\d+", "", ref)
                    col_idx = 0
                    for ch in col_letters:
                        col_idx = col_idx * 26 + (ord(ch) - ord("A") + 1)
                    col_idx -= 1
                    while len(rvals) < col_idx:
                        rvals.append("")
                    t = c.attrib.get("t")
                    v = c.find("a:v", ns)
                    if v is None:
                        is_el = c.find("a:is", ns)
                        val = "".join(x.text or "" for x in is_el.findall(".//a:t", ns)) if is_el is not None else ""
                    elif t == "s":
                        val = ss[int(v.text)]
                    else:
                        val = v.text or ""
                    rvals.append(val.strip())
                rows.append(rvals)
            out[name] = rows
        return out


def pad(row: list[str], n: int) -> list[str]:
    return row + [""] * max(0, n - len(row))


def map_canton_provenance(status: str) -> str:
    s = status.lower()
    if "prevails" in s:
        return "cantonal_prevails_disagreement"
    if "older cantonal" in s:
        return "older_cantonal_plus_pharmasuisse"
    if "pharmasuisse only" in s:
        return "pharmasuisse_only"
    if "pharmasuisse" in s:
        return "cantonal_plus_pharmasuisse"
    return "cantonal_confirmed"


def map_row_provenance(status: str) -> str:
    s = status.lower()
    if "prevails" in s:
        return "cantonal_prevails_disagreement"
    if "cantonal text is general" in s:
        return "pharmasuisse_conservative_on_general_text"
    if "older cantonal" in s:
        return "older_cantonal_plus_pharmasuisse"
    if "pharmasuisse only" in s:
        return "pharmasuisse_only"
    if "pharmasuisse" in s:
        return "cantonal_plus_pharmasuisse"
    return "cantonal_confirmed"


def build_cantonal_pack():
    xlsx_path = DATA_DIR / "02_Cantonal_table.xlsx"
    sheets = read_xlsx(xlsx_path)

    cantons = []
    for raw in sheets["Cantons"][1:]:
        row = pad(raw, 8)
        code, name, general, src_name, src_url, src_date, second_check, status = row[:8]
        if not code:
            continue
        gl = general.lower()

        # Exact partition verified in audit_cantons.md
        if code in {"AG", "BL", "SG", "SO", "TI"}:
            preg = "explicitly_banned"
        elif code in {"AR", "ZH"}:
            preg = "excluded_unless_prescribed"
        elif code in {"AI", "JU", "NW", "OW", "SH", "VD"}:
            preg = "not_checked_assume_non_pregnant"
        elif code in {"BS", "GE", "TG"}:
            preg = "not_specified_in_cantonal_summary"
        else:
            preg = "implicit_healthy_or_no_risk"

        if "completed their 16th year" in gl:
            age_wording = "completed_16th_year"
        elif "over 16" in gl:
            age_wording = "over_16"
        elif "at least 16" in gl:
            age_wording = "at_least_16"
        else:
            age_wording = "from_16"

        if code in {"AG", "FR", "GL", "NE", "SG", "SZ", "TI"}:
            plan_mode = "explicit_closed_list"
        elif code == "ZG":
            plan_mode = "frozen_swiss_plan_snapshot"
        elif code == "GR":
            plan_mode = "follow_up_catch_all"
        elif code in {"AI", "JU", "NW", "OW", "SH", "VD"}:
            plan_mode = "unknown_pharmasuisse_only"
        else:
            plan_mode = "dynamic_swiss_plan"

        pre2027_note = None
        if code == "GE":
            pre2027_note = "Cantonal page (03.07.2026) notes that prior to the 01.01.2027 federal reform, a doctor's prescription is required if reimbursed by OKP."
        elif code == "TI":
            pre2027_note = "Cantonal summary (2024) notes vaccine and administration paid by patient under the pre-2027 regime."

        non_gsk_note = "Hepatitis follow-ups only if first dose was administered by a doctor." if code == "UR" else None

        cantons.append({
            "cantonCode": code,
            "cantonName": name,
            "defaultMinAge": 16,
            "ageBoundaryWording": age_wording,
            "pregnancyPolicy": preg,
            "immunodeficiencyExcluded": code in {"AR", "SG", "TI", "ZH"},
            "autoimmuneExcluded": code in {"AR", "SG", "ZH"},
            "contraindicationExcluded": code in {"AR", "SG", "ZH"},
            "liveVaccinesExcluded": code in {"AR", "ZH"},
            "offLabelExcluded": code == "ZH",
            "requiresHealthyPatient": code in {"AG", "BE", "GL", "NE", "SZ", "UR", "ZG", "AI", "JU", "NW", "OW", "SH", "VD"},
            "requiresNoParticularRisk": code in {"FR", "GL", "GR", "LU", "NE", "SO", "VS"},
            "requiresDepartmentalPermit": code == "TG",
            "planReferenceMode": plan_mode,
            "pre2027ReimbursementNote": pre2027_note,
            "nonGsk8FollowUpNote": non_gsk_note,
            "provenanceTier": map_canton_provenance(status),
            "rawStatus": status,
            "rawGeneralConditions": general,
            "sourceName": src_name,
            "sourceUrl": src_url,
            "sourceDate": src_date,
            "isOlderThan2025": code in {"GL", "SG", "NE", "UR", "ZG", "FR", "TG", "TI"},
            "cantonalTextUnverified": code in {"AI", "JU", "NW", "OW", "SH", "VD"},
            "hasSecondaryListSource": code == "BE",
            "isUndatedSource": code == "VS",
            "secondCheckNote": second_check,
            "isFsmeRiskCanton": code != "TI",  # ONLY TI is outside BAG FSME risk zone (GE joined 2024!)
        })

    rules = []
    for raw in sheets["Rules"][1:]:
        row = pad(raw, 13)
        key, code, cname, vname, may_vax, min_age_s, rx_s, note, ps_s, status, src_name, src_url, src_date = row[:13]
        if not key:
            continue
        vid = VACCINE_NAME_MAP[vname]
        auth = AUTH_MAP[may_vax]
        ps_auth = AUTH_MAP[ps_s]
        rx = RX_MAP[rx_s]

        min_age_override = None
        if min_age_s.isdigit():
            val = int(min_age_s)
            if val != 16:
                min_age_override = val

        if auth == "not_in_cantonal_list":
            age_mode = "not_applicable"
        elif code == "AG" and vid == "covid19":
            age_mode = "per_product_smpc"
        else:
            age_mode = "fixed_min_age"

        allows_polio = None
        if vid == "dtpa":
            allows_polio = code not in {"FR", "VD", "GL"}

        disagrees = (auth != ps_auth) or (code == "NE" and vid == "herpes_zoster")
        disagreement_type = None
        if disagrees:
            disagreement_type = "age_limit_mismatch" if (code == "NE" and vid == "herpes_zoster") else "status_mismatch"

        rules.append({
            "key": key,
            "cantonCode": code,
            "vaccineId": vid,
            "cantonalAuthorization": auth,
            "prescriptionRequirement": rx,
            "minAgeOverride": min_age_override,
            "ageRuleMode": age_mode,
            "allowsPolioCombination": allows_polio,
            "requiresImmunocompetent": (code == "GR" and vid == "herpes_zoster") or (code in {"AR", "SG", "TI", "ZH"}),
            "nonLiveOnlyVaccineConstraint": (code == "GR" and vid == "herpes_zoster") or (code in {"AR", "ZH"}),
            "singleDoseFollowUpInapplicable": (code == "GR" and vid == "rsv"),
            "pharmaSuisseStatus": ps_auth,
            "disagreesWithPharmaSuisse": disagrees,
            "disagreementType": disagreement_type,
            "generalTextConservativeExclusion": (code in {"AR", "TG", "UR"} and vid == "rsv"),
            "rowProvenanceTier": map_row_provenance(status),
            "rawStatus": status,
            "sourceName": src_name,
            "sourceUrl": src_url,
            "sourceDate": src_date,
            "rawNote": note,
        })

    national_2027 = []
    for raw in sheets["National_2027"][1:]:
        row = pad(raw, 3)
        if row[0]:
            national_2027.append({"topic": row[0], "rule": row[1], "source": row[2]})

    # Strict build-time invariant assertions (zero silent drift!)
    assert len(cantons) == 26, f"Expected 26 cantons, got {len(cantons)}"
    assert len(rules) == 208, f"Expected 208 rules, got {len(rules)}"
    allowed = sum(1 for r in rules if r["cantonalAuthorization"] == "allowed")
    followup = sum(1 for r in rules if r["cantonalAuthorization"] == "follow_up_doses_only")
    blocked = sum(1 for r in rules if r["cantonalAuthorization"] == "not_in_cantonal_list")
    ps_only = sum(1 for r in rules if r["rowProvenanceTier"] == "pharmasuisse_only")
    conflicts = [r["key"] for r in rules if r["disagreesWithPharmaSuisse"]]
    assert (allowed, followup, blocked) == (171, 5, 32), f"Unexpected counts: {(allowed, followup, blocked)}"
    assert ps_only == 58, f"Expected 58 pharmaSuisse-only rows, got {ps_only}"
    assert len(conflicts) == 3 and all(c.startswith("NE|") for c in conflicts), f"Unexpected conflicts: {conflicts}"

    pack = {
        "packVersion": "2026-12-02-frozen",
        "sourceFile": "02_Cantonal_table.xlsx",
        "sourceSha256": sha256_file(xlsx_path),
        "stats": {
            "totalCantons": len(cantons),
            "totalRules": len(rules),
            "allowed": allowed,
            "followUpOnly": followup,
            "notInCantonalList": blocked,
            "pharmaSuisseOnlyRows": ps_only,
            "disagreementRows": len(conflicts),
        },
        "cantons": cantons,
        "rules": rules,
        "national2027": national_2027,
    }
    out_path = PACK_DIR / "pack-cantonal-26.json"
    out_path.write_text(json.dumps(pack, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[OK] Wrote {out_path} ({len(cantons)} cantons, {len(rules)} rules: {allowed}/{followup}/{blocked}, {ps_only} pS-only, {len(conflicts)} NE conflicts)")


def build_sources_pack():
    meta_path = DATA_DIR / "04_Sources_metadata.xlsx"
    sheets = read_xlsx(meta_path)
    docs = []
    links = []
    for raw in sheets["Sources"][1:]:
        row = pad(raw, 11)
        sid, folder, fname, title, publisher, dtype, lang, ver, usage, url, retrieved = row[:11]
        if not sid:
            continue
        if sid.startswith("L"):
            links.append({
                "id": sid,
                "title": title,
                "publisher": publisher,
                "language": lang,
                "usage": usage,
                "url": url,
                "retrievedOn": retrieved,
            })
        elif sid.startswith("D") or sid == "T01":
            fpath = DATA_DIR / ("" if folder == "(root)" else folder) / fname
            file_hash = sha256_file(fpath) if fpath.exists() else None
            docs.append({
                "id": sid,
                "fileName": fname,
                "title": title,
                "publisher": publisher,
                "docType": dtype,
                "language": lang,
                "versionDate": ver,
                "usage": usage,
                "sourceUrl": url,
                "retrievedOn": retrieved,
                "sha256": file_hash,
            })

    pack = {
        "packVersion": "2026-12-02-frozen",
        "freezeDate": "2026-12-02",
        "referenceEvaluationDate": "2026-12-05",
        "federalReformEffectiveDate": "2027-01-01",
        "metadataSha256": sha256_file(meta_path),
        "documents": docs,
        "externalLinks": links,
    }
    out_path = PACK_DIR / "pack-sources.json"
    out_path.write_text(json.dumps(pack, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[OK] Wrote {out_path} ({len(docs)} frozen docs, {len(links)} approved external links)")


if __name__ == "__main__":
    build_cantonal_pack()
    build_sources_pack()
