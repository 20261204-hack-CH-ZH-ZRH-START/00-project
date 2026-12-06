---
type: trap
trap_id: "T08"
trap_category: "Clinical Schedule"
severity: "Critical"
vaccines_affected:
  - "dTpa"
source_docs:
  - "D01"
  - "D02"
  - "T01"
  - "D04"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Trap 8"
  - "T08"
  - "dT Age-at-Last-Shot Rule"
  - "Pure dT Stockout Switzerland"
  - "Alter bei letzter dT Impfung"
  - "Rupture dT pur Suisse"
  - "FR VD No IPV Combination"
tags:
  - gsk/trap
  - trap/pdf
  - trap/critical
  - trap/dtpa
  - trap/cantonal
---

# Trap 08 — dT Age-at-Last-Shot Rule and Pure dT Stockout

> [!danger] The Trap (Why 95% of Teams Fail Live)
> **TWO massive `dT` traps catch almost every team — including on the official training booklets (`B2`, `B3`, `B4`)!**
> 1. **Booster interval depends on AGE AT LAST SHOT — NOT current age!** A healthy 68-year-old who received their last `dT` at age 60 (`< 65`) has a **20-year interval** — NOT due until **age 80** (NOT age 65 and NOT age 70!).
>    - **Shocking Booklet B3 Discovery ([[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]):** Margrit (born `11.06.1948`, age 78 on `05.12.2026`) got `Revaxis®` (`dT-IPV`) on `16.03.2010` — when she was **61 years old (`< 65`)**! Only **16.7 years** have elapsed! Under literal [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21|p. 21 Tab. 4]], if her 3-dose priming (`1968 Tetanus lt. Pat.`, `1990 Td`, `2010 Revaxis`) is accepted as complete & immunocompetent, her next routine booster is due in **March 2030 (age 81)** — NOT overdue in 2026! *(Conversely, if `1968 lt. Pat.` is rejected as unverified → only 2 verified doses → doctor's catch-up assessment!)*
> 2. **Pure `dT` is UNAVAILABLE in Switzerland — AND substituting `dTpa-IPV` / `dT-IPV` is ILLEGAL in `FR` and `VD` pharmacies!** Pure bivalent `dT` is out of stock nationwide ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=7|IP26 p. 7 Fn. 13]]). Pharmacies must substitute `dTpa` / `dTpa-IPV` / `dT-IPV`, **EXCEPT in Fribourg (`FR`) and Vaud (`VD`), where Polio (`IPV`) is banned in pharmacies** (must use `dTpa` without IPV — and in `VD`, follow-up only!), and in **Glarus (`GL`)**, where even plain `dTpa` is banned!

---

## Exact Official Ground Truth & Verbatim Quotes

### 1. The Exact Age-at-Administration Interval Table (`IP26 pp. 7, 14–15, 21`; `KLV-Ref27 p. 4`)

| Patient Immune Status | **Age AT Administration of Last `(d)T` Dose** | **Interval to Next Routine Booster** | Worked Example |
|---|---|---|---|
| **Immunocompetent** (complete primary $\ge 3$ doses) | **`16–24` years** | **`+10 years`** (and routine `dTpa` at age 25, min 2y after last T) | Shot at age 19 → next due at age **29** (or `dTpa` at **25**) |
| **Immunocompetent** (complete primary $\ge 3$ doses) | **`25–64` years** | **`+20 years`** *(EVEN IF patient crosses age 65 before 20 years elapse!)* | Shot at age **60** → next due at age **80** (`< 65` at shot = 20y!) |
| **Immunocompetent** (complete primary $\ge 3$ doses) | **`≥ 65` years** | **`+10 years`** | Shot at age **65** → next due at age **75** |
| **Immunodeficient** (complete primary $\ge 3$ doses) | **`25–64` years** (and `<25`, `≥65`) | **`+10 years`** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=7\|IP26 p. 7 Fn. 13]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=4\|KLV-Ref27 p. 4]]) | Shot at age **40** w/ immunodeficiency → next due at age **50** (**Doctor's Rx required** per `Art. 4a Abs. 1bis`!) |

> [!info] Two Critical Catch-Up Rules on `IP26 p. 21 Tab. 4`
> - **Never catch up missed historical boosters** (`"Die Nachholimpfung von in der Vergangenheit nicht erfolgten Auffrischimpfungen ist nicht erforderlich"`, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21|IP26 p. 21 Fn. **]]): if a completely primed 67-year-old is 22 years overdue (like [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]]), give **1 single booster**, never restart!
> - **Unequal D vs. T dose counts:** `"Falls eine unterschiedliche Anzahl von Dosen gegen Tetanus und Diphtherie geimpft wurden, werden die Tetanusdosen für das weitere Impfvorgehen berücksichtigt"` ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21|IP26 p. 21 Fn. 4]]).

