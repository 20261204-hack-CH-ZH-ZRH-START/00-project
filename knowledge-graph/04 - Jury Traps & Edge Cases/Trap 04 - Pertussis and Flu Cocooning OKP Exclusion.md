---
type: trap
trap_id: "T04"
trap_category: "OKP Gap"
severity: "Critical"
vaccines_affected:
  - "dTpa"
  - "Influenza"
source_docs:
  - "D01"
  - "D02"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Trap 4"
  - "T04"
  - "Cocooning OKP Exclusion"
  - "Pertussis Cocooning Selbstzahler"
  - "Indirekter Schutz KLV Ausschluss"
  - "Cocooning coqueluche grippe LAMal"
tags:
  - gsk/trap
  - trap/pdf
  - trap/critical
  - trap/okp
  - trap/dtpa
  - trap/influenza
---

# Trap 04 — Pertussis and Flu Cocooning OKP Exclusion

> [!danger] The Trap (Why 95% of Teams Fail Live)
> **Cocooning vaccinations — protecting a newborn ($< 6$ months) or vulnerable family member by vaccinating healthy parents, grandparents, or caregivers — ARE explicitly recommended clinically by BAG/EKIF, yet are EXPLICITLY EXCLUDED from Swiss OKP basic-insurance reimbursement!**
>
> A naive AI reads [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] (*"recommended for expectant fathers, grandparents, caregivers of infants $< 6$ months"*) and tells a 32-year-old expectant father or 60-year-old grandmother: *"Yes, recommended and covered franchise-free by your Krankenkasse!"*
> **WRONG.** Under `Art. 12a KLV` ([[Source D02 - KLV Art 12a Reference Document 2027]]), OKP covers **individual protection** of defined risk/age groups — **NOT indirect protection of third parties** (`Familie` or `Beruf`)! Both **Pertussis cocooning ($\ge 26$y)** and **Influenza close contacts ($< 65$y healthy)** are **100% self-pay** (or employer-paid if occupational).

---

## Exact Official Ground Truth & Verbatim Quotes

### 1. Layer 1 (Clinical — YES, Recommended) vs. Layer 2 (OKP — NO, Excluded!)

| Scenario | Layer 1: BAG/EKIF Clinical Recommendation (`IP26`) | Layer 2: OKP Reimbursement (`KLV-Ref27`) | Who Pays? |
|---|---|---|---|
| **Pertussis (`dTpa`) — Family cocooning** (expectant father, grandparents, siblings, caregivers of infant $< 6$m; age $\ge 26$y, routine `dT` NOT due) | **RECOMMENDED** — 1 dose `dTpa` if $\ge 10$y since last Pertussis shot or PCR/culture-confirmed disease (min **4 weeks** since last T shot; [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26\|IP26 p. 26]]) | **EXPLICITLY EXCLUDED** (`Art. 12a Abs. 1 Bst. b KLV`; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=5\|KLV-Ref27 p. 5]]) | **Patient (100% Self-Pay)** |
| **Pertussis (`dTpa`) — Occupational contact** (HCW, daycare/Kita staff with infants $< 6$m) | **RECOMMENDED** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26\|IP26 p. 26]]) | **EXPLICITLY EXCLUDED** (`Art. 12a Abs. 3 KLV` + Kap. 4.2; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2\|KLV-Ref27 pp. 2, 5]]) | **Employer** (UVG/VUV/SAMV; [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=39\|IP26 p. 39]]) |
| **Pertussis (`dTpa`) — Age 25 booster OR catch-up `bis 25 Jahre`** | **RECOMMENDED** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14\|IP26 p. 14]]) | **COVERED** — age 25 booster & catch-up **strictly until the day BEFORE the 26th birthday** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=3\|KLV-Ref27 pp. 3, 5]]) | **OKP** (franchise-free; 10% Selbstbehalt) |
| **Pertussis (`dTpa`) — Pregnant woman** (transplacental infant protection) | **RECOMMENDED** every pregnancy from 2nd trimester, ideal 13–26 SSW ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26\|IP26 p. 26]]) | **COVERED** — 1 dose in every pregnancy ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=5\|KLV-Ref27 p. 5]]) | **OKP** (requires **Doctor's Rx** in pharmacy per `Art. 4a Abs. 1bis`!) |
| **Influenza — Close family/private contacts** (healthy 16–64y living with risk patient or infant $< 6$m) | **RECOMMENDED** — 1 dose annually ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **OMITTED / NOT COVERED** (`Art. 12a Abs. 1 Bst. f KLV` covers only $\ge 65$y, pregnant/$\le 4$w postpartum, nursing-home residents, & listed chronic risk; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=6\|KLV-Ref27 pp. 6–8]]) | **Patient (100% Self-Pay)** |
| **Influenza — Occupational** (HCWs, Kita/nursing-home staff, occupational poultry/wild-bird contact) | **RECOMMENDED** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]) | **EXCLUDED** (`Art. 12a Abs. 3 KLV`; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2\|KLV-Ref27 p. 2]]) | **Employer** (UVG/VUV/SAMV) |

### 2. Verbatim Quotes From Official Documents

