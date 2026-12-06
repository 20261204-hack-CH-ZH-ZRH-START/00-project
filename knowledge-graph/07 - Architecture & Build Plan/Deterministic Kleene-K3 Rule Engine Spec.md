---
type: architecture
layer: "Deterministic Engine"
status: "Implemented & Verified"
priority: P0 - Critical
aliases:
  - Kleene-K3 Rule Engine
  - Deterministic Rule Engine Spec
  - Deterministische Kleene-K3 Regel-Engine
  - Moteur de Règles Déterministe Kleene-K3
  - 3-Layer Swiss Decision Engine
tags:
  - gsk/architecture
  - architecture/engine
  - engine/kleene-k3
  - engine/cantons
  - engine/klv-2027
---

# Deterministic Kleene-K3 Rule Engine Spec

> [!info] Core Engineering Guarantee
> Every clinical interval, age threshold, cantonal authorization, conflict resolution, and KLV Art. 12a / Art. 4a Abs. 1bis reimbursement verdict executes in **pure TypeScript (`src/engine/`) in `<5ms`**, completely offline, with **zero LLM involvement**. The engine emits **only language-neutral enums, ISO dates, numeric calculations, and frozen citation IDs** — making **`DE ≡ FR ≡ IT ≡ EN` parity mathematically guaranteed by construction**.

---

## 1. Kleene 3-Valued Logic (`K3`) + Explicit `CONFLICT` Lattice

Standard boolean `if/else` trees silently coerce missing patient facts into `false` (producing dangerous false negatives or false clearances). Our engine evaluates every predicate over a 4-state epistemic lattice:

`type K3Value = "TRUE" | "FALSE" | "UNKNOWN" | "CONFLICT";`

### 1.1 Truth Tables (Short-Circuiting Semantics)

| `A` | `B` | `A AND B` | `A OR B` | `NOT A` |
| :---: | :---: | :---: | :---: | :---: |
| `TRUE` | `TRUE` | `TRUE` | `TRUE` | `FALSE` |
| `TRUE` | `FALSE` | `FALSE` | `TRUE` | `FALSE` |
| `TRUE` | `UNKNOWN` | **`UNKNOWN`** | **`TRUE`** *(short-circuits!)* | `FALSE` |
| `FALSE` | `UNKNOWN` | **`FALSE`** *(short-circuits!)* | **`UNKNOWN`** | `TRUE` |
| `UNKNOWN` | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` |
| `CONFLICT` | *(any non-short-circuiting)* | `CONFLICT` | `CONFLICT` | `CONFLICT` |

> [!tip] Why Kleene-K3 Wins 3 Rubric Categories Simultaneously
> 1. **Automatic Minimal Follow-Up Questions (`missingFacts` — 20% Usability):** The evaluator harvests missing fact keys **only** from `UNKNOWN` branches that were **not short-circuited**. Example: for a healthy **68-year-old in [[Canton ZH - Zürich|ZH]]**, `age >= 65` immediately short-circuits `TRUE OR isImmunocompromised` to `TRUE` for [[Herpes Zoster (Shingles)|Herpes Zoster]], [[Pneumococcal (PCV)|Pneumococcal]], [[Influenza (Seasonal Flu)|Influenza]], and [[COVID-19]] — so the UI never wastes counter seconds asking about 18–64 organ-specific risk cutoffs (only asking core pharmacist safety exclusions like pregnancy/immunodeficiency/autoimmune/acute fever).
> 2. **Honest `"I Don't Know"` (`INFORMATION_MISSING` — 40% Accuracy / 30% Safety):** If an un-short-circuited required fact remains `UNKNOWN` (e.g., handwritten `"Pneumo"` without PCV/PPV subtype, or missing last tetanus date), the verdict cleanly locks to `INFORMATION_MISSING` and lists the exact verification action + approved [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)|L01–L04]] link.
> 3. **Explicit `CONFLICT` Handling (40% Accuracy / 30% Safety):** When two official texts contradict each other — such as [[Canton NE - Neuchâtel|NE Arrêté 05.09.2023]] vs [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11|pharmaSuisse 11.11.2026]], or [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict|Pneumococcal CKD Stage 4 (`IP26 p. 27`) vs Stage 3 (`KLV-Ref27 p. 11`)]], or [[Trap 11 - Meningococcal Quadruple Trap|MenB single-case PEP (`IP26 p. 25` vs `KLV-Ref27 p. 13`)]] — the engine applies the legal precedence rule **AND** attaches a structured `ConflictRecord` displaying BOTH verbatim passages side-by-side!

---

## 2. Three Composable Decision Layers

```mermaid
flowchart TD
    IN["PatientFacts + Confirmed Booklet Doses<br/>(pharmacyCanton · exposureCanton · evalDate: 05.12.2026 or 01.01.2027)"]
    IN --> L1["Layer 1: Clinical Eligibility & Schedule<br/>BAG Impfplan 2026 + RSV Bulletin 29.09.2026<br/>All 8 Mandatory Vaccines + 15 PDF Traps"]
    IN --> L2["Layer 2: Cantonal Legal Authorization<br/>26 CantonPolicy + 208 CantonVaccineRule<br/>Art. 24 Abs. 3 HMG · Cantonal Prevails over pharmaSuisse"]
    IN --> L3["Layer 3: Federal OKP & Art. 4a Abs. 1bis Gate<br/>KLV Art. 12a RefDoc 01.01.2027 + KLV Commentary<br/>7 Mandatory-Rx Exceptions + Wound-Tetanus Carve-Out"]
    L1 --> COMB["Deterministic Kleene-K3 Combiner<br/>+ Conflict Detector + Proof Tree Builder"]
    L2 --> COMB
    L3 --> COMB
    COMB --> OUT1["8 VaccineVerdict Cards (Language-Neutral Enums)"]
    COMB --> OUT2["Minimal missingFacts[] Follow-Up Pills"]
    COMB --> OUT3["Show Calculation ProofNode Tree (All 8 Vaccines)"]
    COMB --> OUT4["Same-Day Co-Admin Card + Live Fact-Flip Delta Diff"]