### 2. Verbatim Quotes From Official Documents

> [!quote] Age-at-Last-Shot Rule — IP26 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14|p. 14]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|p. 15]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21|p. 21 Tab. 4]])
> *"Dabei bestimmt das Alter bei Verabreichung einer Auffrischimpfung das Intervall zur nächsten Impfung: wurde eine dT-Impfdosis im Alter von 16–24 Jahren verabreicht, so wird die nächste Auffrischimpfung 10 Jahre später empfohlen respektive 20 Jahre später, wenn die Impfung im Alter von 25–64 Jahre erfolgte."* ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14|p. 14]])
> *"Wenn eine Impfdosis **vor dem Alter von 65 Jahren** verabreicht wurde, gilt ein Intervall von **20 Jahren** bis zur nächsten Auffrischimpfung."* ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|p. 15]])
> *"dT in 20 Jahren falls Auffrischimpfung mit < 65 Jahren, dT in 10 Jahren falls Auffrischimpfung mit ≥ 65 Jahren."* ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21|p. 21 Tab. 4]])

> [!quote] Pure `dT` Stockout & Substitution Mandate — IP26 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=7|p. 7 Fn. 13]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21|p. 21]])
> *"Für Personen mit einer Immundefizienz sind dT-Auffrischimpfungen weiterhin alle 10 Jahre empfohlen. ... **Ein dT-Impfstoff ist derzeit nicht verfügbar: dTpa / dTpa-IPV oder dT-IPV Impfstoff gemäss Ersatzempfehlung verwenden** (siehe www.bag.admin.ch/impfstoffversorgung)."*

### 3. Cantonal Substitution Matrix (`dTpa` vs. `dTpa-IPV` / `dT-IPV`) — [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]

| Cantons | Count | `dTpa` (no IPV) | `dTpa-IPV` / `dT-IPV` | Mandatory Pharmacist Action |
|---|---|---|---|---|
| **22 Cantons** (`AG, AI*, AR, BE, BL, BS, GE, JU*, LU, NE, NW*, OW*, SG, SH*, SO, SZ, TG, TI, UR, VS, ZG, ZH`) | **22** | Allowed | Allowed | Substitute **`dTpa`** (or `dTpa-IPV`/`dT-IPV` if IPV indicated) — autonomous OKP for routine booster! *(Remember: primary catch-up ALWAYS needs Rx per `Art. 4a Abs. 1bis`!)* |
| **`FR` (Fribourg)** | **1** | **Allowed** | **NOT ALLOWED (IPV banned!)** | MUST substitute **`dTpa` (WITHOUT IPV)**! Any `dTpa-IPV` or `dT-IPV` is **prohibited** in `FR` pharmacies! |
| **`VD` (Vaud)** | **1** | **Follow-up ONLY (`*`)** | **NOT ALLOWED (IPV banned!)** | MUST substitute **`dTpa` (WITHOUT IPV)** AND only as a **follow-up dose** (1st dose by doctor)! |
| **`GR` (Graubünden)** | **1** | **Follow-up ONLY (`*`)** | **Follow-up ONLY (`*`)** | Follow-up boosters allowed; 1st dose by doctor. |
| **`GL` (Glarus)** | **1** | **NOT ALLOWED** | **NOT ALLOWED** | **ONLY canton banning even plain `dTpa`!** Refer to doctor! |

