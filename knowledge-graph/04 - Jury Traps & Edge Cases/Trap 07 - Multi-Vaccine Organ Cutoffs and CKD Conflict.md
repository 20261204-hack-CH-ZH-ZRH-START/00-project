---
type: trap
trap_id: "T07"
trap_category: "Document Conflict"
severity: "Critical"
vaccines_affected:
  - "Influenza"
  - "COVID-19"
  - "Pneumococcal"
  - "RSV"
  - "Herpes Zoster"
source_docs:
  - "D01"
  - "D02"
  - "D05"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Trap 7"
  - "T07"
  - "Multi-Vaccine Organ Cutoffs"
  - "Pneumococcal CKD Stage 3 vs Stage 4 Conflict"
  - "BMI 35 vs 40 Cutoff"
  - "COPD GOLD NYHA Cutoffs"
  - "Niereninsuffizienz Stadium 3 vs 4 Konflikt"
tags:
  - gsk/trap
  - trap/pdf
  - trap/critical
  - trap/conflict
  - trap/clinical
  - trap/pneumococcal
---

# Trap 07 — Multi-Vaccine Organ Cutoffs and CKD Conflict

> [!danger] The Trap (Why 95% of Teams Fail Live)
> **Every single chronic organ disease has DIFFERENT severity cutoffs across Switzerland's adult vaccines — AND the two official federal documents directly CONTRADICT each other on Pneumococcal Chronic Kidney Disease (CKD)!**
>
> Teams that lump comorbidities into coarse boolean checkboxes (`has_ckd`, `has_obesity`, `has_copd`, `has_heart_failure`, `has_diabetes`) FAIL catastrophically on counter edge cases:
> - **Direct Federal Document Conflict (Pneumococcal CKD):** [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27|IP26 p. 27]] recommends Pneumococcal vaccination only from **CKD Stage 4 (`GFR < 30 ml/min`)**, **WHEREAS** [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11|KLV-Ref27 p. 11]] reimburses Pneumococcal vaccination from **CKD Stage 3 (`GFR < 60 ml/min`)**!
> - **BMI Trap:** `BMI 37` qualifies for **COVID-19 (`≥ 35`)**, fails **Influenza (`≥ 40`)**, and is NOT a standalone risk factor for Pneumococcal, RSV, or Herpes Zoster!
> - **COPD & Heart Failure Trap:** `COPD GOLD 2` (stable) qualifies for Flu, COVID-19, and **65–74 RSV**, but FAILS Pneumococcal (`GOLD 3+`) and **18–64 RSV (`GOLD 3+`)**! `HF NYHA II` fails Pneumococcal (`NYHA III/IV`) and 18–64 RSV (`NYHA III+`), requires `NT-ProBNP > 125 pg/ml` for COVID-19, yet qualifies unconditionally for Influenza and 65–74 RSV!

---

## Exact Official Ground Truth & Verbatim Quotes

### 1. Master Multi-Vaccine Organ Cutoff Matrix (Verified Across `IP26`, `KLV-Ref27`, and `RSV26`)