```

### Layer Coupling Rules (Never Conflated!)
1. **Cantonal Gate Precedes OKP Billing (`Art. 24 Abs. 3 HMG`):** Under [[Source D03 - BAG Commentary KLV Amendments 2026-2027|KLV-Komm26 p. 3]], a pharmacist may **only** administer and bill OKP if **both** the canton legally permits the vaccine **and** federal KLV conditions are satisfied.
2. **Cantonal Administration Age ≠ Federal OKP Age:** In [[Canton AG - Aargau|Aargau (`AG|COVID-19`)]], cantonal authorization defers COVID-19 minimum age to Swissmedic product information (`ageRuleMode: "per_product_smpc"`), **whereas** federal 2027 OKP coverage strictly requires `age >= 16` (`Federal2027OKPCheck.minAgeForOkpCoverage = 16`). Keeping Layers 2 and 3 decoupled catches this exact split!
3. **Clinical Recommendation ≠ OKP Coverage:** Captures every clinical-vs-OKP gap: [[Trap 01 - RSV Zero Autonomous OKP Paradox|non-pregnant RSV (recommended ≥75 / risk, 0% OKP)]], [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion|pertussis & flu cocooning (recommended, 0% OKP)]], [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule|high-risk 16–17yo PCV (recommended, 0% OKP)]], and occupational/travel exclusions (`Art. 12a Abs. 3 KLV`).

---

## 3. Exact Frozen-Schema TypeScript Interfaces

Every single one of the **208 `Vaccine-specific note` strings** and **26 `General conditions` strings** from [[Source T01 - Frozen 26-Canton Table (02-12-2026)|02_Cantonal_table.xlsx]] maps onto first-class typed fields — **zero free-text logic is ever ignored or regex-guessed at runtime**:

```ts
export type CantonCode =
  | "AG" | "AI" | "AR" | "BE" | "BL" | "BS" | "FR" | "GE" | "GL" | "GR"
  | "JU" | "LU" | "NE" | "NW" | "OW" | "SG" | "SH" | "SO" | "SZ" | "TG"
  | "TI" | "UR" | "VD" | "VS" | "ZG" | "ZH";

export type VaccineId =
  | "influenza"
  | "covid19"
  | "fsme"
  | "herpes_zoster"
  | "dtpa"
  | "pneumococcal"
  | "meningococcal"
  | "rsv";