### 4. Exact Impact Across Booklets `B2`, `B3`, and `B4` (Reference Date `05.12.2026`)

| Booklet | Patient & Canton | Last `(d)T` Shot | **Age AT Shot** | Rule Applied | Routine `dT` Due Date & Verdict on `05.12.2026` |
|---|---|---|---|---|---|
| [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] | Pierre-Alain Rochat (67y, `NE`) | `07.09.2004` (`Td-pur®`) | **45y** (`25–64`) | **+20y** | Due `07.09.2024` → **OVERDUE (22.2y elapsed!)**; substitute `dTpa` in `NE`. *(Note: 0 Polio doses documented → Polio primary catch-up needs **Doctor's Rx**!)* |
| [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] | Margrit Zbinden-Gerber (78y, `BE`) | `16.03.2010` (`Revaxis®`) | **61y** (`< 65`!) | **+20y** *(if 3 doses valid & immunocompetent!)* | **Due `16.03.2030` (age 81) → NOT YET DUE** under age-at-last-shot rule (16.7y < 20y)! **HOWEVER**, dose #1 is **`1968 Tetanus lt. Pat.`** (unstamped verbal report!) — flag provenance & clarify if complete 3-dose priming is verified! |
| [[Booklet B4 - Daniel Furrer (VS, DE)]] | Daniel Furrer (45y, `VS`) | `14.09.2006` (`Boostrix® Polio`) | **25y** (`25–64`) | **+20y** | Due `14.09.2026` → **OVERDUE (20.2y elapsed!)**; substitute `dTpa` in `VS` (autonomous OKP!). |

---

## Simulated Unseen Jury Question + Fact-Flip Test

> [!example]- Counter Scenario — The 68-Year-Old Vaccinated at Age 60 + Fribourg Stockout
> **Jury Prompt:** *"A healthy 68-year-old man in Fribourg (`FR`) brings his vaccination card showing complete childhood DTP plus a documented `Td-pur®` booster on his 60th birthday (`01.10.2018`, 8 years ago). First, is he due for a `dT` booster in January 2027? Second, suppose his last booster was instead in 2005 (21 years ago) — the pharmacy only has `Boostrix® Polio` (`dTpa-IPV`) and `Boostrix®` (`dTpa`) in stock because pure `dT` is unavailable. Which product can the `FR` pharmacist administer?"*
>
> **Winning 3-Layer Answer:**
> 1. **Shot at age 60 (`01.10.2018`):** **NO — NOT DUE!** Because the booster was given **before age 65**, the **20-year interval** applies ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21|p. 21 Tab. 4]]) — his next routine booster is NOT due until **age 80 (`01.10.2038`)**! (Note: even under the $\ge 65$ 10-year rule, 8 years wouldn't be due yet — try age **72** vaccinated at age **60** [12 years elapsed]: STILL **NOT DUE until age 80**!)
> 2. **If last shot was in 2005 (overdue) in Canton `FR`:** Pure `dT` is out of stock nationwide ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=7|IP26 p. 7 Fn. 13]]). The `FR` pharmacist **MUST administer `Boostrix®` (`dTpa`, WITHOUT Polio)** and **MUST NOT administer `Boostrix® Polio` (`dTpa-IPV`)** — Canton Fribourg prohibits Polio (`IPV`) in pharmacies!

### Live Fact-Flip Matrix