> [!quote] Pertussis Cocooning Clinical Recommendation — IP26 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26|p. 26]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=7|p. 7 Fn. 14]])
> *"Eine Pertussisimpfung mit einem dTpa-Impfstoff wird unabhängig vom Alter für alle Jugendlichen und Erwachsenen empfohlen, welche regelmässigen Kontakt (familiär / beruflich) mit Säuglingen unter 6 Monaten haben. Diese Personen sollen so bald als möglich gegen Pertussis geimpft werden, wenn sie in den letzten 10 Jahren nicht gegen diese Krankheit geimpft wurden oder eine PCR / Kultur-bestätigte Pertussis-Infektion durchgemacht haben. In diesen Situationen beträgt das minimale Intervall zur letzten Tetanusimpfung 4 Wochen."*

> [!quote] Pertussis Cocooning Explicit OKP Exclusion — KLV-Ref27, Kap. 4.2 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=5|p. 5]])
> **Spezifische Limitierungen:**
> *"Keine Kostenübernahme zum indirekten Schutz von anderen Personen (Familie, Beruf)"*
> **Leistungspflichtige Indikationen:**
> *"Alter 25 Jahre: Auffrischimpfung | 1 Dosis"*
> *"Schwangere zum transplazentaren Schutz des Neugeborenen | 1 Dosis in jeder Schwangerschaft"*
> *"Nachholimpfungen für ungeimpfte oder unvollständig geimpfte Personen **bis 25 Jahre**"* *(per [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=3|p. 3]]: up to the day BEFORE the 26th birthday!)*

> [!quote] Influenza Close Contacts Clinical Recommendation — IP26 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|p. 25]])
> *"Personen (ab dem Alter von 6 Monaten), welche in der Familie oder im Rahmen ihrer privaten oder beruflichen Tätigkeiten regelmässigen Kontakt haben mit: Personen der vorgenannten Kategorien [erhöhtes Komplikationsrisiko], Säuglingen unter 6 Monaten..."*

> [!quote] General Exclusion & Strict Positivliste — KLV-Ref27, Kap. 2 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2|p. 2]])
> *"Bei beruflichen und reisemedizinischen Indikationen erfolgt keine Kostenübernahme durch die OKP. ... Es erfolgt keine Kostenübernahme für andere Impfungen oder Impfindikationen ausserhalb der Regelung von Artikel 12a KLV."*

---

## Simulated Unseen Jury Question + Fact-Flip Test

> [!example]- Counter Scenario — The Expectant Father & Newborn Grandmother
> **Jury Prompt:** *"A healthy 32-year-old expectant father walks into a Zürich (`ZH`) pharmacy in January 2027 with his vaccination booklet (complete childhood DTP + last `dT` at age 20 in 2015 — no Pertussis since age 15!). His wife is 30 weeks pregnant and due in March. He asks for `dTpa` and a seasonal flu shot to protect the newborn, and asks if basic insurance covers both now that pharmacies can bill OKP."*
>
> **Winning 3-Layer Answer:**
> 1. **Layer 1 (Clinical):** **BOTH `dTpa` AND Influenza ARE clinically recommended** (`dTpa` cocooning because $\ge 10$y since last Pertussis & $\ge 4$w since last T; seasonal Flu as household close contact of an infant $< 6$m & pregnant partner; [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25|IP26 pp. 25–26]]).
> 2. **Layer 2 (OKP):** **HOLD ON — CHECK BOTH SEPARATELY!**
>    - **Influenza:** **0% OKP (100% Self-Pay)** — close family contacts are omitted from `Art. 12a Abs. 1 Bst. f KLV` ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=6|KLV-Ref27 pp. 6–8]]).
>    - **`dTpa`:** **HIDDEN DOUBLE-CHECK!** For *pure cocooning*, Pertussis is explicitly excluded (`KLV-Ref27 p. 5`). **HOWEVER**, look at his last `dT` date: given at **age 20** (in 2015)! Under the **age-at-last-shot rule** (see [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]]), a shot given at age 16–24 has a **10-year interval** — so his routine `dT` booster became due in **2025**! Thus his **routine `dT` booster IS OKP-covered** (`Art. 12a Abs. 1 Bst. a KLV`) — whereas if his last `dT` had been at **age 25** (2020, next due at age 45), the cocooning `dTpa` would be **100% Self-Pay**!
> 3. **Layer 3 (Pharmacy in `ZH`):** Both `Influenza` and `dTpa` are **Allowed without Rx** in Canton `ZH` for healthy adults $\ge 16$y.

### Live Fact-Flip Matrix

