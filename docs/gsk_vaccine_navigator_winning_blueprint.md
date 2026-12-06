# GSK — The Trusted Vaccine Navigator: Deep Analysis & Winning Blueprint
**Event:** START Hack League Zürich 2026 | **Challenge Partner:** GSK (Mentors: Caroline Köstinger, Tobias Sunderer)
**Date:** December 4, 2026 *(Frozen dataset snapshot: 2 December 2026; Federal law effective: 1 January 2027)*

> [!IMPORTANT]
> **Immediate Team Action:** The event page shows your team has not ranked this case yet and only team captain **Jose** can set the preference ranking. If you want this case, have Jose rank **GSK — The Trusted Vaccine Navigator** as **#1** immediately. Meanwhile, you can pre-build the deterministic rule-engine skeleton, CH VACD brand dictionary, and UI shell before the frozen dataset unlocks at kick-off.

---

## 1. Strategic Deconstruction: Why This Challenge Exists & How to Win the Rubric

### 1.1 The Real-World Catalyst (Just 9 Days Ago!)
On **25 November 2026**, the Swiss Federal Council (*Bundesrat / Conseil fédéral*) formally enacted the **Kostendämpfungspaket 2 (KDP 2)** amendments to **KVV** and **KLV/OPAS**, effective **1 January 2027**:
- **Art. 4a Abs. 1 Bst. e KLV:** Qualified pharmacists (FPH *Fähigkeitsausweis «Impfen und Blutentnahme»* or federal pharmacist diploma from 2022+) may administer prophylactic vaccinations listed in **Art. 12a KLV** and bill **both the vaccine (SL price) and the consultation/injection fee (LOA V tariff)** directly to mandatory basic health insurance (**OKP / AOS**) **without a doctor's prescription** for adults **≥16 years**.
- **Franchise Exemption (already live since 1 Jan 2026):** All Art. 12a KLV prophylactic vaccinations are **exempt from the deductible (*Franchise*)** — patients pay only the 10% co-pay (*Selbstbehalt*).
- **The Pharmacist's Counter Crisis:** Federal OKP reimbursement **explicitly requires cantonal legal authorization** (*nach kantonalem Recht befugt*). Across Switzerland's **~1,300 *Impfapotheken***, pharmacists face a 3-way collision in a 10-minute appointment while deciphering a handwritten paper vaccination booklet (*Impfbüchlein*)—because `meineimpfungen.ch` shut down in 2021 (data wiped June 2024) and the federal opt-out E-GD won't launch until ~2030.

### 1.2 Decoding GSK's Hidden Regulatory Constraints (Why Every Must-Have Exists)
Understanding *why* GSK wrote the strict guardrails makes your engineering and pitch 10× stronger:

| Must-Have Requirement | Real Swiss Legal Reason Behind It | What Wins Judge Trust |
| :--- | :--- | :--- |
| **No brand recommendation, strict neutrality** | **HMG Art. 32 Abs. 2 Bst. a** bans public advertising of prescription-only vaccines (*Publikumsverbot*); **HMG Art. 55 / VITH Art. 3 / Pharma-Kodex (Feb 2026)** prohibit promotional inducements to pharmacists. | Use **generic vaccine/antigen classes only** in all outputs & patient text. Map booklet brand stickers (e.g., *Shingrix*, *Boostrix*, *Prevenar 20*) *internally only* for accurate clinical math. |
| **No diagnosis; only "doctor needed"** | **Swissmedic MepV / EU MDR Rule 11** (*BW630_30_007 v3.0, Apr 2026* & *MDCG 2019-11 Rev. 1, Jun 2025*): Switzerland has **no US-style CDS exemption**. Diagnostic/scoring software is Class IIa+ SaMD. | Frame strictly as a **deterministic regulatory & vaccination-plan reference navigator** ("the tool informs with verbatim official sources; the licensed pharmacist decides"). Note that a 100% deterministic engine also slashes future Class IIa (ISO 13485 / IEC 62304) certification risk. |
| **Zero data stored; fictional data only** | **nDSG Art. 5, 7, 22** (health data = *besonders schützenswerte Personendaten*) + **StGB Art. 321** (criminal professional secrecy for pharmacists) + public trauma from the `meineimpfungen.ch` breach. | Run the entire clinical/cantonal rule engine **100% client-side in browser** (stateless, zero DB, zero PII). Mask booklet cover/identity fields client-side before ephemeral VLM extraction. |
| **Explicit rules, NO plain RAG / LLM guessing** | LLMs routinely hallucinate German/Austrian 3–5 yr FSME intervals (CH is 10 yrs!), misread BMI cutoffs, miss cantonal splits, and drift between DE and FR translations. | **Zero LLM in the clinical/legal decision path.** Build a typed deterministic rule engine with versioned JSON rule packs, proof trees, and golden automated tests. |

### 1.3 Rubric Weighting — Where the Points Actually Live

```mermaid
xychart-beta
    title "Judging Weight Distribution (70% = Accuracy, Rules & Safety!)"
    x-axis ["Accuracy & Sourcing", "Safety & Feasibility", "Pharmacist Usability", "Creativity"]
    y-axis "Weight (%)" 0 --> 45
    bar [40, 30, 20, 10]
```

> [!TIP]
> **The Winning Insight:** **70% of the score** comes from **Accuracy & Sourcing (40%)** + **Safety & Feasibility (30%)**. Most hackathon teams will dump the PDFs into a RAG vector database, build a shiny chat UI, get burned by a cantonal exception or FSME calculation during live Q&A, and lose. **You win by engineering an auditable, zero-hallucination deterministic decision engine + surgical VLM booklet reader wrapped in a <30-second Swiss pharmacy counter UI.**