// 1. Canton-level Policy (from Cantons sheet — 26 records)
export interface CantonPolicy {
  cantonCode: CantonCode;                 // "AG".."ZH"
  cantonName: string;
  defaultMinAge: number;                  // 16 for all 26 cantons
  ageBoundaryWording: "completed_16th_year" | "from_16" | "at_least_16" | "over_16";

  // Clinical / patient-state exclusions (NEVER free text!)
  pregnancyPolicy:
    | "explicitly_banned"                 // AG, BL, SG, SO, TI
    | "excluded_unless_prescribed"        // AR, ZH
    | "not_checked_assume_non_pregnant"   // AI, JU, NW, OW, SH, VD
    | "implicit_healthy_or_no_risk"       // BE, FR, GL, GR, LU, NE, SZ, UR, VS, ZG
    | "not_specified_in_cantonal_summary";// BS, GE, TG
  immunodeficiencyExcluded: boolean;      // true: AR, SG, TI, ZH
  autoimmuneExcluded: boolean;            // true: AR, SG, ZH
  contraindicationExcluded: boolean;      // true: AR, SG, ZH
  liveVaccinesExcluded: boolean;          // true: AR, ZH
  offLabelExcluded: boolean;              // true: ZH
  requiresHealthyPatient: boolean;        // true: AG, BE, GL, NE, SZ, UR, ZG (+ assumed: AI, JU, NW, OW, SH, VD)
  requiresNoParticularRisk: boolean;      // true: FR, GL, GR, LU, NE, SO, VS

  // Operational / legal metadata
  requiresDepartmentalPermit: boolean;    // true: TG
  planReferenceMode:
    | "explicit_closed_list"              // AG, FR, GL, NE, SG, SZ, TI
    | "dynamic_swiss_plan"                // AR, BE, BL, BS, GE, LU, SO, TG, UR, VS, ZH
    | "frozen_swiss_plan_snapshot"        // ZG (21.12.2023)
    | "follow_up_catch_all"               // GR (Art. 9 named + all follow-ups)
    | "unknown_pharmasuisse_only";        // AI, JU, NW, OW, SH, VD
  pre2027ReimbursementNote?: string;      // GE, TI
  nonGsk8FollowUpNote?: string;           // UR ("hepatitis follow-ups only...")

  // Provenance & Epistemic Metadata
  provenanceTier:
    | "cantonal_confirmed"                // AG, AR, BL, FR, GR, LU, SZ, ZG, ZH
    | "cantonal_plus_pharmasuisse"        // BE, BS, GE, SO, TG, UR, VS
    | "cantonal_prevails_disagreement"    // NE
    | "older_cantonal_plus_pharmasuisse"  // GL, SG, TI
    | "pharmasuisse_only";                // AI, JU, NW, OW, SH, VD
  sourceName: string;
  sourceUrl: string;
  sourceDate: string;
  isOlderThan2025: boolean;               // GL (2020), SG (2021), NE (2023), UR (2023), ZG (2023), FR (2024), TG (2024), TI (2024)
  cantonalTextUnverified: boolean;        // AI, JU, NW, OW, SH, VD
  hasSecondaryListSource: boolean;        // BE (apobern.ch)
  isUndatedSource: boolean;               // VS
  secondCheckNote: string;
}

// 2. Canton × Vaccine Rule (from Rules sheet — 208 records)
export interface CantonVaccineRule {
  key: string;                            // e.g. "NE|Herpes zoster (shingles)"
  cantonCode: CantonCode;
  vaccineId: VaccineId;

  // Core authorization
  cantonalAuthorization:
    | "allowed"
    | "follow_up_doses_only"
    | "not_in_cantonal_list";
  prescriptionRequirement:
    | "none_if_general_conditions_met"
    | "first_dose_doctor_only"
    | "doctor_only";

