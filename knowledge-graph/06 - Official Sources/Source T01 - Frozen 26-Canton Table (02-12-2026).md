---
type: source
source_id: "T01"
publisher: "START Global, based on cantonal law and pharmaSuisse"
doc_type: "Data table (Excel, 5 sheets, 208 rules)"
language: "EN"
version_date: "Freeze date 02.12.2026"
retrieved_on: "02.12.2026"
authority_rank: "2 - Frozen Compiled Dataset (Cantonal Text Prevails)"
source_url: "Cantonal sources listed per row in sheet 'Rules'"
aliases:
  - "T01"
  - "02_Cantonal_table.xlsx"
  - "Frozen 26-Canton Table"
  - "Cantonal Table 02.12.2026"
  - "Kantonstabelle 02.12.2026"
  - "Tableau cantonal 02.12.2026"
tags:
  - gsk/source
  - source/frozen-table
  - layer/cantonal
---

# Source T01 — Frozen 26-Canton Table (`02_Cantonal_table.xlsx`, Frozen `02.12.2026`)

> [!info] Forensic Dataset Metadata (`04_Sources_metadata.xlsx` — Row `T01`)
> - **File:** `data/02_Cantonal_table.xlsx` (`35,244 bytes`, 5 sheets, internal hackathon pack — kept `.gitignore`d!)
> - **SHA-256 Fingerprint:** `5a4e61943237ce543630a607a73a504b04f8eba51c12b78ed183eafb378f126f`
> - **Publisher / Compiler:** START Global, compiled from primary cantonal legal texts + [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11|pharmaSuisse (Stand 11.11.2026)]]
> - **Freeze Date:** `02.12.2026` *(nothing added during the hackathon)* | **Language:** `EN`
> - **Audit Status:** **100% forensically verified** — **0 internal mismatches** between `Overview`, `Rules`, `Cantons`, and `pharmaSuisse 11.11.2026`!

---

## Workbook Schema (All 5 Sheets Verified)

| Sheet Name | Row Count | Exact Structure & Role in Deterministic Compiler (`scripts/build-cantonal-pack.py`) |
| :--- | :---: | :--- |
| **`README`** | 19 rows | Governance rules: freeze date `02.12.2026`, `Y / F / N` legend, **explicit cantonal-text-prevails-over-pharmaSuisse rule**, explicit separation of *"may pharmacist vaccinate"* vs *"does OKP pay from 2027"*. |
| **`Overview`** | 26 cantons + 3 summary rows | Human-readable `26 × 8` lookup grid (`Allowed`, `Follow-up doses only`, `Not in cantonal list`, `Overall status`). Verified 0 mismatches against `Rules`. |
| **`Rules`** | **208 rows** (`26 × 8`) | Machine-readable canonical table keyed by `canton\|vaccine`. Columns: `Key`, `Canton`, `Canton name`, `Vaccine`, `Pharmacist may vaccinate`, `Min. age`, `Prescription needed`, `Vaccine-specific note`, `pharmaSuisse 11.11.2026`, `Status`, `Source`, `Source URL`, `Source date`. |
| **`Cantons`** | **26 rows** | Canton-wide `General conditions` (pregnancy, immunodeficiency, autoimmune, live vaccines, off-label, departmental permit, healthy-only clauses), legal source name/URL/date, `Second check`, `Status`. |
| **`National_2027`** | **8 rows** | Summary of federal `01.01.2027` OKP pharmacy rules (`Art. 4a Abs. 1 Bst. e & Abs. 1bis`, `Art. 12a Abs. 4`, pharmacist diploma/FPH qualification, 7 medical-order exceptions, `Art. 24 Abs. 3 HMG` cantonal gate), pointing to [[Source D03 - BAG Commentary KLV Amendments 2026-2027\|D03]] & [[Source D02 - KLV Art 12a Reference Document 2027\|D02]]. |

---

## Global Forensic Statistics Across All 208 Rules (`26 Cantons × 8 Mandatory Vaccines`)