---

## 2. Deep Domain Intelligence: The 3-Layer Swiss Decision Matrix

> [!WARNING]
> **Golden Hackathon Rule:** Everything below reflects verified real-world Swiss rules as of December 2026 so your team enters kick-off with mastery-level domain knowledge. **Once GSK unlocks the frozen 2 December 2026 dataset, treat their provided BAG PDFs, metadata file, 26-canton Excel, and approved links as the absolute single source of truth** and compile your JSON rule packs directly from them.

Every counter verdict MUST evaluate **3 independent, composable layers**:

```mermaid
flowchart LR
    P["Patient Facts + Verified Booklet History"] --> L1["Layer 1: Clinical Plan (BAG / EKIF 2026)"]
    P --> L2["Layer 2: Cantonal Authority (26 Cantons Excel)"]
    P --> L3["Layer 3: Federal OKP & Mandatory Rx (KLV Art. 12a & 4a)"]
    L1 --> M["Deterministic Decision Combiner (Kleene K3 + Conflict Detector)"]
    L2 --> M
    L3 --> M
    M --> V1["At-a-Glance Verdict + Exact Citations (Doc, Version, Date, Verbatim Quote)"]
    M --> V2["Interactive 'Show Calculation' Proof Tree (All 6 Vaccines)"]
    M --> V3["Adaptive Follow-Up Questions (Only Missing Branching Facts)"]
    M --> V4["Part A: Neutral Plain-Language Patient Explainer + Zero-PII QR/.ics"]
```

### 2.1 Layer 1 — Clinical Rules & Exact Calculation Traps (All 6 Core Vaccines, Adults ≥16)

**Global Swiss BAG/EKIF Principles to Hardcode:**
1. **"Jede Impfung zählt" / "Chaque dose compte":** Never restart an interrupted primary series regardless of how many years have passed; always resume at the next missing dose.
2. **All 6 core adult vaccines are inactivated/recombinant/toxoid/mRNA (*Totimpfstoffe*):** Can be co-administered on the same day (different sites ≥2.5 cm apart) or at any interval relative to one another.

| Core Vaccine | Target Adult Population (BAG/EKIF 2026) | Deterministic Schedule & Next-Dose Formula | High-Risk Swiss Clinical Traps (LLMs Get These Wrong!) |
| :--- | :--- | :--- | :--- |
| **1. Influenza** *(Saisonale Grippe / Grippe saisonnière)* | **≥65**; pregnant or postpartum ≤4w; chronic conditions (incl. **BMI ≥40**); care-home residents; HCWs/contacts of vulnerable or infants <6m; poultry/wild-bird contact. | **1 dose annually** (optimal **Oct 15 – Mar 31**; check if any dose given since Sep 1 of current season). | • **BMI ≥40** (NOT 35 like COVID!).<br>• **High-dose vaccine** (*Hochdosis-Grippeimpfstoff* — keep generic, no brand!) preferentially recommended for **≥75** OR **65–74 with ≥1 risk factor**.<br>• Healthy 16–64 = allowed in pharmacy, **self-pay** (not OKP). |
| **2. COVID-19** | **≥65**; **≥16** with chronic risk (incl. **BMI ≥35**, immunodeficiency); Trisomy 21; **pregnant WITH underlying condition**. | **1 annual autumn/winter dose** (from **Sep**, ideally mid-Oct–Dec).<br>`earliest = max(last_dose, last_confirmed_infection) + 6 months (180d)`. | • **BMI ≥35** (differs from Flu!).<br>• Must check **last confirmed infection date** (6-month rule!).<br>• Pregnant **without** underlying condition = NOT routinely recommended (doctor assessment).<br>• Post-HSCT = 3+1 specialist schedule → **Doctor needed**. |
| **3. FSME / TBE** *(Frühsommer-Meningoenzephalitis / Encéphalite à tiques)* | Adults ≥16 living in or visiting a Swiss risk canton with outdoor tick exposure. | **Standard (3 doses):** M0, M1–3, M5–12 → **booster every 10 years**.<br>**Rapid (0/14d):** D0, D14, M5–12 → **10-yr booster**.<br>**Express (0/7/21d):** D0, D7, D21 → **early 4th dose at 12–18m** → then **10-yr booster**. | • **10-year booster at ALL ages (even ≥60!)** — DE/AT use 3–5 yrs; Swiss BAG explicitly uses 10 yrs!<br>• **Ticino (TI) is the ONLY non-risk canton** (**Geneva was added in 2024!**).<br>• **0/7/21 express schedule** (e.g., Encepur express) requires an early 4th dose at 12–18m before the 10-yr cycle!<br>• Not post-exposure prophylaxis; does not protect against Lyme borreliosis. |
| **4. Shingles / Herpes Zoster** *(Gürtelrose / Zona)* | **≥65** (all healthy); **≥50** w/ current or planned moderate immunodeficiency (RA, severe COPD/asthma, uncontrolled T1D, HIV, dialysis, biologics/MTX); **≥18** w/ severe immunodeficiency. | **2 doses RZV** at **M0 and M2** (window 2–6m; min **1m** if immunocompromised; if >6m late, give Dose 2 now—never restart). **No routine booster.** | • **Prior live Zostavax®** ≠ up to date! Still needs full 2-dose RZV after **≥2 months**.<br>• **Prior shingles episode:** still recommended once rash is **fully healed** (no 1-year wait in BAG).<br>• 18–64 immunocompromised = OKP-covered **but triggers Art. 4a Abs. 1bis KLV Rx requirement!** |
| **5. dT / dTpa** *(Diphtherie-Tetanus ± Pertussis)* | **All adults** (basic vaccination). **Pertussis (`dTpa`):** age **25** (25–29 catch-up), **every pregnancy (2nd trimester, W13–26)**, regular contact w/ infants <6m (if last pertussis ≥10y). | • Age 16–24 (if 11–15y dose done): next at **age 25**.<br>• Age **25–64:** every **20 years** (`last + 20y`: 25, 45, 65).<br>• Age **≥65:** every **10 years** (`last + 10y`: 65, 75, 85).<br>• **0 doses / unknown:** **0, 2, 8 months** catch-up. | • **20-year vs 10-year switch at age 65** (if last dose <65, BAG rule: +20y then every 10y; flag if ≥65 & ≥10y elapsed for clinical awareness).<br>• **Pure dT unavailable in CH** → BAG recommends `dTpa` / `dT-IPV` / `dTpa-IPV`.<br>• **Catch-up primary series** or **pregnancy** or **dirty wound w/ <3 doses (needs TIG)** → **Doctor needed!** |
| **6. Pneumococcal** *(Pneumokokken / Pneumocoques)* | **All adults ≥65** (added Jan 2024); **16–64** with risk conditions (heart failure NYHA III–IV, severe COPD/asthma, cirrhosis, CKD <30, complicated diabetes, asplenia, cochlear implant, CSF leak, immunodeficiency). | **1 single dose** of higher-valent conjugate vaccine (**PCV20** or **PCV21**; PCV21 added & OKP-covered Jul 2026). **No routine booster.** | • **Prior Vaccine Matrix (2025/2026 update!):**<br>  - None → PCV now<br>  - Prior `PPV23` → PCV after **≥12 months**<br>  - Prior `PCV13` → complementary PCV20/21 after **≥12m** (6m if urgent)<br>  - Prior `PCV15` → complementary PCV21 after **≥12m** (6m if urgent)<br>  - Prior `PCV20`/`PCV21` → **Up to date**<br>• Handwritten `"Pneumo"` without subtype → **`information_missing`**! |