| Organ / Condition | **Influenza** (`IP26 p. 25` / `KLV p. 7–8`) | **COVID-19** (`IP26 p. 29` / `KLV p. 17–18`) | **Pneumococcal** (`IP26 p. 27` vs. `KLV p. 11`) | **RSV** (`RSV26 pp. 7–8`, 0% OKP!) | **Herpes Zoster ≥50y** (`IP26 p. 24` / `KLV p. 19`) |
|---|---|---|---|---|---|
| **Chronic Kidney Disease (CKD)** | **Any** chronic renal insufficiency, dialysis, or nephrotic syndrome | **Stage 3+ (`GFR < 60 ml/min`)** | **CONFLICT!!**<br>• `IP26 p. 27`: **Stage 4+ (`GFR < 30`)**<br>• `KLV p. 11`: **Stage 3+ (`GFR < 60`)**<br>*(Nephrotic syndrome in both)* | **Stage 4+ (`GFR < 30 ml/min/1.73m²`)** (both 18–64 & 65–74) | **ESRD / Dialysis ONLY** (`Nierenerkrankung im Endstadium bzw. bei Dialyse`) |
| **Obesity (BMI)** | **`BMI ≥ 40`** (`morbide Adipositas`) | **`BMI ≥ 35 kg/m²`** | *Not a standalone risk factor* | *Not a standalone risk factor* | *Not a standalone risk factor* |
| **COPD** | **Any COPD** | **GOLD II–IV** | **$\ge$ GOLD 3** (or worsening) | • **18–64:** **GOLD 3+** (or GOLD 1+ w/ frequent exacerbations)<br>• **65–74:** **GOLD 2+** (or GOLD 1+ w/ frequent exacerbations) | **Severe COPD** (`schwerem Asthma/COPD`) |
| **Heart Failure (CHF)** | **Any** heart failure / chronic heart disease | **NYHA II–IV AND `NT-ProBNP > 125 pg/ml`** (or cardiomyopathy of any cause) | **$\ge$ NYHA III/IV** (or worsening) | • **18–64:** **$\ge$ NYHA III**<br>• **65–74:** **$\ge$ NYHA II** | *Not a standalone risk factor* |
| **Diabetes Mellitus** | Diabetes affecting **heart, lung, or kidney** | Diabetes w/ **late complications OR `HbA1c ≥ 8%`** *(or $\ge 2$ CV risk factors incl. DM/HTN)* | Diabetes affecting **heart, lung, or kidney** | • **18–64:** **NONE (`---`)**<br>• **65–74:** Diabetes w/ **end-organ damage** | **Poorly controlled Type 1 Diabetes** (`ungenügend eingestelltem DM Typ 1`) |

### 2. Verbatim Proof of the Direct Federal Conflict (Pneumococcal CKD: Stage 4 vs. Stage 3!)

> [!quote] Layer 1 Clinical Text — IP26, Kap. 3.1.h ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27|p. 27]])
> *"Leber, Niere, Milz, Stoffwechsel:*
> *• Leberzirrhose ab Diagnose*
> *• Asplenie (anatomisch oder funktionell), darunter auch Sichelzellanämie: ab Diagnose*
> *• **Niereninsuffizienz ab Stadium 4 (GFR < 30 ml / min)***
> *• Nephrotisches Syndrom ab Diagnose"*

> [!quote] Layer 2 Binding OKP Text — KLV-Ref27, Kap. 4.8 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11|p. 11]])
> *"Personen bis 5 Jahre und ab 18 Jahren aufgrund einer der folgenden Indikationen:*
> *• Herzinsuffizienz ab NYHA III/IV*
> *• Chronisch obstruktive Pneumopathie ab GOLD Stadium 3*
> *• ...*
> *• **Niereninsuffizienz ab Stadium 3 (GFR < 60 ml/min)***
> *• Nephrotisches Syndrom"*

### 3. Additional Verbatim Cutoff Proofs (`BMI`, `CHF`, `COPD`, `ESRD`)

> [!quote] Obesity Cutoffs — IP26 p. 25 vs. KLV-Ref27 p. 18
> - **Influenza** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=8|KLV-Ref27 p. 8]]): *"Adipositas ab **BMI ≥40**"*
> - **COVID-19** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=29|IP26 p. 29]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=18|KLV-Ref27 p. 18]]): *"Adipositas mit Body-Mass-Index (**BMI**) von **35 kg/m2 oder mehr**"*

> [!quote] Heart Failure Biomarker Gate for COVID-19 — KLV-Ref27, Kap. 4.16 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=17|p. 17]])
> *"Herzinsuffizienz mit Dyspnoe funktionelle Klasse **NYHA II–IV und NT-Pro BNP > 125 pg/ml** oder bei Kardiomyopathie jeglicher Ursache"*

> [!quote] Herpes Zoster Renal Threshold (≥50y) — KLV-Ref27, Kap. 4.17 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19|p. 19]])
> *"Personen ab 50 Jahren mit einer aktuellen oder zukünftigen (insbesondere zellulären) Immunschwäche. Dies betrifft zum Beispiel: ... **Personen mit einer Nierenerkrankung im Endstadium bzw. bei Dialyse**"*

