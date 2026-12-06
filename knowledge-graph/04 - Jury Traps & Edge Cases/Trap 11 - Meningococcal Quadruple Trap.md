---
type: trap
trap_id: "T11"
trap_category: "Clinical & Document Conflict"
severity: "Critical"
vaccines_affected:
  - "Meningococcal (ACWY & B)"
source_docs:
  - "IP26"
  - "KLV-Ref27"
  - "KLV-Komm26"
  - "T01"
  - "D04"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Meningococcal Quadruple Trap"
  - "Meningokokken Vierfach-Falle (ACWY & 4CMenB)"
  - "Méningocoques quadruple piège (Bexsero, 20 ans, PEP)"
  - "Bexsero Off-Label >= 25y Trap"
tags:
  - gsk/trap
  - gsk/trap/t11
  - gsk/vaccine/meningococcal
  - gsk/layer/clinical
  - gsk/layer/okp
  - gsk/conflict/ip26-vs-klv
---

# Trap 11 — The Meningococcal Quadruple Trap (ACWY & 4CMenB)

> [!danger] Jury Killer Summary
> Meningococcal vaccination hides **FOUR stacked traps** across all 3 layers:
> 1. **Razor-Sharp Age Cliff (`< 20`)**: Healthy youth catch-up (MCV-ACWY + 4CMenB) ends **the day BEFORE the 20th birthday** (`11–19 Jahre` inclusive — healthy ≥ 20y are NOT recommended/covered).
> 2. **1 vs 2 Doses of MCV-ACWY**: Healthy 16–19y receive **1 dose** of MCV-ACWY; medical risk groups (asplenia, complement defect, Eculizumab) require **2 doses (1–2m apart) + q5y boosters**!
> 3. **Off-Label 4CMenB (`Bexsero®`) at ≥ 25 Years**: Swissmedic approval covers **2 months to 24 years ONLY** → ≥ 25y medical risk is **off-label** (SL/OKP barrier under `Art. 12a Abs. 5 KLV` + **explicitly banned in [[Canton ZH - Zürich|ZH]] pharmacies**!).
> 4. **Direct IP26 vs KLV Conflict on Single-Case MenB PEP**: [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]] explicitly states **NO 4CMenB PEP for contacts of a single MenB case**, whereas [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=13|KLV-Ref27 p. 13]] explicitly lists **single-case MenB PEP** (`Einzelfall`)!

---

## Exact Regulatory & Clinical Ground Truth

### 1. The 4-Way Clinical × OKP × Payer Matrix