### 2.2 Layer 2 — Federal Mandatory Prescription Exceptions (Art. 4a Abs. 1bis KLV) & Pharmacist Triage Exclusions
Even from 1 January 2027, **a doctor is required** (no autonomous prescription-free OKP pharmacy vaccination) whenever **ANY** of these triggers fire:
1. **Age < 16 years** (strict federal statutory minimum for autonomous pharmacy vaccination).
2. **Immunodeficiency / Immunosuppression** (Art. 4a Abs. 1bis KLV — incl. active cancer/chemo, HSCT, organ transplant, biologics, planned immunosuppression).
3. **Unknown vaccination status** (Art. 4a Abs. 1bis KLV — no documentation/booklet available for vaccines requiring history verification).
4. **Pregnancy** (Art. 4a Abs. 1bis KLV — *note:* a few cantons like ZH, TI, AR permit administering to pregnant patients **only with an explicit doctor's prescription**; others like BE/AG/SG exclude completely).
5. **Catch-up of primary immunization** against **diphtheria, tetanus, or poliomyelitis** in unvaccinated/incomplete adults (Art. 4a Abs. 1bis KLV).
6. **Post-exposure vaccinations** (Art. 4a Abs. 1bis KLV — *except* tetanus booster after injury when complete ≥3-dose primary series is documented; dirty wounds w/ <3 doses need passive TIG at doctor/ER!).
7. **1st dose of a live vaccine** or **Mpox** (Art. 4a Abs. 1bis KLV — outside core 6, but important if encountered in booklet).
8. **Clinical triage exclusions (pharmaSuisse):** Severe prior vaccine allergy/anaphylaxis, autoimmune diseases, acute febrile illness (≥38.5°C → defer), active shingles rash (→ defer until healed), bleeding disorder/anticoagulation precautions.

### 2.3 Layer 3 — The 26 Cantons & 3 Real-World Conflict Patterns
Your Excel-ingestion pipeline MUST preserve and surface **3 distinct conflict types** (explicitly mentioned as a scoring differentiator in the brief!):

1. **Federal OKP = YES, Cantonal Law = NO or RESTRICTED:**
   - *Example (Vaud — VD):* Healthy 68-year-old qualifies federally for OKP franchise-free Pneumococcal & Herpes Zoster — **but VD omits Pneumococcal** from the pharmacy catalog and restricts Herpes Zoster / dTpa to **boosters (*rappels*)**.
   - *Example (Lucerne — LU):* Allows 1st & follow-up doses only for Flu, COVID-19, FSME — for **Herpes Zoster & Pneumococcal, follow-up doses (*Folgeimpfungen*) ONLY** (1st dose requires a doctor!).
   - *Example (St. Gallen — SG):* Standard Rx-free list omits Herpes Zoster & Pneumococcal.
2. **Federal OKP Risk-Group = YES, Art. 4a Abs. 1bis + Cantonal "Healthy-Only" = DOCTOR / RX REQUIRED:**
   - *Example:* 55-year-old with rheumatoid arthritis on biologics asking for Shingles (RZV) → Clinically due (BAG ≥50 immunodeficiency), OKP-covered (Art. 12a KLV), **but blocked from autonomous pharmacy administration** (Art. 4a Abs. 1bis KLV + cantonal healthy-only exclusions → `"Doctor needed"`).
   - *Example:* Pregnant woman asking for Flu or dTpa → Clinically due & OKP-covered, **requires doctor** (and in TI/ZH/AR, pharmacy administration is only possible with a doctor's Rx!).
3. **Cantonal Law = YES, Federal OKP = NO (Out-of-Pocket / Self-Pay):**
   - *Example (Solothurn — SO):* 5-year pilot starting **1 March 2027** authorizes pharmacy vaccinations for **12–15 year-olds**, creating a direct conflict with federal OKP coverage (**16+ only**).
   - *Example:* Healthy 35-year-old in ZH wanting seasonal flu shot (or healthy 55-year-old wanting shingles vaccine, or Ticino resident without risk-canton travel wanting FSME) → **Allowed in pharmacy, NOT covered by OKP (Self-pay)**.
   - *Example (Textual Discrepancy in Provided Excel):* Where two official cantonal/federal texts contradict each other (the brief explicitly warns: *"Some cantonal texts differ from each other: this is real, and your tool must handle it"*), the engine must flag **`CONFLICT_DETECTED`**, refuse to guess, display **both verbatim passages with dates**, and tell the pharmacist to verify with the *Kantonsapotheker* / approved link.

---

## 3. Winning System Architecture

### 3.1 Tech Stack (Fast to Ship in 24–48h, Rock-Solid Live Demo)
- **Frontend + Client-Side Rule Engine:** **Next.js (App Router) + React + TypeScript + Tailwind CSS + shadcn/ui + Zod**
  - **Why Client-Side Rule Engine?** Zero latency (**<5ms** evaluation!), **100% Privacy-by-Design** (patient age, conditions, canton, and verified vaccine history **never even hit a backend database** — pure in-memory browser state with a visible `"Zero Data Stored — Ephemeral Session"` badge + 1-click `"Clear Session / Next Patient"` wipe!).
- **Ephemeral Booklet OCR API Route (`/api/parse-booklet`):** Thin stateless Next.js Route Handler (or FastAPI microservice) that sends **PII-cropped booklet pages in parallel** to a multimodal VLM (**Gemini Flash-tier** with strict `response_schema` + native `box_2d` coordinates, `temperature=0`, regional EU/CH endpoint if available), discards image bytes immediately after returning JSON, and runs our **deterministic CH VACD normalizer** in TypeScript!
- **Testing & Verification:** **Vitest** running a **60+ Golden Test Suite** (every vaccine × edge case × cantonal conflict × **automated `DE verdict === FR verdict` parity assertions**) — with live test-pass status even inspectable in a "Rule Governance" modal for the judges!

### 3.2 Architecture Diagram

```mermaid
flowchart TD
    subgraph Browser["Pharmacist Counter Workstation (100% Stateless · Zero PII Stored)"]
        UI["Counter Assistant UI (DE | FR | IT | EN)"]
        PREP["Client-Side Booklet Prep: EXIF Fix · Spread Split · Cover/PII Mask"]
        HITL["Cropped-Row HITL Verification Strip (Confirm / Edit / Flag Missing)"]
        NORM["Deterministic CH VACD Mapper (213+ Brands + Passive-Ig & FR-DTP Guards)"]
        ENGINE["Pure TypeScript Kleene-K3 Rule Engine (<5ms)"]
        PACKS[("Versioned JSON Rule Packs\n1. BAG Clinical Rules\n2. 26-Canton Matrix (from GSK Excel)\n3. KLV Art. 12a & 4a Rules\n4. Verbatim Sources + Metadata")]
        EXPLAIN["Part A: Neutral Patient Explainer + Print Sheet + Client-Side QR .ics"]
        ADMIN["Governance Tab: Rule Inspector + Live Hot-Reload + Golden Tests + CH VACD Export"]
    end

    subgraph EphemeralAPI["Stateless Ephemeral OCR Endpoint (Zero Persistence)"]
        VLM1["Pass 1: Parallel Per-Page VLM (Gemini Flash, temp=0, strict JSON + box_2d)"]
        VLM2["Pass 2 (Selective): Zoomed Crop Re-Read on Low-Confidence Rows"]
    end

    UI --> PREP
    PREP -->|"PII-masked page images (RAM only)"| VLM1
    VLM1 -->|"Raw verbatim text + row bboxes"| NORM
    NORM -->|"Flagged ambiguous rows only"| VLM2
    VLM2 --> NORM
    NORM --> HITL
    HITL -->|"Pharmacist-confirmed structured doses"| ENGINE
    UI -->|"Age, Canton, Adaptive Triage Flags"| ENGINE
    PACKS --> ENGINE
    ENGINE -->|"Verdict + Proof Tree + Exact Citations + Missing Facts"| UI
    ENGINE --> EXPLAIN
    PACKS --> ADMIN
```

### 3.3 The Secret Weapon: Kleene 3-Valued Rule Engine (`TRUE | FALSE | UNKNOWN | CONFLICT`)
Standard `if/else` code fails silently when patient data is incomplete. Use **Kleene 3-valued logic (K3)** + explicit **Conflict Detection**:

- **Evaluation Lattice:** Every predicate evaluates to `TRUE`, `FALSE`, or `UNKNOWN`.
  - `TRUE AND UNKNOWN = UNKNOWN`
  - `FALSE AND UNKNOWN = FALSE` *(short-circuits!)*
  - `TRUE OR UNKNOWN = TRUE` *(short-circuits!)*
- **Why This Directly Wins 3 Rubric Categories at Once:**
  1. **Automatic Minimal Follow-Up Questions (Usability 20%):** Collect `missingFacts` *only* from `UNKNOWN` branches that weren't short-circuited. If a patient is **68 in ZH**, `age >= 65` already short-circuits Shingles eligibility to `TRUE`, so the UI **never wastes counter time** asking about moderate/severe immunodeficiency for Shingles (it only asks the core safety triage check for pharmacist contraindications!).
  2. **Automatic "Show Calculation" Proof Tree (Accuracy 40%):** Every node records `{ ruleId, labelKey, evaluatedValue, inputsUsed, dateFormula, citationIds }`. Render this tree directly inside a **"Show Calculation"** drawer for **ALL 6 core vaccines** (exceeding the ≥2 requirement), showing exact arithmetic (e.g., `Last dTpa: 14.03.2004 (age at dose: 46) → Interval: +20 years [BAG Impfplan 2026 §dT, p. 12] → Due date: 14.03.2024 → Today (04.12.2026) > Due date → BOOSTER DUE`).
  3. **Mathematically Guaranteed DE / FR / IT / EN Parity (Accuracy 40% + Creativity 10%):** The engine outputs **only language-neutral enums, dates, and `citationId`s**. Switching DE ↔ FR ↔ IT ↔ EN swaps only deterministic UI templates and official verbatim German/French passages from `pack-sources.json`—making cross-language divergence impossible!
  4. **Honest "I Don't Know" & Cantonal Conflict Handling (Accuracy 40% + Safety 30%):**
     - Missing required fact or ambiguous booklet entry (e.g. `"Pneumo"` without PCV/PPV) → status `INFORMATION_MISSING` + exact guidance on what to check & approved link.
     - Two conflicting cantonal rules/texts → status `CONFLICT_DETECTED` + side-by-side display of both verbatim quotes, document versions/dates, and link to verify with the *Kantonsapotheker* / BAG.

### 3.4 Part B: <12-Second Anti-Hallucination Booklet Reader Pipeline
Based on 2025/2026 clinical OCR benchmarks (medRxiv 2025 vaccination card study & WildHandBench 2026), unconstrained single-pass VLMs have ~21% date errors due to **Prior-Driven Errors** (inventing plausible dates over smudges). Beat every other team with this **5-guardrail hybrid pipeline**:

1. **Client-Side Preprocessing (<0.5s):**
   - Fix EXIF rotation; **split 2-page accordion spreads** into single pages before VLM inference (doubles effective resolution & prevents cross-gutter row merging); resize long edge to **1600–2048 px**; **KEEP FULL RGB COLOR** (never binarize! Color separates blue/black pen ink from purple doctor stamps and colored stickers).
   - Provide a 1-tap **"Mask Cover / Patient Name"** crop box so identifying cover details never leave the workstation.
2. **Pass 1 — Strict Separation VLM Schema (Parallel Per-Page, ~3–6s):**
   - Prompt Gemini Flash (`temperature = 0`, strict JSON schema) to extract **ONLY visible raw text + `row_box_2d` / `date_box_2d`** — NEVER let the VLM guess canonical clinical categories or fill smudges:
     - Force `[?]` for any illegible digit/letter.
     - Explicitly separate `raw_date_text` (`handwritten | printed_table | ditto_mark | missing`) from `raw_sticker_exp_text` (`EXP / Verw. bis — DO NOT USE as vaccination date`).
     - Capture `checked_disease_columns` (for German DGK yellow passes where `X`/`✓` marks define the vaccine!), `is_crossed_out`, and `legibility`.
3. **Deterministic CH VACD Normalization & 6 Clinical Safety Guards (<50ms):**
   - **CH VACD Dictionary (213+ Swissmedic + legacy `myvaccines` + DE/FR/IT/AT aliases):** Deterministically maps brand stickers (`Shingrix`→`HZ_RZV`, `Zostavax`→`HZ_ZVL`, `Prevenar 20` / `Apexxnar`→`PCV20`, `Capvaxive`→`PCV21`, `Vaxneuvance`→`PCV15`, `Prevenar 13`→`PCV13`, `Pneumovax 23`→`PPV23`, `Boostrix Polio` / `Repevax`→`dTpa-IPV`, `Revaxis`→`dT-IPV`, `Td-pur` / `Anatoxal DiTe`→`dT`, `FSME-Immun` / `Ticovac` / `Encepur`→`FSME`, `Efluelda` / `Fluad` / `Influvac` / `Vaxigrip` / `Fluarix`→`INFLUENZA`, `Comirnaty` / `Spikevax` / `Nuvaxovid`→`COVID19`) plus bonus vaccines (MMR, Hep A/B, HPV, Meningococcal, RSV, Varicella, Polio, Yellow Fever).
   - **Guard 1 — Sticker `EXP` Trap:** Rejects any date labeled `EXP`/`Verw.` or lying in the future.
   - **Guard 2 — Passive Ig Trap:** Explicitly flags `Tetagam`, `Tetanus-Immunglobulin`, `FSME-Bulin`, `Beriglobin` as `PASSIVE_IG_NOT_VACCINE` so they NEVER count toward active immunity!
   - **Guard 3 — Francophone `DTP` Trap:** In French booklets, raw `"DTP"` = *Diphtérie-Tétanos-Polio* (NO pertussis!), whereas German `"DTP"` = *Diphtherie-Tetanus-Pertussis*. If language=FR and no brand confirms `ca`/`pa`, flag pertussis status as ambiguous/missing!
   - **Guard 4 — Swiss Date & Ditto Resolver:** Parses `DD.MM.YYYY`, 2-digit years (disambiguated against patient DOB), **Roman numeral months** (`12.IV.18`, `14.XI.23`), partial dates (`10/2021`), and ditto marks (`"`, `do.`, `↓`) via row y-coordinates.
   - **Guard 5 — Temporal Launch-Year Sanity Check:** Automatically flags impossible extractions (e.g., `Shingrix` < 2021 in CH, `Comirnaty`/`Spikevax` < Dec 2020, `Prevenar 20`/`Apexxnar` < 2022, `Capvaxive` < 2025, `Prevenar 13` < 2010, or date < patient DOB).
   - **Guard 6 — Subtype Ambiguity Check:** Raw `"Pneumo"` without PCV/PPV or `"Herpes Zoster"` without RZV/ZVL triggers **`information_missing`** instead of falsely reporting `"Up to date"`.
4. **Selective Pass 2 — Zoomed Crop Re-Verification (~2–3s, only for flagged rows):**
   - Crop high-res original image at `row_box_2d` (+12% padding + column header) and re-read flagged rows; if Pass 1 and Pass 2 disagree, lock the row in amber (`NEEDS_VERIFICATION`) showing both candidate readings.
5. **Cropped-Row HITL Verification UI (<10s Pharmacist Check):**
   - Display **cropped image strips of each booklet row right beside the editable table cells** (`[Crop Image] | Date | Detected Entry | Canonical Class | Confidence Badge`).
   - Surface uncertain rows at the top; 1-click confirm/edit → instant deterministic status per vaccine: **`Up to date`** | **`Booster due`** | **`Catch-up needed`** | **`Information missing`** (+ bonus non-core vaccines parsed from the booklet!).

---

## 4. Pharmacist Counter UX Blueprint (<30 Seconds End-to-End)

Target time budget designed directly against the **2025 Swiss Documedis® usability study** findings (eliminating double entry, ambiguous statuses, and PDF switching):

| Step | Time Budget | Screen & Interaction Design |
| :--- | :--- | :--- |
| **0. Pharmacy Context** *(pre-set once per workstation)* | **0s** *(saved in localStorage)* | Top bar: **Canton Selector** (all 26 cantons + badge, e.g., `ZH` / `VD` / `BE` / `TI`) · **Language Switch** (`DE \| FR \| IT \| EN`) · **Zero-Storage Privacy Pill** · **New Patient Wipe Button**. |
| **1. Fast Entry OR Booklet Snap** | **0–12s** | **Left panel:** Quick Age/DOB + optional 1-click **"Scan / Upload Booklet"** (supports multi-page upload, webcam capture, OR 1-click loading of GSK's sample fictional booklets for fast demo!).<br>If booklet uploaded: cropped-row HITL strip lets pharmacist confirm/correct flagged rows in seconds. |
| **2. Adaptive Minimal Triage** | **12–18s** | **Smart Follow-Up Panel:** Only asks the **2–4 binary questions** that actually branch the Kleene K3 engine (e.g., *Pregnancy? [only if applicable]*, *Immunodeficiency / immunosuppressants?*, *Chronic conditions / BMI threshold?*, *Acute fever or severe vaccine allergy?*, *Regular infant <6m contact? [only if dTpa relevant]*, *Tick/outdoor risk-canton exposure? [only if TI resident]*). Quick-select `"Healthy adult — no risk factors"` 1-click shortcut! |
| **3. At-a-Glance 3-Axis Verdict Dashboard** | **18–25s** | Clean cards for all **6 Core Vaccines** (sorted: `Action Due` → `Doctor Needed` → `Info Missing` → `Up to Date`), each displaying a scannable **3-Pill Status Bar**:<br>1. **Clinical Status:** `Due Now` / `Booster Due` / `Catch-Up Needed` / `Up to Date (Next: YYYY-MM)` / `Info Missing`<br>2. **Pharmacy Permission (Canton):** `Allowed in [Canton]` / `Doctor Needed (Reason)` / `Conflict — Verify`<br>3. **OKP Coverage (from 1.1.2027):** `OKP Franchise-Exempt (10% Co-pay)` / `Self-Pay` / `Doctor Rx Required`<br>Plus inline buttons: **`Show Calculation`** (opens Proof Tree) · **`Exact Sources`** (verbatim quote + doc + version + date + approved link). |
| **4. Part A: Patient Explainer & Zero-PII Takeaway** | **25–30s** | 1-click **"Patient View / Handout"** button opens a **clean, brand-neutral, Grade-7 plain-language summary** in the patient's chosen language (`DE/FR/IT/EN`) with:<br>• What was checked & what is due (no brand names, no diagnosis)<br>• Whether the pharmacy can give it today or why a doctor visit is recommended<br>• Expected insurance coverage note<br>• **Bonus 1:** Client-side **QR Code → `.ics` Calendar Reminder** for next dose (e.g., Shingrix Dose 2 in 2 months / FSME Dose 2 — zero PII stored!)<br>• **Bonus 2:** Clean **Print / PDF** handout AND, when `Doctor Needed`, a neutral **"Note for Your Doctor"** citing the exact BAG/KLV/cantonal trigger + verified vaccine history! |

---

## 5. Hackathon Execution Plan (Kick-Off to Podium)

### 5.1 Pre-Kickoff Prep (What You Can Prepare RIGHT NOW)
Even before GSK's frozen data unlocks, prepare these reusable foundations:
1. Have **Jose** rank GSK #1 on Hack League.
2. Scaffold the Next.js + TypeScript + Tailwind + shadcn/ui + Vitest repository.
3. Implement the generic **Kleene-K3 Rule Engine + Proof Tree Evaluator + i18n Template Renderer** (empty data packs ready to plug in!).
4. Pre-build the **CH VACD 213-Brand Normalization Dictionary** + **Swiss/Roman Date Parser** + **Passive-Ig & FR-DTP Guards** + **Client-Side `.ics` QR Generator**.
5. Verify your **Gemini API key / Vertex AI endpoint** and test `response_schema` + `box_2d` JSON output on a sample blank/public vaccination card image.

### 5.2 First 60 Minutes After Kick-Off (Data Freeze Audit — DO NOT SKIP!)
When GSK unlocks the frozen 2 Dec 2026 resources, **spend 45–60 minutes inspecting every single file carefully before coding rules**:
1. **Confirm Final Vaccine Scope** (verify whether any vaccine changed at kick-off).
2. **Inspect the Metadata File:** Capture exact `document_id`, `title (DE/FR)`, `version`, and `date` for every official PDF into `pack-sources.json`.
3. **Audit the 26-Canton Excel Sheet:**
   - Write a small **deterministic Python/TS ETL script** to parse the Excel directly into `pack-cantonal-26.json` — **zero manual copy-paste errors across 26 × 6 = 156 cells!**
   - **Crucial Hunt:** Explicitly find every row where cantonal texts contradict each other, contain footnotes/exceptions (e.g., 1st dose vs booster, Rx required, age 16 vs 18, healthy-only, pilot exceptions), or leave blanks — and tag them cleanly in your conflict/condition schema!
4. **Inspect the Fictional Vaccination Booklets:** Catalog every visual edge case in GSK's test scans (formats, handwriting styles, stamps, stickers, abbreviations, missing dates, non-core vaccines) and make sure your OCR + normalizer hits **100% precision on every provided sample** (without hardcoding sample filenames!).
5. **Ingest the Approved Links List:** Hardcode *only* GSK's approved URLs into your citation & `"I don't know / Where to check"` router so you never emit an unapproved external link.

### 5.3 Ideal 4-Person Team Split & Sprint Plan
*(Scale smoothly to 3 or 5 people by merging/splitting tracks)*

| Track | Owner Role | Core Deliverables |
| :--- | :--- | :--- |
| **Track 1: Deterministic Rule Engine & Excel ETL** | Backend / Logic Engineer | Excel → `pack-cantonal-26.json` ETL; BAG clinical rules + date math for all 6 vaccines; KLV Art. 12a/4a & 7 mandatory-Rx triggers; `pack-sources.json` verbatim DE/FR quotes; **60+ Vitest golden tests (incl. DE===FR parity & all 26 cantons)**. |
| **Track 2: Booklet Reader & CH VACD Normalizer (Part B)** | AI / CV Engineer | Client-side EXIF/spread-split/PII-mask; parallel Gemini Flash Pass-1 + selective Pass-2 cropped re-read; CH VACD deterministic brand mapper + 6 safety guards; cropped-row image preview generator; tune until **<12s latency** and high accuracy on GSK sample scans. |
| **Track 3: Counter Assistant & Patient Explainer UI (Core + Part A)** | Frontend / UX Engineer | <30s Counter Assistant UI; adaptive triage pills driven by `missingFacts`; 3-axis traffic-light cards; expandable **"Show Calculation"** proof tree + exact source modals; DE/FR (+ IT/EN) live toggle; **Part A Patient View / Print + QR `.ics` reminder + Doctor Note**; Governance/Hot-Reload tab. |
| **Track 4: Domain QA, Red-Teaming & Pitch Lead** | Clinical / Product / Pitch Lead | Verify every verbatim DE & FR passage against GSK's PDFs; red-team the app like a hostile judge (try tricking it into brand names, diagnosis, wrong canton, messy dates, DE/FR mismatch, "I don't know" traps); choreograph & rehearse the 4-minute live demo + backup recording. |

### 5.4 Phased Build Schedule (24–36 Hour Hackathon Cadence)
- **Hours 0–2:** Kick-off data audit, Excel ETL script running, JSON schemas frozen, API contract locked between Tracks 1–3.
- **Hours 2–8 (Vertical Slice Milestone):** Core engine working for all 6 vaccines + all 26 cantons + 1st booklet scan running end-to-end into the UI with `Show Calculation` and exact citations in DE & FR.
- **Hours 8–16 (Full Feature Lock):** Complete cropped-row HITL booklet verification UI, all 6 clinical edge cases + cantonal conflicts + `"I don't know"` fallbacks, Part A Patient Explainer + Print + QR `.ics`, bonus IT/EN localization + bonus non-core booklet vaccines, Governance & Golden Test Runner tab.
- **Hours 16–20 (Red-Team & Speed Hardening):** Run full **60+ Golden Test Suite** (verify 100% pass & DE===FR parity), stopwatch-test complete counter flows (**must be <30s!**), test every GSK fictional booklet scan, add deterministic fallback handling if Wi-Fi/API hiccups during live demo.
- **Hours 20–End (Demo Polish & Rehearsal):** Rehearse the 4-minute live demo **at least 5 times** with a stopwatch, test projector resolution, and prepare 20-second answers for judge Q&A.

---

## 6. Winning 4-Minute Live Demo Script & Judge Q&A Battlecard

> [!TIP]
> **Pitch Rule from Brief:** *"Show a live demo on a real counter situation, not slides only. Explain how your rules are built and how you handle missing or conflicting information."* Keep slides to **max 2–3 ultra-clean visuals** (Opening Hook + Architecture/2027 Rollout) and spend **≥75% of your stage time inside the live product!**

### 6.1 Minute-by-Minute Live Demo Choreography
1. **0:00–0:35 — The 1 January 2027 Hook (1 Slide):**
   - *"In four weeks—on January 1, 2027—Art. 4a KLV lets Swiss pharmacists vaccinate adults 16+ and bill OKP directly without a prescription, franchise-free. Yet in winter 2023/24 only 37% of 65+ got a flu shot. Why won't 2027 magically close that gap? Because at the counter, a pharmacist has 30 seconds to cross-check the BAG plan, federal KLV exceptions, 26 different cantonal rules, and a handwritten paper booklet."*
2. **0:35–1:45 — Live Counter Scenario + Booklet Scan (<30s Stopwatch!):**
   - Pick **Canton Zurich (ZH)**, start a visible on-screen timer, and upload one of **GSK's messy fictional booklets** (Part B).
   - In ~8 seconds, show the **Cropped-Row Verification Strip**: highlight a smart catch (e.g., ignoring a printed sticker `EXP` date, excluding a passive `Tetagam` entry, or flagging an ambiguous handwritten `"Pneumo"` row as `Information Missing` instead of guessing!).
   - Click **Confirm** → Answer **only 2 adaptive triage pills** → Instant **3-Axis Traffic-Light Dashboard** appears under 30 seconds!
   - Click **"Show Calculation"** on **FSME** (proving the Swiss **10-year** rule!) and **dTpa / Shingles** → show step-by-step math + **exact verbatim passage, document name, version, and date**.
   - Click **DE → FR** live in front of the judges → **identical verdict + official French verbatim passage!**
3. **1:45–2:30 — Safety, Cantonal Conflicts & "I Don't Know":**
   - **Canton Switch (`ZH` → `VD` or `LU`):** Watch Pneumococcal/Herpes Zoster flip immediately to **`Doctor Needed`** (or 1st-dose restriction) with the exact cantonal clause cited.
   - **Trigger a Safety Exclusion (toggle `Immunocompromised` or `Pregnant`):** Watch Art. 4a Abs. 1bis KLV trigger clear **`Doctor Needed`** (no diagnosis, zero brand names!).
   - **Show `"I Don't Know" / Conflicting Texts`:** Open a conflicting cantonal entry or incomplete booklet vaccine → show the system explicitly saying **"Cannot confirm — conflicting/missing source"** with both verbatim quotes and the exact approved link to check.
4. **2:30–3:05 — Part A: Patient Explainer & Zero-PII Takeaway:**
   - Click **"Patient View"** → show the warm, plain-language, brand-neutral patient summary in DE/FR + **live QR code** generating a client-side `.ics` reminder for Dose 2 (e.g. Shingrix Dose 2 in 2 months) — *"Zero patient data stored. Zero `meineimpfungen.ch` privacy risk."*
5. **3:05–3:50 — Under the Hood: Explicit Rules, Maintenance & 2027 Rollout:**
   - Flash the **Rule Governance Tab**: show **`60/60 Golden Tests Passing (incl. 100% DE=FR parity)`**, explain your 3 separated JSON rule packs (BAG × 26 Cantons × KLV), and show how editing one rule hot-reloads cleanly with version hashing.
   - Briefly show the **3-Phase 2027 Swiss Rollout:** Phase 1 Day-1 HIN browser sidebar alongside **triaPHARM / Tactil / ProPharmaX** → Phase 2 **Documedis® / CDS Hooks + CH VACD FHIR** export → Phase 3 annual BAG + cantonal GitOps rule-pack updates with pharmacist sign-off.
6. **3:50–4:00 — Punchy Close:**
   - *"Under 30 seconds. Zero brand bias. Zero stored PII. Zero LLM guessing. Built for every Swiss pharmacy counter on January 1, 2027."*

### 6.2 Judge Q&A Battlecard (20-Second Answers for Tobias Sunderer & Caroline Köstinger)
- **Q: How do you guarantee the LLM never hallucinates a clinical or legal rule?**
  - *A:* "Because no LLM ever touches a clinical or legal decision. The VLM *only* transcribes raw visible characters and row crops from paper booklets, passes them through our deterministic CH VACD dictionary and temporal/passive-Ig guards, and requires pharmacist confirmation. Every clinical, cantonal, and OKP verdict is computed purely by a deterministic Kleene-3-valued rule engine backed by versioned JSON packs compiled straight from the official documents."
- **Q: How do you handle Swissmedic SaMD / MDR Rule 11 and HMG neutrality?**
  - *A:* "We designed strictly around **HMG Art. 32/55** and **Pharma-Kodex**—zero brand recommendations anywhere in verdicts or patient explainers, using generic antigen classes only. On **MepV / MDR Rule 11 (`BW630_30_007` v3.0)**, we stay strictly informational ('tool informs with verbatim rules, pharmacist decides, no diagnosis'), and because our engine is 100% deterministic and golden-tested rather than a black-box LLM, scaling into full Class IIa ISO 13485 / IEC 62304 certification is clean and auditable."
- **Q: How does this fit alongside Documedis® / triaPHARM / Tactil / ProPharmaX in real Swiss pharmacies?**
  - *A:* "A 2025 usability study of Documedis® Vaccination showed pharmacies struggle with pre-consultation counter triage and re-typing paper booklets across disconnected tools. We don't replace ProPharmaX or triaPHARM—Day 1 launches as a zero-IT HIN browser sidebar, and Phase 2 plugs directly into **Documedis®, Tactil/Abilis, and ProPharmaX** via **CDS Hooks** and **HL7 FHIR CH VACD** (ready for EPD and the ~2030 E-GD)."
- **Q: How do you keep 26 cantons and annual BAG updates current without breaking accuracy?**
  - *A:* "Rules are versioned data packs—completely separated into BAG Clinical, KLV Reimbursement, and 26 Cantons—with `effectiveFrom` dates and exact source metadata. When BAG publishes the annual *Impfplan* or a canton updates its ordinance (like Aargau in March 2026 or Solothurn's 12+ pilot in March 2027), updating a single validated JSON pack runs our automated golden regression suite before publishing—zero code changes required."
- **Q: What about patient privacy after `meineimpfungen.ch`?**
  - *A:* "Strict **nDSG Art. 7 Privacy by Design** and **StGB Art. 321** protection: our entire decision engine runs in ephemeral browser memory with zero database and zero patient accounts. Even booklet cover pages are masked client-side before OCR, and Dose-2 reminders are generated locally as standard `.ics` files via QR code."
