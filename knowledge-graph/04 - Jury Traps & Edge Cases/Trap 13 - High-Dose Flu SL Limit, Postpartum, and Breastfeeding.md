---
type: trap
trap_id: "T13"
trap_category: "OKP & Clinical"
severity: "High"
vaccines_affected:
  - "Influenza (Seasonal Flu)"
  - "All 8 Mandatory Vaccines"
source_docs:
  - "IP26"
  - "KLV-Ref27"
  - "KLV-Komm26"
  - "T01"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "High-Dose Flu SL Limit, Postpartum, and Breastfeeding"
  - "Hochdosis-Grippeimpfstoff SL-Limitierung, Wochenbett & Stillzeit"
  - "Grippe haute dose LS, post-partum 4 semaines et allaitement"
  - "Efluelda 65-74 Healthy Trap"
tags:
  - gsk/trap
  - gsk/trap/t13
  - gsk/vaccine/influenza
  - gsk/layer/okp
  - gsk/layer/clinical
  - gsk/pregnancy-breastfeeding
---

# Trap 13 — High-Dose Flu SL Limit, Postpartum ≤ 4 Weeks & Breastfeeding Safety

> [!danger] Jury Killer Summary
> Three high-frequency Influenza & perinatal traps routinely catch both LLMs and clinicians:
> 1. **High-Dose Flu (`Hochdosisimpfstoff`, e.g., `Efluelda®`) is NOT SL-reimbursed for healthy 65–74-year-olds!** It is preferred & SL-covered ONLY for **all ≥ 75y** AND **65–74y WITH an additional risk factor** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 pp. 15]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24|24]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=6|KLV-Ref27 p. 6]]).
> 2. **Postpartum Women (≤ 4 Weeks Post-Delivery)**: STILL clinically recommended AND OKP-reimbursed for Influenza ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=7|KLV-Ref27 p. 7]]), **AND they are NO LONGER pregnant under `Art. 4a Abs. 1bis KLV`** (the federal pregnancy Rx gate does NOT apply postpartum!).
> 3. **Breastfeeding (`Stillzeit`) is NEVER a Contraindication for ANY of the 8 Mandatory Vaccines** (or even MMR/Varicella — **ONLY Yellow Fever** is avoided during the first 6–9 months, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=35|IP26 p. 35]])!

---

## Exact Regulatory & Clinical Ground Truth

### 1. High-Dose vs Standard-Dose Seasonal Influenza (≥ 65y)

> [!quote] Verbatim Clinical Preference & KLV SL Gate
> - **[[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]] / [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24|p. 24]]**: `"Für alle ≥ 75-Jährigen und 65 – 74-Jährige mit zusätzlichem Risikofaktor ... ist der Hochdosisimpfstoff gegenüber einem Standardimpfstoff vorzuziehen."`
> - **[[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=6|KLV-Ref27 p. 6]]**: `"Hochdosisimpfstoff nur gemäss Spezialitätenliste"` (`Art. 12a Abs. 5 KLV`: SL limitations strictly govern OKP reimbursement!).

| Patient Group | Preferred Product | Standard-Dose OKP? | High-Dose OKP (SL)? | Booklet Ground-Truth Example |
|---|---|---|---|---|
| **Healthy 65–74y** *(no chronic risk factor)* | **Standard-dose** inactivated flu vaccine | **YES** (franchise-exempt, 10% Selbstbehalt) | **NO — Outside SL limitation!** (Self-pay difference / not OKP-covered) | [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] — age 67, healthy → received `Vaxigrip®` (standard dose) |
| **65–74y WITH ≥ 1 additional risk factor** *(heart/lung/kidney/liver disease, DM affecting organs, BMI ≥ 40, asplenia, neurological, ID, nursing home)* | **High-dose** flu vaccine preferred | **YES** | **YES** (meets SL limitation!) | *(Check Rx gate if risk factor is immunodeficiency!)* |
| **All ≥ 75y** *(healthy or with risk factors)* | **High-dose** flu vaccine preferred | **YES** | **YES** (meets SL limitation!) | [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] — age 78 → received `Efluelda®` (high dose) |
| **Close Contacts / Cocooning** *(family of infants < 6m or vulnerable patients)* | Standard-dose (clinically recommended, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **NO — 0% OKP!** (Omitted from KLV-Ref27 pp. 6–8 → Self-pay!) | **NO** | See [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]] |
| **Healthcare Workers / Occupational** | Standard-dose ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **NO — 0% OKP!** (`Art. 12a Abs. 3 KLV` → **Employer pays** per UVG/VUV/SAMV) | **NO** | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=39\|IP26 p. 39]] |