  // Vaccine-specific overrides (captures EVERY single hidden note!)
  minAgeOverride: number | null;          // 65 for NE|HZ; null elsewhere
  ageRuleMode:
    | "fixed_min_age"                     // default (16, or 65 for NE|HZ)
    | "per_product_smpc"                  // AG|COVID-19 ONLY!
    | "not_applicable";                   // when not_in_cantonal_list
  allowsPolioCombination: boolean | null; // For dTpa: false for FR, VD, GL; true (follow-up) for GR; true for 22 others; null for non-dTpa
  requiresImmunocompetent: boolean;       // true for GR|HZ (in addition to canton-wide AR/SG/TI/ZH!)
  nonLiveOnlyVaccineConstraint: boolean;  // true for GR|HZ and all AR/ZH allowed rows
  singleDoseFollowUpInapplicable: boolean;// true for GR|RSV (explains why Art. 9 follow-up rule cannot cover RSV)

  // Disagreement & Row-Level Provenance
  pharmaSuisseStatus: "allowed" | "follow_up_doses_only" | "not_in_cantonal_list";
  disagreesWithPharmaSuisse: boolean;     // true for NE|Pneumococcal, NE|Meningococcal, NE|Herpes zoster (age!)
  disagreementType?: "status_mismatch" | "age_limit_mismatch";
  generalTextConservativeExclusion: boolean; // true for AR|RSV, TG|RSV, UR|RSV!
  rowProvenanceTier:
    | "cantonal_confirmed"
    | "cantonal_plus_pharmasuisse"
    | "cantonal_prevails_disagreement"
    | "older_cantonal_plus_pharmasuisse"
    | "pharmasuisse_only"                 // 58 rows: all 48 of AI/JU/NW/OW/SH/VD + 4 GL + 2 SG + 4 TI!
    | "pharmasuisse_conservative_on_general_text"; // 3 rows: AR|RSV, TG|RSV, UR|RSV
  sourceName: string;
  sourceUrl: string;
  sourceDate: string;
  rawNote: string;                        // kept ONLY for citation/audit display, never parsed for logic
}