---

## Simulated Unseen Jury Question + Fact-Flip Test

> [!example]- Counter Scenario — The 56-Year-Old Multi-Cutoff Stress Test
> **Jury Prompt:** *"A 56-year-old woman in Bern (`BE`) has CKD Stage 3 (`eGFR 44 ml/min`), `BMI 37 kg/m²`, stable `COPD GOLD 2` (no frequent exacerbations), and `HF NYHA II` (`NT-ProBNP 220 pg/ml`). She is unvaccinated for adult risk vaccines. Which of the 5 risk vaccines (Flu, COVID-19, Pneumococcal, RSV, Herpes Zoster) are clinically recommended AND OKP-covered?"*
>
> **Winning 5-Vaccine Precision Breakdown:**
> 1. **Influenza:** **YES (Clinical + OKP)** — qualifies via CKD, COPD, AND HF NYHA II (even though `BMI 37 < 40` does NOT qualify!).
> 2. **COVID-19:** **YES (Clinical + OKP)** — qualifies via **ALL FOUR** (`CKD Stage 3`, `BMI ≥ 35`, `COPD GOLD II`, `NYHA II + NT-ProBNP > 125`)!
> 3. **Pneumococcal (`PCV21`):** **DIRECT DOCUMENT CONFLICT DISCLOSED!** `COPD GOLD 2`, `HF NYHA II`, and `BMI 37` do **NOT** qualify; on **CKD Stage 3 (`eGFR 44`)**, **IP26 p. 27** requires **Stage 4 (`< 30`)** (so NOT clinically listed in Impfplan 2026), **WHILE KLV-Ref27 p. 11** explicitly lists **Stage 3 (`< 60`)** as OKP-reimbursable! Surface **BOTH citations transparently** and recommend physician clinical judgment (note: SL-listed `PCV21` required for 18–64 OKP!).
> 4. **RSV:** **NO (Neither Clinical nor OKP)** — at age 56 (`18–64 Very High Risk`), she fails CKD (`Stage 4`), COPD (`GOLD 3+`), and HF (`NYHA III+`); and non-pregnant RSV is 0% OKP anyway!
> 5. **Herpes Zoster (`Shingrix®`):** **NO (Neither Clinical nor OKP)** — at age 56 ($\ge 50$y), CKD must be **ESRD/dialysis** and COPD must be **severe** (not stable GOLD 2!).

### Live Fact-Flip Matrix

| Baseline Fact (56y, `BE`) | **Jury Flips ONE Fact** | What Flips Immediately |
|---|---|---|
| **CKD Stage 3 (`GFR 44`)** | Flip **`GFR 44` → `GFR 25` (CKD Stage 4)** | **Pneumococcal** resolves conflict → **UNANIMOUS YES (IP26 + KLV, `PCV21`)**! **RSV** flips **NO → YES clinically** (`18–64 Very High Risk`, still 0% OKP self-pay)! **Shingles** stays **NO** (still not ESRD/dialysis!). |
| **CKD Stage 4 (`GFR 25`)** | Flip **`GFR 25` → `Dialysis / ESRD`** | **Herpes Zoster (`Shingrix®`)** flips **NO → YES (Clinical + OKP at $\ge 50$y)** — **AND triggers Doctor's Rx gate (`Art. 4a Abs. 1bis` *Immunschwäche*)**! |
| **Isolated `BMI 37`** (no other disease) | Flip **`BMI 37` → `BMI 41`** | **Influenza** flips **NO → YES (Clinical + OKP)** (`BMI ≥ 40`)! COVID-19 was already YES (`≥ 35`). |
| **Isolated `HF NYHA II`** (`NT-ProBNP 220`) | Flip **`NT-ProBNP 220` → `NT-ProBNP 95`** (no cardiomyopathy) | **COVID-19** flips **YES → NO** (`NYHA II–IV` requires `NT-ProBNP > 125 pg/ml`!), while **Influenza** stays **YES**! |
| **Age `56`** (COPD GOLD 2, HF NYHA II) | Flip age **`56` → `65`** | **RSV** flips **NO → YES clinically** (`65–74 High Risk` covers GOLD 2 & NYHA II — still 0% OKP!), AND **Pneumococcal + Shingles** become universally recommended & OKP-covered at $\ge 65$y! |

