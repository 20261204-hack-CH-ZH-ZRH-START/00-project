---
type: trap
trap_id: "T06"
trap_category: "Clinical Schedule"
severity: "High"
vaccines_affected:
  - "Pneumococcal"
source_docs:
  - "D02"
  - "D01"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Trap 6"
  - "T06"
  - "Pneumococcal Zusatzimpfung Date Window"
  - "Post-PCV15 PCV21 Only"
  - "Pneumokokken Zusatzimpfung 2023-2025"
  - "Dose additionnelle PCV15 PCV21"
tags:
  - gsk/trap
  - trap/pdf
  - trap/high
  - trap/pneumococcal
  - trap/okp
---

# Trap 06 — Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule

> [!danger] The Trap (Why 95% of Teams Fail Live)
> **When a patient already has a prior Pneumococcal dose in their booklet, FOUR razor-sharp clinical & KLV traps collide:**
> 1. **After `PCV15`, you MUST give `PCV21` ONLY — NEVER `PCV20`!** (After `PCV13`, either `PCV20` or `PCV21` is allowed; after `PCV20`/`PCV21` at $\ge 65$y, **NO** further dose is recommended!)
> 2. **Hidden KLV Date Window (`01.01.2023 bis 31.12.2025` ONLY!):** [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10|KLV-Ref27 p. 10]] strictly limits OKP reimbursement of the $\ge 65$y serotype-expansion dose (`Zusatzimpfung`) to persons who received `PCV13` or `PCV15` **between `01.01.2023` and `31.12.2025`**! A `PCV13` dose from **2021** or a `PCV15` dose from **2026** falls OUTSIDE the literal KLV text!
> 3. **Missing 18–64 `Zusatzimpfung` in KLV:** [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=28|IP26 p. 28]] recommends serotype expansion for previously `PCV13`/`PCV15`-vaccinated **18–64 risk groups**, **but [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11|KLV-Ref27 p. 11]] ONLY lists `"PCV-ungeimpfte"` for 18–64 risk groups**!
> 4. **Prior `PPV23` (`Pneumovax® 23`) ≠ `PCV`:** Directly tested in [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] (`Pneumovax® 23` in 2013)! `PPV23` is obsolete since 2014 — patients who received ONLY `PPV23` count as **PCV-unvaccinated**, need **1 dose `PCV20` or `PCV21`** ($\ge 12$ months after `PPV23`), and ARE covered under standard $\ge 65$y OKP (NOT limited by the 2023–2025 window!).

---

## Exact Official Ground Truth & Verbatim Quotes

### 1. Complete Prior-Pneumococcal Upgrade & OKP Decision Matrix

| Prior Pneumococcal History | Layer 1: Clinical Recommendation (`IP26 pp. 2, 7 Fn. 16, 16, 27–28`) | Min Interval | Layer 2: Literal OKP Status (`KLV-Ref27 pp. 10–11`) |
|---|---|---|---|
| **None (PCV-naive)** | **$\ge 65$y:** 1 dose `PCV20` or `PCV21`<br>**18–64 risk:** 1 dose `PCV21` (on-label) / `PCV20` (off-label) | N/A | **COVERED** ($\ge 65$y: `PCV20`/`PCV21`; 18–64 risk: SL-listed **`PCV21`** only!) |
| **Prior `PPV23` ONLY** (e.g., `Pneumovax® 23` in [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]) | **1 dose `PCV20` or `PCV21`** (`PPV23` not recommended since 2014; patient is PCV-naive!) | **$\ge 12$ months** | **COVERED** under standard $\ge 65$y / 18–64 `"PCV-ungeimpfte"` row (NOT restricted by 2023–2025 window!) |
| **Prior `PCV13` ONLY — age $\ge 65$y** | **1 dose `PCV20` OR `PCV21`** (serotype expansion, *not* a booster) | **$\ge 1$ year** | **COVERED ONLY if `PCV13` given `01.01.2023–31.12.2025`**! If given `< 2023` or `≥ 2026` → **outside literal KLV text** (flag OKP gap / verify w/ insurer!) |
| **Prior `PCV15` — age $\ge 65$y** | **1 dose `PCV21` ONLY** (**NOT `PCV20`!!**) | **$\ge 1$ year** | **COVERED ONLY if `PCV15` given `01.01.2023–31.12.2025`** (highest-coverage PCV = `PCV21`)! If given `≥ 2026` → **outside literal KLV text**! |
| **Prior `PCV13` or `PCV15` — 18–64 risk** | Prior `PCV13` → `PCV21` (or off-label `PCV20`);<br>Prior `PCV15` → **`PCV21` ONLY** | **$\ge 1$ year** *(urgent IS/tx waitlist: min **6 months**)* | **OKP GAP!** [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11\|KLV-Ref27 p. 11]] lists **ONLY `"PCV-ungeimpfte"`** for 18–64 risk groups — NO `Zusatzimpfung` row exists for 18–64! |
| **Prior `PCV20` or `PCV21` at $\ge 65$y** | **NO further dose recommended** | N/A | **NOT covered** (already complete) |
| **Using `PCV15` in any adult** | **NO LONGER recommended for adults** once `PCV21` is SL-listed for $\ge 65$y ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=2\|IP26 pp. 2, 28]]) | N/A | Do not administer `PCV15` to adults! |