// 3. Separate Federal 2027 OKP Reimbursement Layer (NEVER merged into cantonal authorization!)
export interface Federal2027OKPCheck {
  effectiveDate: "2027-01-01";
  minAgeForOkpCoverage: 16;               // catches AG|COVID-19 <16 gap!
  franchiseExemptSince: "2026-01-01";     // Selbstbehalt (10% co-pay) still applies
  requiresPharmacistQualification: "federal_diploma_2022_plus_or_FPH_cert";
  requiresMedicalOrderTriggers: {
    immunodeficiency: boolean;
    unknownStatusWithoutRecord: boolean;
    pregnancy: boolean;
    liveVaccineFirstDose: boolean;
    postExposureNonTetanusOrIncompleteBasic: boolean;
    dtpaPolioBasicCatchUp: boolean;       // catches basic catch-up vs booster!
    mpox: boolean;
  };
  requiresCantonalPermissionFirst: true;  // Art. 24 para. 3 HMG: pharmacist can ONLY bill what canton allows
}
```

---

## 4. Key Domain Mechanics Inside the Engine

### 4.1 Two-Canton Model (`pharmacyCanton` vs `exposureCanton`)
- **`pharmacyCanton` (`CantonCode`):** Governs **Layer 2** legal authorization (which vaccines, minimum ages, follow-up rules, pregnancy/autoimmune/off-label exclusions, IPV ban in `FR`/`VD`).
- **`exposureCanton` (`CantonCode[]`):** Governs **Layer 1** [[Tick-Borne Encephalitis (FSME)|FSME]] epidemiological risk and OKP coverage (`[[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|IP26 p. 22]]`; `[[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]]`).
- **Exact Rule:** **ONLY [[Canton TI - Ticino|Ticino (`TI`)]] is outside the Swiss FSME risk area** ([[Canton GE - Genève|Geneva (`GE`)]] IS a risk area since 2024!). A Ticino resident who visits another Swiss canton (e.g., `ZH`, `GR`, `BE`, `VS`) with outdoor tick exposure IS both clinically indicated and OKP-covered — even when vaccinated inside a `TI` pharmacy! Conversely, a `TI` resident with strictly local `TI` exposure (or purely foreign travel) is NOT OKP-covered ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]).

### 4.2 Policy Time-Travel Toggle (`05.12.2026` ↔ `01.01.2027`)
- **Default Reference Date:** Locked to **`2026-12-05`** per [[Source P00 - GSK README & Pitch Presentation|00_README.pdf]] so all booklet ages and intervals (`B1–B5`) match GSK's frozen test answers to the exact day (e.g., `B2` Shingrix Dose 1 `15.10.2026` → 51 days elapsed → 10 days too early; due `15.12.2026`).
- **1-Click `01.01.2027` Toggle:** Switches `policyEffectiveDate` to **`2027-01-01`**, activating autonomous OKP pharmacy billing under [[Federal 2027 OKP Reform & Art 4a Exceptions|Art. 4a Abs. 1 Bst. e & Abs. 1bis KLV]] (while contrasting pre-2027 rules in cantonal notes such as [[Canton GE - Genève|GE]] *"prior doctor's prescription needed if reimbursed"* and [[Canton TI - Ticino|TI]] *"vaccine and act paid by patient"*). Note that **Franchise exemption** (`Art. 12a Abs. 4 KLV`) is already active since `01.01.2026` (with **10% `Selbstbehalt`** still applying), and **18–64 PCV21 risk-group OKP** took effect `01.07.2026`.

### 4.3 Proof Tree (`Show Calculation`) — All 8 Mandatory Vaccines
Every evaluated node produces a typed `ProofNode`:

```ts
export interface ProofNode {
  ruleId: string;               // e.g. "DT_AGE_AT_LAST_SHOT_20Y"
  labelKey: string;             // deterministic i18n key (DE/FR/IT/EN)
  k3Value: K3Value;             // TRUE | FALSE | UNKNOWN | CONFLICT
  inputsUsed: Record<string, string | number | boolean | null>;
  formulaSteps?: string[];      // e.g. ["Last dose: 16.03.2010 (age at dose: 61)", "61 in [25..64] -> +20y = 16.03.2030"]
  citationIds: string[];        // links directly to yellow-highlighted PDF bboxes!
  children?: ProofNode[];
}
```

- **dT / dTpa (`IP26 pp. 14–16, 21 Tab. 4`):** Computes **age at last dose** (`<25 → +10y`, `25–64 immunocompetent → +20y`, `25–64 immunodeficient → +10y`, `≥65 → +10y`); flags `>=65 && elapsed >= 10y` clinical awareness nuance on [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3]] (`16.03.2010 Revaxis` at age 61); enforces pure `dT` stockout substitution while blocking `IPV` combinations in [[Canton FR - Fribourg|FR]] and [[Canton VD - Vaud|VD]].
- **FSME (`IP26 p. 22`, `KLV-Ref27 p. 14`):** Enforces Swiss **10-year booster** at all ages (never 3–5y SmPC!), detects incomplete 2/3 primary series (`B4` → Dose 3 catch-up, never restart!), handles `0/7/21d` express 4th dose at 12–18m, and surfaces optional 4th primary dose for immunodeficient patients (`KLV-Ref27 p. 14`, doctor-ordered).
- **Herpes Zoster (`IP26 pp. 15, 24`, `KLV-Ref27 p. 19`):** Computes 2-dose RZV intervals (`2–6m` standard, `min 1m` for ≥18 severe ID), enforces ≥2m wait after prior `Zostavax®`, blocks healthy 50–64 from OKP, enforces `NE Min. age = 65`, `VD` follow-up-only Dose 2, and `GR` immunocompetent-only gate.
- **Pneumococcal (`IP26 pp. 16, 27–28`, `KLV-Ref27 pp. 10–11`):** Executes exact prior-vaccine matrix (`PPV23` → PCV20/21 ≥12m; `PCV13` → PCV20/21 ≥12m / 6m urgent; `PCV15` → **PCV21 ONLY**; `PCV20/21` → complete), enforces `01.01.2023–31.12.2025` ≥65 `Zusatzimpfung` OKP window, blocks 16–17yo OKP, mandates SL PCV21 for 18–64 OKP, and flags the `IP26` Stage 4 vs `KLV` Stage 3 CKD conflict.
- **RSV (`RSV26 pp. 1–11`, `KLV-Ref27 p. 21`):** Implements Sept 2026 3-tier update (`≥75 all` | `65–74 High Risk` | `18–64 Very High Risk`), enforces maternal once-in-a-lifetime (`Abrysvo®` only, ≥18y, `32 0/7–36 0/7 SSW`, EDD Oct–Mar), and proves the **Zero Autonomous OKP Paradox** ([[Trap 01 - RSV Zero Autonomous OKP Paradox]]).
- **Influenza, COVID-19, Meningococcal ACWY & B:** Enforces high-dose flu SL bounds (`≥75` or `65–74 + risk`), postpartum ≤4w non-pregnant OKP rule, COVID `≥6m` post-dose/post-infection floor + 2nd-trimester start + HSCT 3+1, MenACWY/MenB `<20` cutoff (day before 20th birthday) + 2-dose ACWY risk schedule + off-label `Bexsero® ≥25y` + MenB PEP conflict.

---

## 5. `<5ms` Live Fact-Flip Delta Diff Engine

Directly engineered to dominate the [[Live Unseen Jury Exam Playbook|Live Unseen Jury Exam]] (*"the jury changes one fact or switches to French"*):

```ts
export interface FactFlipDelta {
  changedField: keyof PatientFacts | "policyEffectiveDate" | "locale";
  previousValue: unknown;
  nextValue: unknown;
  vaccineId: VaccineId;
  axis: "clinicalStatus" | "pharmacyPermission" | "okpCoverage" | "coAdmin";
  before: string;           // e.g. "ALLOWED_IN_PHARMACY"
  after: string;            // e.g. "DOCTOR_NEEDED"
  triggerRuleId: string;    // e.g. "CANTON_NE_HZ_MIN_AGE_65"
  citationIds: string[];    // clickable straight into yellow-highlighted PDF!
  elapsedMs: number;        // typically < 2 ms
}
```

Whenever **any** fact chip is flipped (e.g., `age: 66 → 64` in `NE`, `pharmacyCanton: ZH → TG` for RSV, `pregnant: false → true`, `doseNumber: 2 → 1` in `VD`, `addPolio: false → true` in `FR`, `date: 05.12.2026 → 01.01.2027`), `evaluateWithDiff(prevResult, nextFacts)` diffs every vaccine's 3 axes and feeds the top **Live Fact-Flip Delta Banner** with the exact rule and legal citation that caused the flip.

---

## 6. `<200ms` Live In-Browser Exhaustive Audit Runner

Exposed via the Stage Audit Modal (**Layer 3**) to deliver Slide 14's *"accuracy test results if possible"* live on stage:

| Audit Suite Executed Live in Browser | Assertion Count | Pass Criteria |
| :--- | :---: | :--- |
| **All 26 × 8 Cantonal Rules (`pack-cantonal-26.json`)** | **208 rules** | `171 Allowed · 5 Follow-up · 32 Not in list` — `0` mismatches vs frozen Excel & `pharmaSuisse` status check, `3` explicit `NE` conflicts verified |
| **All 15 Forensic PDF Jury Traps** | **15+ scenarios** | Every trap (`Trap 01`–`Trap 15`) asserts exact clinical, cantonal, OKP, and conflict outputs |
| **All 5 Frozen Booklets (`B1–B5`)** | **5 booklets × 8 vaccines = 40 verdicts** | Exact match on `05.12.2026` (including `B2` Shingrix 10d early, `B2` NE PCV conflict, `B3` PPV23→PCV & RSV self-pay, `B4` blurred `Dukor..` Amber lock & FSME 2/3, `B5` Infanrix hexa HBV & VD MenB block) |
| **`DE ≡ FR` Cross-Language Parity Check** | **All test cases × 2 locales** | `0` structural verdict, date, or citation diffs between German and French |
| **Runtime Neutrality Linter Scan** | **All rendered strings × 213 brands** | `0/213` brand or pharma-manufacturer leaks across clinician & patient outputs |
| **Citation & Provenance Coverage** | **100% of verdicts** | Every non-empty verdict carries ≥1 verified `citationId` mapped to a frozen PDF page & SHA-256 hash |

---

## Related Notes
- [[Architecture & Build Index]]
- [[System Architecture & Tech Stack]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[CH VACD Brand Dictionary & Neutrality Linter]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Co-Administration, Pregnancy & Technical Rules]]
- [[Epistemic Provenance & Conflict Handling]]
- [[Cantonal Flip-One-Fact Traps]]
- [[Jury Traps Index]]
- [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
- [[Live Unseen Jury Exam Playbook]]