---

## How Our Deterministic Engine Handles It

In [[Deterministic Kleene-K3 Rule Engine Spec]], `RULE_ORGAN_CUTOFF_MATRIX_T07` models **granular quantitative clinical values**, NEVER coarse disease booleans:

1. **Structured Quantitative Schema:**
   - `ckd_stage: 1 | 2 | 3 | 4 | 5 | "dialysis" | null` & `egfr_ml_min: number | null`
   - `bmi: number | null`
   - `copd_gold: 1 | 2 | 3 | 4 | null` & `copd_frequent_exacerbations: boolean | null`
   - `hf_nyha: 1 | 2 | 3 | 4 | null` & `nt_probnp_pg_ml: number | null` & `cardiomyopathy: boolean | null`
   - `diabetes_type: "T1" | "T2" | null`, `hba1c_pct: number | null`, `diabetes_end_organ_damage: boolean | null`, `diabetes_poorly_controlled: boolean | null`
2. **Kleene-K3 Missing-Severity Prompting:** If a user enters *"chronic kidney disease"* without staging, the engine marks Flu = `TRUE`, and marks COVID-19 / Pneumococcal / RSV / Shingles = `UNKNOWN` with exact clarifying prompts (`"CKD Stage 3 (<60), Stage 4 (<30), or Dialysis/ESRD?"`).
3. **First-Class Document Conflict Output (`CONFLICT_IP26_VS_KLV_CKD`):**
   - When `18 <= age <= 64` and `ckd_stage == 3` (with no other PCV risk factor):
     - `layer1_clinical = "NOT_LISTED_IN_IP26 (requires Stage 4 / GFR < 30)"`
     - `layer2_okp = "LISTED_IN_KLV_REF27 (covers Stage 3 / GFR < 60, SL PCV21)"`
     - `conflict_flag = "DOCUMENT_DISCREPANCY_IP26_VS_KLV"` → surfaces **both exact quotes** side-by-side in [[Counter UI, Fact-Flip Diff & Patient Explainer UX]] and advises physician consultation!
4. **Citations Returned:**
   - `Schweizerischer Impfplan 2026 (Flu p. 25; HZ p. 24; PCV p. 27; COVID-19 p. 29)`
   - `KLV Referenzdokument 2027 (Flu pp. 7–8; PCV p. 11; COVID-19 pp. 17–18; HZ p. 19)`
   - `BAG Bulletin RSV-Update 29.09.2026 (pp. 7–8 Tab. 3)`

---

## Related Notes
- **Indexes & Bases:** [[Jury Traps Index]] · [[Jury Killer Traps.base]] · [[8 Mandatory Vaccines.base]]
- **Vaccines:** [[Influenza (Seasonal Flu)]] · [[COVID-19]] · [[Pneumococcal (PCV)]] · [[RSV (Respiratory Syncytial Virus)]] · [[Herpes Zoster (Shingles)]]
- **Sibling Traps:** [[Trap 02 - RSV Sept 2026 Three-Tier Update]] · [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]] · [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]] · [[Epistemic Provenance & Conflict Handling]]
- **Affected Cantons (Examples):** [[Canton BE - Bern]] · [[Canton ZH - Zürich]] · [[Canton GR - Graubünden]]
- **Booklets:** [[Unseen Booklet B6 - Predictions & Hardening]]
- **Official Sources:** [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] · [[Source D02 - KLV Art 12a Reference Document 2027]] · [[Source D05 - BAG Bulletin 2026 RSV Recommendation]]
- **Architecture:** [[Deterministic Kleene-K3 Rule Engine Spec]] · [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