| Metric | Exact Count | Breakdown |
| :--- | :---: | :--- |
| **`Allowed` (`Y`)** | **171 / 208** | Prescription: `"No, if the canton's general conditions are met"` (`170` with `Min. age = 16`; **`1` with `Min. age = 65` → `NE \| Herpes zoster`!**) |
| **`Follow-up doses only` (`F`)** | **5 / 208** | Prescription: `"Yes for the first dose (doctor)"` → **`GR`** (`dTpa`, `Pneumococcal`, `Meningococcal`) + **`VD`** (`Herpes zoster`, `dTpa` no-IPV) |
| **`Not in cantonal list` (`N`)** | **32 / 208** | Prescription: `"Yes, doctor only"` → `RSV` (15), `Meningococcal` (7), `Pneumococcal` (6), `Herpes zoster` (3: `FR, GL, SG`), `dTpa` (1: **`GL`**!) |
| **Cantons allowing `8/8`** | **11 cantons** | `BE, BL, BS, GE, LU` *(repealed 2020 F-only on `01.05.2025`!)*, `NW*, SO, SZ, TI*, VS, ZH` |
| **Cantons with `dTpa-IPV` banned** | **3 cantons** | `FR` (`dTpa` YES, `IPV` NO) · `VD` (`dTpa` F-only, `IPV` NO) · `GL` (neither `dTpa` nor `IPV`!) |
| **Cantonal vs `pharmaSuisse` Conflicts** | **3 cells (`1 canton`)** | **ONLY [[Canton NE - Neuchâtel]]:** `NE\|Pneumococcal` (N vs Y), `NE\|Meningococcal` (N vs Y), `NE\|Herpes zoster` (`Min. age 65` vs `16+`)! |
| **`pharmaSuisse only` Rows** | **58 / 208** | 6 full cantons (`48 rows`: `AI, JU, NW, OW, SH, VD`) + `GL` (`4`) + `SG` (`2`) + `TI` (`4`: `HZ, Pneu, Men, RSV`) |
| **General-Text Conservative RSV Blocks** | **3 / 208** | `AR\|RSV`, `TG\|RSV`, `UR\|RSV` (`Confirmed (pharmaSuisse; cantonal text is general)`) |

---

## Mandatory First-Class Schema Extraction (Zero Free-Text Rules Ignored!)

> [!tip] Why Compiling `T01` Into Typed Fields Beats Every Naive Spreadsheet Lookup
> Critical legal traps are buried inside `General conditions` and `Vaccine-specific note` strings in `T01` ([[Cantonal Flip-One-Fact Traps]] & [[Deterministic Kleene-K3 Rule Engine Spec]]):
> - `minAgeOverride: 65` → **`NE | HZ`** (ONLY rule with `Min. age != 16`!)
> - `ageRuleMode: "per_product_smpc"` → **`AG | COVID-19`** (cantonal age per SmPC vs federal OKP strict `≥16`!)
> - `allowsPolioCombination: false` → **`FR, VD, GL`**
> - `requiresImmunocompetent: true` → **`GR | HZ`** (plus canton-wide `immunodeficiencyExcluded` in **`AR, SG, TI, ZH`**!)
> - `autoimmuneExcluded: true` → **`AR, SG, ZH`**
> - `offLabelExcluded: true` → **`ZH`** (blocks off-label `PCV20` `18–64` and `Bexsero®` `≥25`!)
> - `pregnancyPolicy`: 5-way exhaustive partition (`explicitly_banned`: `AG, BL, SG, SO, TI`; `excluded_unless_prescribed`: `AR, ZH`; `not_checked_assume_non_pregnant`: `AI, JU, NW, OW, SH, VD`; `implicit_healthy_or_no_risk`: `BE, FR, GL, GR, LU, NE, SZ, UR, VS, ZG`; `not_specified`: `BS, GE, TG`) — overlaid by Federal `Art. 4a Abs. 1bis` requiring a doctor's order nationwide!
> - `planReferenceMode: "frozen_swiss_plan_snapshot"` → **`ZG`** (`21.12.2023` — pre-RSV!)
> - `requiresDepartmentalPermit: true` → **`TG`**

---

## Related Notes
- [[Official Sources Index]] | [[Official Sources Catalog.base]] | [[Cantons Index]] | [[26 Cantons Matrix.base]]
- [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] | [[Source D03 - BAG Commentary KLV Amendments 2026-2027]]
- [[Cantonal Flip-One-Fact Traps]] | [[Epistemic Provenance & Conflict Handling]] | [[Deterministic Kleene-K3 Rule Engine Spec]]
