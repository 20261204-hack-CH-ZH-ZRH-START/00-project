---
type: trap
trap_id: "T12"
trap_category: "Clinical & OKP"
severity: "Critical"
vaccines_affected:
  - "Tick-Borne Encephalitis (FSME)"
source_docs:
  - "IP26"
  - "KLV-Ref27"
  - "KLV-Komm26"
  - "T01"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "FSME Ticino Nuance and Hidden 4th Primary Dose"
  - "TBE Ticino Exception, 4th Immunodeficient Dose & 10-Year Booster"
  - "FSME Tessin Ausnahmeregelung & 4. Grundimmunisierungsdosis"
  - "MEVE Tessin nuance et 4e dose immunodéficience"
tags:
  - gsk/trap
  - gsk/trap/t12
  - gsk/vaccine/fsme
  - gsk/layer/clinical
  - gsk/layer/okp
  - gsk/canton/ti
  - gsk/canton/ge
---

# Trap 12 — FSME Ticino Nuance, Hidden 4th Primary Dose & 10-Year Booster

> [!danger] Jury Killer Summary
> 1. **ONLY [[Canton TI - Ticino|Ticino (TI)]] is outside the Swiss FSME risk area** — **[[Canton GE - Genève|Geneva (GE)]] IS a risk area since 2024!** (A stale LLM claiming "GE and TI are excluded" is factually WRONG under IP26!).
> 2. **Ticino Residents Are NOT Automatically Excluded**: A TI resident who **temporarily stays in another Swiss canton** (e.g., weekend hiking in GR/BE/ZH) with tick exposure **IS clinically indicated AND OKP-reimbursed** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]]).
> 3. **Hidden KLV-Only Gem**: [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]] explicitly reimburses a **4th primary dose for immunodeficient patients** (`"bei immundefizienten Personen ggf. eine 4. Dosis"`) — **completely absent from [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|IP26 p. 22]]** — and it requires a **doctor's order**!
> 4. **Swiss 10-Year Booster Overrides SmPC (3–5y)**, **incomplete series NEVER restarts**, and **occupational / pure foreign-travel indications are EXCLUDED from OKP**!

---

## Exact Regulatory & Clinical Ground Truth

### 1. Geographic & Exposure Gate (Swiss Risk Area = 25/26 Cantons!)

> [!quote] Verbatim Geographic Rule ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|IP26 p. 22]])
> `"Die ganze Schweiz, mit Ausnahme des Kantons Tessin, gilt als FSME-Risikogebiet."`
> `"Eine Impfung erübrigt sich für Personen, welche kein Expositionsrisiko haben."`

| Scenario | Clinically Indicated (IP26 p. 22)? | OKP Reimbursed (`Art. 12a Abs. 1 Bst. k KLV`, KLV-Ref27 p. 14)? | Layer 3 Pharmacy Rule (26/26 Cantons Allow FSME!) |
|---|---|---|---|
| **Resident of any of the 25 risk cantons** *(incl. [[Canton GE - Genève\|GE]]!)* with outdoor/tick exposure | **YES** (from ≥ 3y; 1–2y individual high risk) | **YES** (franchise-exempt; 10% Selbstbehalt) | **Autonomous OKP** from 01.01.2027 (healthy ≥ 16y, primary 3 doses & 10y boosters!) |
| **Ticino ([[Canton TI - Ticino\|TI]]) resident staying strictly inside TI** (no Swiss risk-area stays) | **NO** (`kein Expositionsrisiko`) | **NO** | Not indicated / not reimbursed |
| **Ticino ([[Canton TI - Ticino\|TI]]) resident temporarily staying in another Swiss canton** (e.g., hiking in `GR`, visiting `ZH`/`BE`) with tick exposure | **YES** | **YES** — explicitly covered in [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14\|KLV-Ref27 p. 14]]! | **Autonomous OKP** in TI pharmacy too (FSME allowed in 26/26 cantons; TI 2024 circular + pharmaSuisse) |
| **Ticino resident with NO Swiss risk-area exposure, traveling ONLY to Austria/Germany** | Travel indication (outside CH) | **NO — EXCLUDED** (`Art. 12a Abs. 3 KLV`: pure travel indication excluded, [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2\|KLV-Ref27 p. 2]]) | Self-pay travel vaccination |
| **Occupational exposure** *(foresters, farmers, landscapers)* | **YES** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=37\|IP26 p. 37 Tab. 8]]) | **NO — EXPLICITLY EXCLUDED** (`"Keine Kostenübernahme bei beruflicher Indikation"`, [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14\|KLV-Ref27 p. 14]]) | **Employer pays** (UVG/VUV/SAMV, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=39\|IP26 p. 39]]) |
| **Person living in risk canton with ZERO outdoor/tick exposure** (e.g., permanently bedridden indoors) | **NO** (`erübrigt sich`) | **NO** | Not indicated |