### 2. Verbatim Quotes From Official Documents

> [!quote] Literal 2023–2025 Date Window for $\ge 65$y `Zusatzimpfung` — KLV-Ref27, Kap. 4.8 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10|p. 10]])
> *"Zusatzimpfung für Personen ab 65 Jahren, **die sich seit dem 01.01.2023 bis 31.12.2025 mit einem 13- oder 15-valenten PCV-Impfstoff impfen liessen**. | Einmalig 1 Dosis des verfügbaren PCV-Impfstoffs mit der höchsten Abdeckung der durch relevante Pneumokokkenserotypen verursachten invasiven Pneumokokkenerkrankungen"*

> [!quote] 18–64 Risk Groups Limited to `PCV-ungeimpfte` — KLV-Ref27, Kap. 4.8 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11|p. 11]])
> *"Personen bis 5 Jahre und ab 18 Jahren aufgrund einer der folgenden Indikationen ... | **PCV-ungeimpfte**, altersabhängig: ... 1 Dosis bei Impfbeginn ab 2 Jahren"*

> [!quote] Post-`PCV15` = `PCV21` ONLY (Not `PCV20`) & `PPV23` Rule — IP26 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16|p. 16]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=28|p. 28]])
> *"Zur Abdeckung der zusätzlichen Serotypen (nicht als Auffrischimpfung) wird bereits PCV13- oder PCV15-geimpften Personen im Alter von ≥ 65 Jahren eine einmalige ergänzende Dosis mit folgenden Impfstoffen empfohlen:*
> *• Bisher nur mit PCV13 geimpft: 1 Dosis mit PCV21 oder PCV20, wenn die PCV13-Impfdosis ≥ 1 Jahr zurückliegt.*
> *• **Bereits mit PCV15 geimpft: 1 Dosis mit PCV21, wenn die PCV15-Impfdosis ≥ 1 Jahr zurückliegt.***
> *• Bereits höher valenter PCV als PCV15 im Alter von ≥ 65 Jahren erhalten: aktuell keine weitere PCV-Impfdosis empfohlen.*
> *• Nur Polysaccharidimpfstoff (PPV23) bisher erhalten (vor ≥ 12 Monaten): 1 Dosis mit einem der höher valenten PCV."*
> *(And on [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=28|p. 28]] for 18–64 risk: *"Ein Mindestabstand von 6 Monaten kann für spezielle klinische Situationen, die dies rechtfertigen (z. B. bevorstehender Beginn einer Immunsuppression...)"*)*

---

## Simulated Unseen Jury Question + Fact-Flip Test

> [!example]- Counter Scenario — Prior `PCV15` vs. Prior `PCV13` Date Window
> **Jury Prompt:** *"A healthy 69-year-old woman in Bern (`BE`) brings her vaccination booklet showing 1 dose of `Vaxneuvance®` (`PCV15`) on `14.03.2024`. She asks in January 2027 if she needs another Pneumococcal shot, whether `Prevenar 20®` (`PCV20`) works, and whether OKP pays."*
>
> **Winning 3-Layer Answer:**
> 1. **Layer 1 (Clinical):** **YES — 1 serotype-expansion dose (`ergänzende Dosis`) of `PCV21` ONLY!** Because she already received **`PCV15`** ($\ge 1$ year ago), **do NOT give `PCV20`** — BAG/EKIF specifically recommends **`PCV21` ONLY** after `PCV15` ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16|IP26 p. 16]]).
> 2. **Layer 2 (OKP):** **YES — OKP-Covered (franchise-free!)** because her `PCV15` dose (`14.03.2024`) falls squarely inside the binding KLV window **`01.01.2023–31.12.2025`** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10|KLV-Ref27 p. 10]]).
> 3. **Layer 3 (Pharmacy in `BE`):** **YES — Autonomous OKP in Canton `BE`** (healthy $\ge 16$y; `BE` allows Pneumococcal without Rx).

### Live Fact-Flip Matrix