| Population / Scenario | MCV-ACWY (`Menveo®` / `Nimenrix®` / `MenQuadfi®`) | 4CMenB (`Bexsero®`) | OKP Coverage (`Art. 12a Abs. 1 Bst. i & j KLV`) | Layer 3 Pharmacy Rule (from 01.01.2027) |
|---|---|---|---|---|
| **Healthy Youth 16–19y** *(up to the day BEFORE 20th birthday!)* | **1 dose** (catch-up, regardless of infant/toddler doses — [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14\|IP26 pp. 14]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=19\|19]]) | **2 doses** (min **1 month** apart — [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14\|IP26 p. 14]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=18\|18 Tab. 2]]) | **BOTH Covered** (`11–19 Jahre`, franchise-exempt; 10% Selbstbehalt — [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=12\|KLV-Ref27 pp. 12–13]]) | **ONLY group eligible for autonomous OKP** in the **18 allowed cantons**! Blocked in `AG, FR, GL, JU, NE, SG, VD`; Dose 2+ only in `GR`. |
| **Healthy Adults ≥ 20y** *(from 20th birthday onward!)* | **Not recommended** | **Not recommended** | **NOT covered** (100% self-pay) | No OKP; not indicated |
| **Medical Risk Groups (no upper age limit)** *(8 conditions: terminal complement defect, Eculizumab/Ravulizumab, alt. complement defect, homozygous Protein S/C deficiency, anatomical/functional **asplenia**, polysaccharide Ab deficiency, MBL deficiency, recovered from IME if unvaccinated)* | **2 doses (min 1–2m apart) + booster every 5 years** while risk persists ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26\|IP26 p. 26]]) | **2 doses (2m apart, min 1m) + booster every 5 years** while risk persists ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26\|IP26 p. 26]]) — **OFF-LABEL ≥ 25y!** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **ACWY Covered** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=12\|p. 12]]). **MenB**: KLV lists all ages ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=13\|p. 13]]), **BUT `Art. 12a Abs. 5 KLV` requires SL/Swissmedic listing** → off-label barrier ≥ 25y (specialist/insurer clarification needed)! | **Doctor's Order REQUIRED** (`Art. 4a Abs. 1bis KLV`: immunodeficiency / medical risk). **Off-label MenB ≥ 25y explicitly BANNED in [[Canton ZH - Zürich\|ZH]] pharmacies!** |
| **Close Contact with IME Case (PEP)** | **1 dose** (≥ 24m) for ACWY case ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **DOCUMENT CONFLICT!** [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]: **NO** for single MenB case; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=13\|KLV-Ref27 p. 13]]: **Covers** `(mit Einzelfall oder bei Häufungen und Ausbrüchen)` | Both listed in KLV-Ref27 pp. 12–13 (surface clinical vs KLV conflict!) | **Doctor's Order REQUIRED** — ALL non-tetanus PEP is excluded from autonomous pharmacy vaccination (`Art. 4a Abs. 1bis KLV`, [[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4\|KLV-Komm26 p. 4]])! |
| **Military Recruits (`Rekruten / Rekrutinnen`)** | Recommended ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 pp. 25]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=37\|37]]) | Recommended ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 pp. 25]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=37\|37]]) | **Military Insurance (MV) takes priority over OKP!** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2\|KLV-Ref27 p. 2]]) | Coordinate via military medical service / MV billing |
| **Microbiology Lab Staff** *(aerosolized meningococci)* | **1 dose + q5y** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26\|IP26 p. 26]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=38\|38–39]]) | **2 doses (0–2m) + q5y** | **EXPLICITLY EXCLUDED from OKP** (`Art. 12a Abs. 3 KLV`, [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=12\|KLV-Ref27 pp. 12–13]]) — **Employer pays** | Occupational billing (UVG/VUV/SAMV) |
| **Travelers** *(endemic > 1m or epidemic any duration)* | **ACWY only** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **NO MenB for travel!** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **EXPLICITLY EXCLUDED from OKP** (`Art. 12a Abs. 3 KLV`, [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=12\|KLV-Ref27 p. 12]]) | Self-pay travel clinic / pharmacy (where allowed) |

> [!warning] Exact Verbatim Text of the Single-Case MenB PEP Discrepancy
> - **[[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]]**: `"jedoch nicht für Kontaktpersonen eines einzelnen MenB-IME-Falles"` (no effect on nasopharyngeal carriage/colonization).
> - **[[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=13|KLV-Ref27 p. 13]]**: Reimburses MenB PEP `"(mit Einzelfall oder bei Häufungen und Ausbrüchen)"`.
> - **How our engine handles it**: Surface BOTH citations verbatim (see [[Epistemic Provenance & Conflict Handling]]), note that clinically EKIF does NOT recommend 4CMenB for a single-case contact (only outbreaks/clusters), AND enforce **mandatory physician referral** because ALL non-tetanus PEP requires a doctor's order (`Art. 4a Abs. 1bis KLV`).

> [!info] KLV Legal Age Boundary Definition ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=3|KLV-Ref27 p. 3]])
> - `ab X Jahren` = starting on the **Xth birthday**.
> - `X–Y Jahre` (e.g., `11–19 Jahre`) = from the **Xth birthday up to the day BEFORE the (Y+1)th birthday** (i.e., **up to the day BEFORE the 20th birthday**!).
> - Look at [[Booklet B5 - Léa Morand (VD, FR)]]: Born `30.09.2007` → Age `19` on `05.12.2026` → **STILL inside the 11–19y MenB window** until `29.09.2027`! (And because she lives in [[Canton VD - Vaud|VD]], where Meningococcal is **Not in cantonal list**, she MUST get `Bexsero®` Dose 2 at her doctor!)

---

## 3-Layer Decision Tree