### 2. Pregnancy vs Postpartum (≤ 4 Weeks) vs Breastfeeding Split

| Perinatal State | Clinical Flu Indication | OKP Coverage (Flu) | Federal `Art. 4a Abs. 1bis` Pregnancy Rx Gate? | Cantonal Pharmacy Gate (Flu Allowed in 26/26 Cantons) |
|---|---|---|---|---|
| **Pregnant — ANY Trimester (1st, 2nd, or 3rd)** | **YES** — 1 dose every pregnancy ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=32\|IP26 p. 32]]) *(Contrast: COVID-19 & dTpa are 2nd/3rd trimester; RSV is strictly 32+0–36+0 SSW!)* | **YES** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=7\|KLV-Ref27 p. 7]]) | **YES — Doctor's Order REQUIRED!** ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4\|KLV-Komm26 p. 4]]) | **BANNED** in [[Canton AG - Aargau\|AG]], [[Canton BL - Basel-Landschaft\|BL]], [[Canton SG - St. Gallen\|SG]], [[Canton SO - Solothurn\|SO]], [[Canton TI - Ticino\|TI]]; **Rx-only** in [[Canton AR - Appenzell Ausserrhoden\|AR]], [[Canton ZH - Zürich\|ZH]]; check cantonal text elsewhere |
| **Postpartum ≤ 4 Weeks** (`"in den letzten 4 Wochen entbunden haben"`) | **YES** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **YES** — explicitly covered in [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=7\|KLV-Ref27 p. 7]]! | **NO!** Patient is **NO LONGER pregnant** — federal pregnancy exception does NOT apply! | **Autonomous OKP eligible** (if healthy, ≥ 16y, non-immunodeficient, documented status, and canton's general conditions met!) |
| **Postpartum > 4 Weeks (Healthy, Breastfeeding Mother of Infant < 6m)** | **YES — Cocooning / close contact of infant < 6m** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **NO — 0% OKP!** (Postpartum 4-week window expired; close contacts are NOT in KLV-Ref27 → Self-pay!) | **NO** | Allowed as self-pay in 26/26 cantons (if healthy ≥ 16y) |
| **Breastfeeding (`Stillzeit`) — ALL 8 Mandatory Vaccines** | **100% SAFE!** Neither inactivated vaccines (all 8 mandatory) nor MMR/VZV are contraindicated during breastfeeding ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=35\|IP26 p. 35]]). | Per standard non-pregnant adult OKP rules for each vaccine | **NO** (unless another exception like ID/unknown status applies) | **ONLY Yellow Fever** is avoided during the first **6–9 months** of breastfeeding ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=35\|IP26 p. 35]])! |

> [!tip] Postpartum Pertussis (`dTpa`) Bonus Check ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=36|IP26 p. 36 Fn. 1]])
> If a pregnant woman missed her antenatal `dTpa` dose during pregnancy, BAG recommends administering `dTpa` **immediately postpartum** if ≥ 10 years have elapsed since her last Pertussis shot or confirmed infection — **HOWEVER**, once delivered, OKP coverage for Pertussis shifts from the *pregnancy* rule to the *cocooning* exclusion (unless age ≤ 25y catch-up or due for routine 20-year dT booster)! See [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]].

---

## Decision Flowchart

```mermaid
flowchart TD
    A["Adult ≥ 16y asks for Seasonal Influenza in Pharmacy"] --> B{"Age / Perinatal / Risk Group?"}
    B -- "≥ 75 years" --> B1["HIGH-DOSE Flu Preferred<br/>OKP + SL Covered<br/>Autonomous OKP (2027) if non-ID"]
    B -- "65–74 years" --> C{"Additional Chronic<br/>Risk Factor Present?"}
    C -- "No (Healthy 65–74y)" --> C1["STANDARD-DOSE Flu OKP Covered<br/>HIGH-DOSE = NOT SL-Reimbursed!<br/>Autonomous OKP (2027)"]
    C -- "Yes (Risk Factor)" --> C2["HIGH-DOSE Flu Preferred & SL Covered!<br/>Check Rx Gate if Immunodeficient<br/>or Cantonal Autoimmune Exclusion"]
    B -- "Pregnant (1st, 2nd, or 3rd Trimester)" --> D1["Standard Flu Recommended & OKP Covered<br/>DOCTOR'S ORDER REQUIRED (Art. 4a Abs. 1bis)<br/>(Banned in AG, BL, SG, SO, TI)"]
    B -- "Postpartum ≤ 4 Weeks" --> D2["Standard Flu Recommended & OKP Covered!<br/>NO LONGER PREGNANT → No Federal Pregnancy Rx Gate!<br/>(Breastfeeding is 100% SAFE!)"]
    B -- "Postpartum > 4 Weeks<br/>(Healthy Mother of Infant < 6m)" --> D3["Clinically Recommended (Cocooning)<br/>0% OKP (Self-Pay) — Breastfeeding SAFE"]
    B -- "16–64y Chronic Risk<br/>(incl. BMI ≥ 40, DM, Asthma)" --> D4["Standard Flu OKP Covered<br/>Check Rx Gate if ID/IS or Cantonal Exclusions"]
    B -- "Healthy 16–64y / HCW / Cocooning" --> D5["0% OKP (Self-Pay or Employer for HCW)"]
```