| Baseline Fact | **Jury Flips ONE Fact** | What Flips Immediately |
|---|---|---|
| **Prior `PCV15` on `14.03.2024`** (69y, `BE`) | Flip prior product **`PCV15` → `PCV13`** (same date `14.03.2024`) | Allowed expansion products widen from **`PCV21` ONLY → `PCV20` OR `PCV21`** (note KLV-Ref27 p. 10 wording *"höchste Abdeckung"* — `PCV21` satisfies both!). |
| **Prior `PCV13` on `14.03.2024`** (69y, `BE`) | Flip prior date **`14.03.2024` → `14.03.2021`** (before `01.01.2023`!) | Layer 1 stays **Recommended**, **BUT Layer 2 flags a literal KLV-Ref27 Date-Window Gap!** `14.03.2021` is outside `"seit dem 01.01.2023 bis 31.12.2025"` → warn patient / confirm cost coverage with insurer before billing OKP! |
| **Prior `PCV15` on `14.03.2024`** (age **69**) | Flip age **`69` → `58` with COPD GOLD 3** | Layer 1 stays **Recommended (`PCV21` only, $\ge 1$y)**, **BUT Layer 2 flips to OKP GAP** because `KLV-Ref27 p. 11` only covers **`PCV-ungeimpfte`** in 18–64 risk groups! |
| **Prior `PCV15` on `14.03.2024`** (69y, `BE`) | Flip prior product **`PCV15` → `Pneumovax® 23` (`PPV23`) on `09.10.2013`** ([[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]) | **Date-window trap disappears!** `PPV23` is NOT a PCV → Margrit is **PCV-naive**, eligible for **`PCV20` or `PCV21`**, and **100% OKP-covered** under standard `Personen ab 65 Jahren`! |
| **Prior `PCV15` on `14.03.2024`** (69y, **`BE`**) | Flip canton **`BE` → `GR` (Graubünden)** | **Wait — clever GR twist!** `GR` allows Pneumococcal as **`Follow-up doses only`** (first dose by doctor). Because this patient already got a doctor-administered prior PCV dose, verify with `GR` cantonal pharmacist whether a serotype-expansion `Zusatzimpfung` counts as a follow-up dose! |

---

## How Our Deterministic Engine Handles It

In [[Deterministic Kleene-K3 Rule Engine Spec]], `RULE_PCV_PRIOR_HISTORY_UPGRADE_T06` parses the exact pneumococcal valence (`PPV23`, `PCV13`, `PCV15`, `PCV20`, `PCV21`) and administration date from the vaccination booklet:

1. **Valence-Specific Upgrade Switch:**
   - `prior == NONE || prior == PPV23`: check `months_since_ppv23 >= 12` → `recommended = (age >= 65 ? ["PCV20", "PCV21"] : ["PCV21"])`, `klv_pathway = "STANDARD_PCV_NAIVE"`.
   - `prior == PCV13`: check `months_since >= 12` (or `>= 6` if `urgent_18_64_risk`) → `recommended = (age >= 65 ? ["PCV20", "PCV21"] : ["PCV21"])`.
   - `prior == PCV15`: check `months_since >= 12` (or `>= 6` if `urgent_18_64_risk`) → **`recommended = ["PCV21"]` (`PCV20` hard-blocked!)**.
   - `prior in [PCV20, PCV21]` at `age >= 65` → `clinical_status = COMPLETE_NO_FURTHER_DOSE`.
2. **Literal KLV Date-Window & Age-Row Guard:**
   - If `prior in [PCV13, PCV15]` and `age >= 65`: checks `2023-01-01 <= prior_date <= 2025-12-31`. If inside → `OKP_COVERED_ZUSATZIMPFUNG`; if outside (or date precision is year-only/ambiguous) → `OKP_OUTSIDE_LITERAL_2023_2025_WINDOW` (explicit pharmacist warning!).
   - If `prior in [PCV13, PCV15]` and `18 <= age <= 64`: emits `OKP_GAP_18_64_PCV_UNGEIMPFTE_ONLY` (clinically recommended per IP26 p. 28, absent from KLV-Ref27 p. 11!).
3. **Citations Returned:**
   - `Schweizerischer Impfplan 2026 (pp. 2, 7 Fn. 16, 16, 27–28)`
   - `KLV Art. 12a Abs. 1 Bst. h; Referenzdokument 2027 (pp. 10–11)`

---

## Related Notes
- **Indexes & Bases:** [[Jury Traps Index]] · [[Jury Killer Traps.base]] · [[8 Mandatory Vaccines.base]] · [[Booklets & Test Cases.base]]
- **Vaccine:** [[Pneumococcal (PCV)]]
- **Sibling Traps:** [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]] · [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]] · [[Cantonal Flip-One-Fact Traps]]
- **Affected Cantons:** [[Canton BE - Bern]] · [[Canton GR - Graubünden]] · [[Canton NE - Neuchâtel]] · [[Canton ZH - Zürich]]
- **Booklets:** [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] · [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] · [[Unseen Booklet B6 - Predictions & Hardening]]
- **Official Sources:** [[Source D02 - KLV Art 12a Reference Document 2027]] · [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- **Architecture:** [[Deterministic Kleene-K3 Rule Engine Spec]] · [[CH VACD Brand Dictionary & Neutrality Linter]]