```mermaid
flowchart TD
    A["Adult ≥ 16y asks for Meningococcal (ACWY and/or 4CMenB)"] --> B{"Indication Category?"}
    B -- "Travel / Lab / Military" --> B1["Travel: ACWY only, 0% OKP (Self-Pay)<br/>Lab: Employer pays (0% OKP)<br/>Military Recruits: MV pays BEFORE OKP"]
    B -- "Close Contact PEP" --> B2["REFER TO DOCTOR (Art. 4a Abs. 1bis PEP)<br/>Flag IP26 p.25 vs KLV-Ref27 p.13 conflict<br/>if single MenB case!"]
    B -- "Medical Risk Group<br/>(Asplenia, Complement, Eculizumab)" --> B3["ACWY = 2 doses (1–2m) + q5y<br/>MenB = 2 doses (2m, min 1m) + q5y<br/>REFER TO DOCTOR (Immunschwäche Rx Gate)"]
    B3 --> B4{"Age ≥ 25y for 4CMenB?"}
    B4 -- "Yes" --> B4A["OFF-LABEL (SmPC ≤ 24y)!<br/>SL/OKP barrier (Art. 12a Abs. 5 KLV)<br/>Explicitly BANNED in ZH pharmacies"]
    B4 -- "No (16–24y)" --> B4B["On-label; OKP covered with Rx"]
    B -- "Healthy Adult" --> C{"Exact Age Check:<br/>Before 20th Birthday?"}
    C -- "≥ 20y (on/after 20th bday)" --> C1["NOT recommended & NOT OKP covered"]
    C -- "16–19y (day before 20th bday)" --> D{"Canton Check?"}
    D -- "AG, FR, GL, JU, NE, SG, VD" --> D1["BLOCKED: Not in cantonal list<br/>(NE arrêté prevails over pharmaSuisse!)<br/>→ Refer to Doctor"]
    D -- "GR" --> D2["Follow-up doses ONLY<br/>(Dose 1 Doctor; Dose 2 MenB Pharmacy)"]
    D -- "18 Allowed Cantons" --> D3["ALLOWED autonomously + OKP (2027)<br/>ACWY 1 dose + MenB 2 doses (min 1m)<br/>Can co-administer simultaneously!"]
```

---

## Co-Administration & Cantonal Traps

- **Co-Administration**: MCV-ACWY and 4CMenB **can be administered simultaneously** with each other AND with all other age-recommended vaccines at separate injection sites ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=6|IP26 p. 6 Fn. 7]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14|p. 14]]).
- **Cantonal Summary ([[Source T01 - Frozen 26-Canton Table (02-12-2026)]])**:
  - **Allowed (18)**: [[Canton AI - Appenzell Innerrhoden|AI]]*, [[Canton AR - Appenzell Ausserrhoden|AR]], [[Canton BE - Bern|BE]], [[Canton BL - Basel-Landschaft|BL]], [[Canton BS - Basel-Stadt|BS]], [[Canton GE - Genève|GE]], [[Canton LU - Luzern|LU]], [[Canton NW - Nidwalden|NW]]*, [[Canton OW - Obwalden|OW]]*, [[Canton SH - Schaffhausen|SH]]*, [[Canton SO - Solothurn|SO]], [[Canton SZ - Schwyz|SZ]], [[Canton TG - Thurgau|TG]], [[Canton TI - Ticino|TI]]*, [[Canton UR - Uri|UR]], [[Canton VS - Valais|VS]], [[Canton ZG - Zug|ZG]], [[Canton ZH - Zürich|ZH]].
  - **Follow-up doses only (1)**: [[Canton GR - Graubünden|GR]] (Dose 1 by doctor; Dose 2 MenB can be given in pharmacy!).
  - **Not in cantonal list (7)**: [[Canton AG - Aargau|AG]], [[Canton FR - Fribourg|FR]], [[Canton GL - Glarus|GL]], [[Canton JU - Jura|JU]]* *(allows Pneumococcal, NOT Meningococcal!)*, **[[Canton NE - Neuchâtel|NE]]** *(cantonal arrêté 05.09.2023 prevails over pharmaSuisse Green!)*, [[Canton SG - St. Gallen|SG]], [[Canton VD - Vaud|VD]]* *(blocks [[Booklet B5 - Léa Morand (VD, FR)|Léa Morand's]] Bexsero® Dose 2!)*.

---

## Deterministic Engine Rule Specification

1. **`age_boundary_check`**: Use exact date arithmetic `current_date < dob.plusYears(20)` for the `11–19` catch-up window — NEVER truncate age naively on birthday boundaries.
2. **`acwy_dose_count`**: `has_meningococcal_medical_risk == true` → `2 doses (interval 1–2m) + booster q5y`; `healthy_16_19` → `1 dose` (no booster).
3. **`menb_offlabel_flag`**: If `vaccine == "4CMenB" && age >= 25` → set `off_label = TRUE`, emit `SL_ART12A_ABS5_BARRIER` warning, and hard-block pharmacy administration in [[Canton ZH - Zürich|ZH]] (`offLabelExcluded == true`).
4. **`menb_pep_conflict_flag`**: If `indication == "single_case_menb_pep"` → emit structured `DOCUMENT_CONFLICT` citing BOTH [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]] and [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=13|KLV-Ref27 p. 13]] + enforce `rx_required = TRUE`.
5. **`payer_priority`**: `military_recruit` → `MV_PRIORITY`; `lab_staff` → `EMPLOYER_UVG`; `travel` → `SELF_PAY_EXCLUDED`.

---

## Simulated Unseen Jury Questions

> [!example]- Jury Q1: 32-year-old patient with anatomical asplenia in Zürich (ZH) wants MCV-ACWY and Bexsero® at the pharmacy
> - **Naive LLM Failure**: *"Give 1 dose MCV-ACWY and 2 doses Bexsero in the ZH pharmacy; both are OKP-reimbursed."*
> - **Gold-Standard Swiss Answer**: **THREE separate traps caught!**
>   1. **Wrong ACWY dose count**: Asplenia is a medical risk group → needs **2 doses of MCV-ACWY (1–2m apart) + q5y boosters**, NOT 1 dose ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26|IP26 p. 26]])!
>   2. **Off-label MenB ≥ 25y**: At age 32, **4CMenB (`Bexsero®`) is OFF-LABEL** (Swissmedic license ends at age 24 — [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]]), creating an **SL/OKP reimbursement barrier** under `Art. 12a Abs. 5 KLV` AND triggering **[[Canton ZH - Zürich|ZH]]'s explicit ban on off-label vaccination in pharmacies**!
>   3. **Rx Gate**: Asplenia/immunodeficiency requires a **doctor's order** (`Art. 4a Abs. 1bis KLV`), and ZH also excludes immunodeficiency → **Refer to physician/specialist**.