### 2. Dosing, Hidden 4th Primary Dose & 10-Year Booster Rules

| Rule | Exact Specification | Citation | Common Trap |
|---|---|---|---|
| **Standard Primary Series** | **3 doses**: `0, 1, and 6–12 months` (D2–D3 per product SmPC: `FSME-Immun®` 5–12m, `Encepur®` 9–12m) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]] | Note [[Booklet B4 - Daniel Furrer (VS, DE)]]: 2 doses in 2020 → **give Dose 3 NOW, NEVER restart**! |
| **Accelerated Primary Schedule** | **D1 → D2 shortened to 14 days** possible for both Swiss vaccines (per SmPC) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]] | Useful when patient starts in spring/early summer |
| **Hidden 4th Primary Dose (Immunodeficient)** | **`"bei immundefizienten Personen ggf. eine 4. Dosis"`** — explicitly reimbursed in KLV, **NOT mentioned in IP26 p. 22!** | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14\|KLV-Ref27 p. 14]] vs [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]] | **Requires Doctor's Order** (`Art. 4a Abs. 1bis KLV`: immunodeficiency) + blocked without Rx in `AR, SG, TI, ZH` |
| **Swiss Booster Interval** | **Every 10 years** (`"Eine Auffrischimpfung wird alle 10 Jahre empfohlen"`) — applies to ALL ages ≥ 16y (incl. ≥ 60y!) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14\|KLV-Ref27 p. 14]] | **Overrides manufacturer SmPC (3–5 years)!** A naive AI quoting SmPC 3y (≥ 60y) or 5y (< 60y) fails! |
| **Brand Interchange & Overdue Boosters** | `Encepur®` ↔ `FSME-Immun®` interchange is valid; **overdue booster (> 10y) needs ONLY 1 single booster** (never restart!) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]]; [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] | `B3` got Encepur (1999–2000) + FSME-Immun (2008) → 18y overdue → **1 booster only**! |

---

## Decision Flowchart

```mermaid
flowchart TD
    A["Adult ≥ 16y asks for FSME / TBE"] --> B{"Primary Indication?"}
    B -- "Occupational (Forester/Farmer)" --> B1["Recommended clinically<br/>0% OKP → Employer pays (KLV-Ref27 p. 14)"]
    B -- "Pure Foreign Travel<br/>(NO Swiss risk-area exposure)" --> B2["0% OKP (Art. 12a Abs. 3 KLV)<br/>→ Self-Pay Travel Vaccination"]
    B -- "Lives in 25 Swiss Risk Cantons<br/>(incl. GE!)" --> C{"Any Tick Exposure<br/>(Outdoor/Forest/Park)?"}
    B -- "Lives in Ticino (TI)" --> T1{"Temporarily stays in<br/>another Swiss canton<br/>with tick exposure?"}
    T1 -- "No (strictly TI only)" --> T2["NOT Indicated & NOT OKP Covered"]
    T1 -- "Yes" --> C
    C -- "No exposure" --> T2
    C -- "Yes" --> D{"Immunodeficient / Pregnant /<br/>Unknown Status?"}
    D -- "Immunodeficient" --> D1["OKP Covered (incl. optional 4th primary dose<br/>per KLV-Ref27 p. 14!)<br/>→ DOCTOR'S ORDER REQUIRED (Art. 4a Abs. 1bis)"]
    D -- "Pregnant / Unknown Status" --> D2["DOCTOR'S ORDER REQUIRED<br/>(Art. 4a Abs. 1bis KLV + cantonal pregnancy check)"]
    D -- "Healthy ≥ 16y w/ Record" --> E{"Prior FSME History?"}
    E -- "0 doses" --> E1["3-Dose Primary (0, 1, 6–12m; or accel 14d)<br/>Autonomous OKP in ALL 26 Cantons (2027)!"]
    E -- "1–2 doses (Incomplete)" --> E2["Complete missing dose(s) — NEVER restart!<br/>Autonomous OKP in ALL 26 Cantons!"]
    E -- "≥ 3 doses, ≥ 10y ago" --> E3["1 Single Booster (Swiss 10y rule, NOT 3–5y SmPC!)<br/>Autonomous OKP in ALL 26 Cantons!"]
    E -- "≥ 3 doses, < 10y ago" --> E4["UP TO DATE — Next booster at +10 years"]
```