| Baseline Fact | **Jury Flips ONE Fact** | What Flips Immediately |
|---|---|---|
| **Healthy 72-year-old**, last `dT` at **age 60** (12y ago) | Flip **age at last shot `60` → `65`** (still 12y ago, now age 77) | **NOT DUE (20y → age 80) → OVERDUE (10y → due at age 75)!** Crossing the 65th birthday *at the time of the shot* cuts the next interval in half! |
| **Healthy 42-year-old**, last `dT` at **age 30** (12y ago) | Flip **immunocompetent → immunodeficient** | **NOT DUE (20y → age 50) → OVERDUE (10y → due at age 40)** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=4\|KLV-Ref27 p. 4]]), **AND requires Doctor's Rx** (`Art. 4a Abs. 1bis`)! |
| **Overdue routine `dT` in `FR`** using **`dTpa`** | Flip canton **`FR` → `GL` (Glarus)** | **ALLOWED (`dTpa`) → BLOCKED (Doctor only)** — `GL` is the ONLY canton prohibiting even plain `dTpa`! |
| **Overdue routine `dT` in `FR`** (complete priming) | Flip **complete priming → 0 prior doses (primary catch-up)** OR **no booklet** | **Autonomous OKP → MANDATORY DOCTOR'S RX** (`Art. 4a Abs. 1bis`: primary catch-up of `dT/IPV` AND unknown status without booklet ALWAYS require medical order!). |

---

## How Our Deterministic Engine Handles It

In [[Deterministic Kleene-K3 Rule Engine Spec]], `RULE_DT_AGE_AT_SHOT_STOCKOUT_T08` computes exact intervals from `age_at_last_tetanus_dose` — NEVER from `current_age`:

1. **Interval Computation:**
   ```ts
   const ageAtLastShot = yearsBetween(patient.dob, lastTetanusDose.date);
   const intervalYears =
     patient.isImmunodeficient ? 10 :
     ageAtLastShot < 25        ? 10 :
     ageAtLastShot < 65        ? 20 : 10;
   const nextDueDate = addYears(lastTetanusDose.date, intervalYears);
   ```
   *(Plus separate check for the mandatory age-25 `dTpa` booster if `age == 25` and `yearsSinceLastT >= 2`!)*
2. **Primary-Series & Provenance Guard:** Counts documented lifetime Tetanus doses (`IP26 p. 21 Fn. 4`); flags patient-reported (`lt. Pat.`) or transcribed (`recopié`) entries separately so the pharmacist sees BOTH the clinical timeline AND any primary-series verification gap (e.g., [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]).
3. **Stockout & Cantonal IPV Substitution Filter:**
   - Hard-blocks pure `dT` (`stock_status = UNAVAILABLE_CH_2026`).
   - Queries `CantonVaccineRule[canton, "dTpa"].allowsPolioCombination`:
     - If `false` (`FR`, `VD`) → strips `dTpa-IPV` and `dT-IPV` from recommended pharmacy products, returning **`dTpa` ONLY** (plus `follow_up_doses_only` guard for `VD`!).
     - If `cantonalAuthorization == "not_in_cantonal_list"` (`GL`) → `REFER_DOCTOR`.
4. **Citations Returned:**
   - `Schweizerischer Impfplan 2026 (p. 7 Fn. 13; pp. 14–15; p. 21 Tab. 4 & Fn. 4, **)`
   - `KLV Art. 12a Abs. 1 Bst. a; Referenzdokument 2027 (p. 4)`
   - `Cantonal Rule [FR/VD/GL/GR|dTpa] + pharmaSuisse 11.11.2026`

---

## Related Notes
- **Indexes & Bases:** [[Jury Traps Index]] · [[Jury Killer Traps.base]] · [[8 Mandatory Vaccines.base]] · [[26 Cantons Matrix.base]]
- **Vaccine & Strategy:** [[Diphtheria Tetanus Pertussis (dTpa Polio)]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- **Sibling Traps:** [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]] · [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]] · [[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]] · [[Cantonal Flip-One-Fact Traps]] · [[Booklet OCR & Visual Traps]]
- **Affected Cantons:** [[Canton FR - Fribourg]] · [[Canton VD - Vaud]] · [[Canton GL - Glarus]] · [[Canton GR - Graubünden]] · [[Canton BE - Bern]] · [[Canton NE - Neuchâtel]] · [[Canton VS - Valais]]
- **Booklets:** [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] · [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] · [[Booklet B4 - Daniel Furrer (VS, DE)]]
- **Official Sources:** [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] · [[Source D02 - KLV Art 12a Reference Document 2027]] · [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]]
- **Architecture:** [[Deterministic Kleene-K3 Rule Engine Spec]] · [[CH VACD Brand Dictionary & Neutrality Linter]]