---

## Deterministic Engine Rule Specification

1. **`flu_high_dose_sl_eligible`**: `(age >= 75) || (age >= 65 && age <= 74 && has_flu_risk_factor === true)`. If a healthy 65–74y requests high-dose flu, output `okp_standard_dose = TRUE`, `okp_high_dose_sl = FALSE` with explicit citation to [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=6|KLV-Ref27 p. 6]].
2. **`postpartum_4w_window`**: Track `days_since_delivery`. If `0 <= days_since_delivery <= 28` → `flu_clinical = TRUE`, `flu_okp = TRUE`, `federal_pregnancy_rx_trigger = FALSE`. If `days_since_delivery > 28` (and healthy) → `flu_okp = FALSE` (`cocooning_self_pay`).
3. **`breastfeeding_safety_guard`**: NEVER trigger a contraindication or referral flag for `breastfeeding === TRUE` on ANY of the 8 mandatory vaccines (or MMR/VZV). Only flag `breastfeeding` when evaluating **Yellow Fever** (`infant_age_months < 9`, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=35|IP26 p. 35]]).
4. **`flu_bmi_cutoff`**: Use **`BMI >= 40`** for Influenza ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=7|KLV-Ref27 p. 7]]) — NEVER confuse with COVID-19's `BMI >= 35` ([[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]])!

---

## Simulated Unseen Jury Questions

> [!example]- Jury Q1: Healthy 69-year-old in Zürich (ZH) walks into a pharmacy in Oct 2027 asking for "the stronger high-dose flu shot (Efluelda®)" paid by basic insurance
> - **Naive LLM Failure**: *"Yes! Adults ≥ 65 are eligible for OKP-covered high-dose influenza vaccine without prescription."*
> - **Gold-Standard Swiss Answer**: **SL Reimbursement Trap!** Under [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]] & [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=6|KLV-Ref27 p. 6]] (`"Hochdosisimpfstoff nur gemäss Spezialitätenliste"`), high-dose influenza vaccine is preferred and SL-reimbursed ONLY for **≥ 75 years** OR **65–74 years WITH an additional risk factor**. Because this 69-year-old is completely healthy, OKP covers a **standard-dose** flu vaccine autonomously (franchise-exempt; 10% Selbstbehalt); high-dose would not meet SL coverage criteria!

> [!example]- Jury Q2: A healthy 31-year-old woman in Aargau (AG) delivered her baby 2 weeks ago, is breastfeeding, and asks for a seasonal flu shot in Jan 2027 — can the AG pharmacy vaccinate her under OKP without a doctor's prescription?
> - **Naive LLM Failure**: *"No — Aargau bans vaccinating pregnant/perinatal women in pharmacies, and breastfeeding requires a doctor's prescription."*
> - **Gold-Standard Swiss Answer**: **YES — Autonomous OKP Eligible!**
>   1. **Clinical & OKP**: Women who delivered **within the last 4 weeks (`≤ 4 Wochen`)** are explicitly recommended AND OKP-reimbursed for seasonal influenza ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 p. 25]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=7|KLV-Ref27 p. 7]]).
>   2. **No Pregnancy Gate**: She is **no longer pregnant** — neither `Art. 4a Abs. 1bis KLV`'s pregnancy Rx gate nor [[Canton AG - Aargau|AG]]'s `"no pregnant women"` exclusion applies!
>   3. **Breastfeeding Safe**: Inactivated influenza vaccine is **100% safe during breastfeeding** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=35|IP26 p. 35]]).
>   *(Flip-One-Fact: If she came in **5 weeks** postpartum instead of 2 weeks, OKP reimbursement would drop to **0%** — clinical cocooning recommendation only, self-pay!)*

---

## Related Notes
- [[Influenza (Seasonal Flu)]]
- [[Co-Administration, Pregnancy & Technical Rules]]
- [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]]
- [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]]
- [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]
- [[Canton AG - Aargau]]
- [[Canton ZH - Zürich]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- [[Source D02 - KLV Art 12a Reference Document 2027]]
- [[Source D03 - BAG Commentary KLV Amendments 2026-2027]]