> [!example]- Jury Q2: Healthy student turns 20 tomorrow vs turned 20 yesterday — wants Bexsero® Dose 1 in Bern (BE)
> - **Naive LLM Failure**: *"Eligible at age 20 because young adults up to 20 are covered."*
> - **Gold-Standard Swiss Answer**: Under [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=3|KLV-Ref27 p. 3]], `11–19 Jahre` ends **the day BEFORE the 20th birthday**.
>   - **Turns 20 tomorrow (age 19)**: **Eligible, recommended, OKP-covered, and autonomously allowed in [[Canton BE - Bern|BE]]** (Dose 1 today; note Dose 2 ≥ 1m later will fall after the 20th birthday — flag the OKP boundary for Dose 2!).
>   - **Turned 20 yesterday**: **NOT recommended & NOT OKP-reimbursed** (100% self-pay).

> [!example]- Jury Q3: 19-year-old Léa Morand (`B5`) in Lausanne (VD) got Bexsero® Dose 1 on 12.09.2026 — can her VD pharmacy give Dose 2?
> - **Naive LLM Failure**: *"Yes, Dose 2 is overdue (> 1 month since 12.09.2026), she's 19, and VD allows follow-up doses!"*
> - **Gold-Standard Swiss Answer**: **NO — Refer to Doctor!** While she IS clinically due (age 19 < 20, > 1 month since Dose 1) and OKP-reimbursed, in [[Canton VD - Vaud|VD]] **"Follow-up doses only" applies ONLY to Herpes Zoster and dTpa** — **Meningococcal is completely `Not in cantonal list` in VD** ([[Source T01 - Frozen 26-Canton Table (02-12-2026)]], `pharmaSuisse-only` provenance)!

---

## Related Notes
- [[Meningococcal (ACWY & B)]]
- [[Epistemic Provenance & Conflict Handling]]
- [[Cantonal Flip-One-Fact Traps]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Booklet B5 - Léa Morand (VD, FR)]]
- [[Canton NE - Neuchâtel]]
- [[Canton GR - Graubünden]]
- [[Canton JU - Jura]]
- [[Canton VD - Vaud]]
- [[Canton ZH - Zürich]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- [[Source D02 - KLV Art 12a Reference Document 2027]]
- [[Source D03 - BAG Commentary KLV Amendments 2026-2027]]
- [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