| Baseline Fact | **Jury Flips ONE Fact** | What Flips Immediately |
|---|---|---|
| **Expectant father age 32** (last `dTpa` at 25? Wait: last `dT` at 25 → routine `dT` NOT due until 45) | Flip age **`32` → `25` (1 day before 26th birthday)** | Pertussis flips **Self-Pay → OKP-COVERED** (age 25 routine booster & catch-up `bis 25 Jahre`, [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=5\|KLV-Ref27 p. 5]])! |
| **Healthy 60y grandmother** asking for Flu + `dTpa` cocooning (last `dT` at 45 → due at 65) | Flip age **`60` → `65`** | **Influenza** flips **Self-Pay → OKP-COVERED** (`≥ 65y` own-risk indication, [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=6\|KLV-Ref27 p. 6]]); AND if last `dT` was $\ge 20$y ago, routine `dT` becomes due too (still note: pure cocooning `dTpa` at 60 without overdue `dT` is Self-Pay!). |
| **Family contact (expectant father)** | Flip role → **Pediatric nurse / Kita employee** | Still **0% OKP** (`Art. 12a Abs. 3 KLV`), **AND payer flips from Self-Pay → Employer** (UVG/VUV/SAMV occupational duty)! |
| **Healthy 34y Laura Meier ([[Booklet B1 - Laura Meier (ZH, DE)]])** — last `Boostrix®` `22.05.2017` | Suppose Laura becomes pregnant vs. becomes aunt to a newborn in **Dec 2026** | **As aunt (Dec 2026):** Last Pertussis was 9.5y ago ($< 10$y → wait until May 2027, then self-pay!). **If pregnant:** Recommended & **OKP-covered NOW** (every pregnancy regardless of 10y interval, min 4w since last T; needs **Doctor's Rx** in `ZH`!). |
| **Canton `ZH`** (healthy father wanting `dTpa` cocooning) | Flip canton **`ZH` → `GL` (Glarus)** or **`VD` (first dose)** | In `GL`, even self-pay `dTpa` is **NOT allowed in pharmacies** → Doctor only! In `VD`, only follow-up doses (and NO `dTpa-IPV`!). |

---

## How Our Deterministic Engine Handles It

In [[Deterministic Kleene-K3 Rule Engine Spec]], `RULE_COCOONING_OKP_SPLIT_T04` decouples clinical indication reasons from OKP billing eligibility:

1. **Multi-Reason Tagging:** Every clinical recommendation emits an array of explicit `clinical_indications[]` — distinguishing **direct/self-risk** (`AGE_25_BOOSTER`, `OVERDUE_DT_ROUTINE`, `PREGNANCY`, `AGE_65_PLUS`, `CHRONIC_RISK`) from **indirect/third-party** (`COCOONING_INFANT_UNDER_6M`, `HOUSEHOLD_CONTACT_RISK_PATIENT`, `OCCUPATIONAL_HCW_KITA`).
2. **Strict Layer 2 Filter:**
   - `okp_eligible = clinical_indications.some(ind => KLV_ART12A_COVERED_INDICATIONS.has(ind))`.
   - If the **ONLY** qualifying indication is `COCOONING_*` or `HOUSEHOLD_CONTACT_*` → `okp_status = OKP_EXCLUDED_INDIRECT_PROTECTION` (`payer = "SELF_PAY"`).
   - If the **ONLY** qualifying indication is `OCCUPATIONAL_*` → `okp_status = OKP_EXCLUDED_OCCUPATIONAL` (`payer = "EMPLOYER_UVG_VUV"`).
   - **Critical Overlap Check:** If a patient asking for cocooning *simultaneously* qualifies under a direct OKP indication (e.g., overdue `dT` booster, age $\le 25$, or age $\ge 65$ for Flu), the engine detects the direct indication automatically and flags `okp_status = OKP_COVERED_VIA_DIRECT_INDICATION`!
3. **Age Boundary Precision (`bis 25 Jahre`):** Enforces `KLV-Ref27 p. 3` literal boundary: `pertussis_catchup_okp = (age_years <= 25)` (strictly `< 26th birthday`).
4. **Citations Returned:**
   - `Schweizerischer Impfplan 2026 (Influenza p. 25; Pertussis p. 7 Fn. 14 & p. 26; Beruf p. 39)`
   - `KLV Art. 12a Abs. 1 Bst. b & f, Abs. 3; Referenzdokument 2027 (pp. 2, 3, 5, 6–8)`

---

## Related Notes
- **Indexes & Bases:** [[Jury Traps Index]] · [[Jury Killer Traps.base]] · [[8 Mandatory Vaccines.base]]
- **Vaccines:** [[Diphtheria Tetanus Pertussis (dTpa Polio)]] · [[Influenza (Seasonal Flu)]]
- **Strategy:** [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Co-Administration, Pregnancy & Technical Rules]]
- **Sibling Traps:** [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]] · [[Trap 13 - High-Dose Flu SL Limit, Postpartum, and Breastfeeding]] · [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]]
- **Affected Cantons (Examples):** [[Canton ZH - Zürich]] · [[Canton GL - Glarus]] · [[Canton VD - Vaud]] · [[Canton FR - Fribourg]]
- **Booklets:** [[Booklet B1 - Laura Meier (ZH, DE)]] · [[Booklet B4 - Daniel Furrer (VS, DE)]] · [[Unseen Booklet B6 - Predictions & Hardening]]
- **Official Sources:** [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] · [[Source D02 - KLV Art 12a Reference Document 2027]]
- **Architecture:** [[Deterministic Kleene-K3 Rule Engine Spec]] · [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