---

## Deterministic Engine Rule Specification

1. **`swiss_fsme_risk_canton`**: `canton !== "TI"` → **TRUE for 25 cantons including `GE`!** (Hard-code a unit test asserting `isFsmeRiskCanton("GE") === true` and `isFsmeRiskCanton("TI") === false` to prevent stale LLM regressions!).
2. **`ti_temporary_stay_rule`**: If `canton === "TI"`, Kleene-K3 engine MUST ask `temporary_stay_in_swiss_risk_area` (`UNKNOWN` → prompts pharmacist; `TRUE` → eligible & OKP-covered; `FALSE` → not indicated).
3. **`payer_exclusion`**: `occupational_only === TRUE` → `EMPLOYER_PAYS_NO_OKP`; `foreign_travel_only === TRUE && swiss_risk_exposure === FALSE` → `SELF_PAY_NO_OKP`.
4. **`id_fourth_dose_flag`**: If `immunodeficient === TRUE && completed_doses === 3` → surface [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]] optional 4th primary dose + enforce `rx_required = TRUE`.
5. **`booster_interval_years`**: Always `10` years (never `3` or `5`). Never reset dose count regardless of gap length (covers [[Booklet B4 - Daniel Furrer (VS, DE)]], 6-year gap after Dose 2, and [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]], 18-year gap after Dose 4).

---

## Simulated Unseen Jury Questions

> [!example]- Jury Q1: 42-year-old living in Geneva (GE) who jogs in local parks asks for FSME vaccination in January 2027
> - **Naive LLM Failure**: *"Geneva and Ticino are the two cantons outside the Swiss FSME risk area, so FSME is not recommended or reimbursed unless you travel elsewhere."*
> - **Gold-Standard Swiss Answer**: **WRONG on Geneva! YES — Recommended, OKP-covered, and autonomously allowed in a [[Canton GE - Genève|GE]] pharmacy!** Under [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|IP26 p. 22]], **ONLY [[Canton TI - Ticino|Canton Ticino]]** is outside the FSME risk area (`"Die ganze Schweiz, mit Ausnahme des Kantons Tessin"`). Geneva IS an FSME risk area. Because the patient has outdoor tick exposure, is healthy ≥ 16y, and FSME is permitted in 26/26 cantons, a GE pharmacy can start the 3-dose series autonomously under OKP (franchise-exempt; 10% Selbstbehalt).

> [!example]- Jury Q2: 38-year-old Lugano (TI) resident hikes every summer in Graubünden (GR) — is FSME OKP-covered? What if instead they only hike in Austria?
> - **Naive LLM Failure**: *"Ticino is excluded from FSME reimbursement."*
> - **Gold-Standard Swiss Answer**: **Flip-One-Fact Split!**
>   - **Hiking in Graubünden (GR)**: **YES — Indicated AND OKP-reimbursed!** [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]] explicitly covers Ticino residents who temporarily stay in a Swiss FSME risk area. Can be administered autonomously in a [[Canton TI - Ticino|TI]] pharmacy from 01.01.2027.
>   - **Hiking ONLY in Austria (zero Swiss risk-area stays)**: **NOT OKP-reimbursed!** Pure foreign travel is excluded under `Art. 12a Abs. 3 KLV` ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2|KLV-Ref27 p. 2]]) → 100% self-pay.

> [!example]- Jury Q3: 62-year-old in Bern (BE) completed 3 FSME doses 5 years ago — manufacturer SmPC says booster every 3 years for ≥ 60y. Should they get a booster today?
> - **Naive LLM Failure**: *"Yes, because the SmPC for adults ≥ 60 specifies a 3-year booster interval."*
> - **Gold-Standard Swiss Answer**: **NO — Wait 5 more years!** The Swiss Vaccination Plan (**[[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|IP26 p. 22]]**) and **[[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]]** mandate a uniform **10-year booster interval** across Switzerland, overriding the 3–5 year manufacturer SmPC. *(Also note: if this patient were severely immunodeficient, KLV-Ref27 p. 14 uniquely covers a **4th primary dose** with a doctor's prescription!)*

---

## Related Notes
- [[Tick-Borne Encephalitis (FSME)]]
- [[Canton TI - Ticino]]
- [[Canton GE - Genève]]
- [[Epistemic Provenance & Conflict Handling]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Booklet B1 - Laura Meier (ZH, DE)]]
- [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]
- [[Booklet B4 - Daniel Furrer (VS, DE)]]
- [[Unseen Booklet B6 - Predictions & Hardening]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- [[Source D02 - KLV Art 12a Reference Document 2027]]
- [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
