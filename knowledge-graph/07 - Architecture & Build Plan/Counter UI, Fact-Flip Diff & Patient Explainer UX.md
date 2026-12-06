---
type: architecture
layer: "Frontend UX & Patient Explainer"
status: "Implemented & Verified"
priority: P0 - Critical
aliases:
  - Counter UI & Patient Explainer UX
  - Fact-Flip Diff UX
  - Offizin-Benutzeroberfläche & Patienten-Erklärung
  - Interface Comptoir & Explication Patient
  - 30-Second Pharmacist UX
tags:
  - gsk/architecture
  - architecture/ux
  - ux/counter-cockpit
  - ux/patient-explainer
  - ux/fact-flip
---

# Counter UI, Fact-Flip Diff & Patient Explainer UX

> [!info] Design Target: `<30 Seconds` End-to-End (Never `>1 Minute`)
> Grounded in the **2025 Swiss Documedis® Vaccination usability study** (eliminating double entry, ambiguous statuses, and PDF tab-switching) and Slide 13's **20% Pharmacist Usability** + **10% Creativity** rubric. Every pixel follows strict **3-Layer Progressive Disclosure**: instant counter verdict on Layer 1, deep official proof on Layer 2 drawers, and live stage verification on Layer 3.

---

## 1. End-to-End `<30s` Counter Interaction Flow

```mermaid
flowchart LR
    S0["0s: Sticky Header<br/>Pharmacy Canton · Exposure Canton<br/>DE/FR/IT/EN · 05.12.2026 / 01.01.2027<br/>0B Stored · Shred & Next Patient"] --> S1["0-12s: Entry<br/>Glass-Box Question Bar (<0.8s)<br/>OR Booklet Upload + Row-Crop HITL"]
    S1 --> S2["12-18s: Minimal Triage<br/>Only Un-Short-Circuited K3 Pills<br/>+ 1-Click Healthy Adult Shortcut"]
    S2 --> S3["18-25s: Layer 1 Cockpit<br/>Live Fact-Flip Delta Banner (<5ms)<br/>8 Priority Vaccine Cards + Co-Admin Card"]
    S3 --> S4["25-30s: Part A Takeaway<br/>Easy-Read Patient Card (3-Tier Cost)<br/>Print · QR .ics Dose-2 · Zero-PII GP Slip"]
    S3 -.->|"1-Click Drill-Down"| L2["Layer 2 Drawers<br/>Yellow-Highlighted PDF (<50ms)<br/>26-Canton Comparison Pill Grid"]
    S0 -.->|"Stage Proof"| L3["Layer 3 Modal<br/>Live In-Browser Audit (<200ms)"]
```

| Counter Step | Time Budget | User Action & Visual Payoff |
| :--- | :---: | :--- |
| **0. Workstation Context** | **0s** *(persisted once)* | `Pharmacy Canton` (`ZH`, `NE`, `VD`, `BE`, etc.) + UI language (`DE \| FR \| IT \| EN`) pre-set once on the counter terminal (zero patient data persisted!). |
| **1. Fast Question OR Booklet Snap** | **0–12s** | Pharmacist either types/speaks any DE/FR/EN counter question into the **Glass-Box Question Bar** (`<0.8s` → visible editable Fact Chips) **OR** snaps/uploads a booklet (`~6–7.5s` → zoomed row-crop HITL verification strip with Amber abstention locks). |
| **2. Adaptive Minimal Triage** | **12–18s** | Only the **2–4 binary questions** demanded by un-short-circuited Kleene-K3 `missingFacts` appear — plus a 1-click **`Healthy adult — no risk factors`** fast path. |
| **3. At-a-Glance 8-Vaccine Cockpit** | **18–25s** | 8 mandatory vaccine cards sorted by urgency (`Action Due` → `Doctor Needed` → `Conflict / Missing` → `Up to Date`), each with a **3-Pill Status Bar**, **Epistemic Provenance Badge**, **`Show Calculation`** Proof Tree, clickable **Yellow-PDF Source Chips**, and a **Same-Day Co-Admin Card**. |
| **4. Part A Patient Takeaway** | **25–30s** | 1-click **`Patient View / Handout`** opens a warm, Grade-7, brand-neutral summary in DE/FR/IT/EN with **3-Tier Cost Clarity**, **Print Sheet**, **Client-Side QR `.ics` Dose-2 Reminder**, and **Zero-PII GP Handoff Slip** (when `Doctor Needed`). |

---

## 2. Layer 1 — Pharmacist Counter Cockpit

### 2.1 Sticky Top Utility Bar
- **Two-Canton Selector:** Primary **`Pharmacy Canton`** dropdown (all 26 cantons, drives legal permission) + compact **`Exposure Canton`** selector (defaults to Pharmacy Canton; lets a [[Canton TI - Ticino|Ticino (`TI`)]] resident specify visits to Swiss FSME risk cantons, catching [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]!).
- **Instant Language Toggle (`DE | FR | IT | EN`):** Re-renders deterministically in **`<5ms`** with mathematically identical verdicts and official verbatim DE/FR passages.
- **Policy Date Toggle (`05.12.2026` ↔ `01.01.2027`):** Defaults to frozen hackathon date **`05.12.2026`** per `[[00_README.pdf]]`; 1 click previews **`01.01.2027`** autonomous KLV Art. 4a OKP reform (highlighting `GE`/`TI` pre-2027 vs post-2027 shifts!).
- **Honest Privacy & Neutrality Pill:** `0 B Stored · Ephemeral RAM · 0/213 Brands · Offline-Ready`.
- **`[Shred & Next Patient]` Button:** Prominent red/slate wipe action that clears all React state, uploaded image object URLs (`URL.revokeObjectURL`), and Fact Chips from browser RAM in 1 click.

### 2.2 Glass-Box Counter Question Bar + Editable Fact Chips
Built specifically to dominate Slide 14's [[Live Unseen Jury Exam Playbook|Live Unseen Jury Exam]] (*"2–3 unseen pharmacist questions, then change one fact or switch to French"*):
- Pharmacist enters any free-text DE/FR/EN prompt (e.g., *"66-jähriger gesunder Mann in Neuenburg möchte Gürtelrose- und Pneumokokken-Impfung"* or *"Femme enceinte de 33 semaines à Zurich, vaccin VRS?"*).
- `/api/extract-slots` (`<0.8s`, with `<2ms` offline regex fallback) extracts structured facts and displays them immediately as **visible, 1-click editable Fact Chips** (`Age: 66` · `Pharmacy: NE` · `Focus: Herpes Zoster, Pneumococcal` · `Pregnant: No` · `Record: Present`).
- Every chip can be edited or toggled in **1 click** (`66 → 64`, `ZH → NE`, `Pregnant: Off → On`, `Dose 2 → Dose 1`, `Add Polio IPV`, `No Booklet`) — **zero re-typing** when the jury flips one fact!

### 2.3 `<5ms` Live Fact-Flip Delta Banner
Whenever **any single fact changes**, the top of the dashboard smoothly flashes a high-contrast **Delta Diff Banner** (dismissible, stays pinned until next edit):

> [!example] Live Stage Delta Banner Mockup (`Age 66 → 64` in Canton `NE`)
> **FACT FLIPPED:** `Age: 66 → 64` *(recomputed in `1.4 ms`)*
> - **Herpes Zoster (Shingles):** `Allowed in NE Pharmacy` → **`Doctor Needed`** — *Trigger: `CANTON_NE_HZ_MIN_AGE_65` (NE Arrêté 05.09.2023 requires age ≥65; prevails over pharmaSuisse 11.11.2026)* `[Open Source PDF]`
> - **Influenza / COVID-19 / Pneumococcal:** `Recommended ≥65 (OKP)` → **`Not routinely recommended (16–64 without risk)`** — `[Show Calculation]`

### 2.4 Eight Mandatory Vaccine Cards + Epistemic Badges + Conflict Display
Each of the **8 mandatory vaccines** ([[Influenza (Seasonal Flu)]], [[COVID-19]], [[Tick-Borne Encephalitis (FSME)]], [[Herpes Zoster (Shingles)]], [[Diphtheria Tetanus Pertussis (dTpa Polio)]], [[Pneumococcal (PCV)]], [[Meningococcal (ACWY & B)]], [[RSV (Respiratory Syncytial Virus)]]) renders a scannable card containing:

1. **3-Pill Status Bar:**
   - **Clinical Status:** `Due Now` | `Booster Due` | `Catch-Up Needed` | `Too Early (Due YYYY-MM-DD)` | `Up to Date (Next: YYYY-MM)` | `Not Indicated` | `Information Missing`
   - **Pharmacy Permission (`[Canton]`):** `Allowed Today` | `Follow-Up Only (Dose 2+)` | `Doctor / Rx Needed` | `Not in Cantonal List` | `Conflict — Verify`
   - **OKP Coverage (`05.12.2026` / `01.01.2027`):** `OKP Franchise-Free (10% Co-pay)` | `OKP Only With Doctor's Order` | `Recommended — Self-Pay` | `Self-Pay` | `UVG / MV Priority`
2. **4-Tier Epistemic Provenance Badge** (see [[Epistemic Provenance & Conflict Handling]]):
   - **Green — `Cantonal Confirmed`** (primary cantonal ordinance verified)
   - **Red/Amber — `Cantonal Prevails Over pharmaSuisse`** ([[Canton NE - Neuchâtel|NE]] triple conflict — automatically unfolds side-by-side comparison of BOTH official texts!)
   - **Purple/Amber — `Impfplan vs. KLV Discrepancy`** (e.g., [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict|Pneumococcal CKD Stage 4 vs 3]], [[Trap 11 - Meningococcal Quadruple Trap|MenB single-case PEP]], [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule|≥65 `Zusatzimpfung` 2023–2025 window]])
   - **Slate/Amber — `pharmaSuisse-Only / Older Cantonal Text`** (explicitly discloses all **58 `pharmaSuisse-only` rows** across `AI, JU, NW, OW, SH, VD` + `GL(4)` + `SG(2)` + `TI(4)` and older cantonal texts `GL 2020`, `SG 2021`, `TI 2024`, plus `AR/TG/UR` general-text conservative RSV exclusion!)
3. **Expandable `Show Calculation` Proof Tree** (for ALL 8 vaccines!) displaying exact date math, rule IDs, and clickable **Yellow-PDF Source Chips**.

### 2.5 Deterministic Same-Day Co-Administration & Technique Card
Appears automatically whenever ≥2 vaccines are `Due Now` and `Allowed Today` (directly answering Slide 10's exact co-administration example and [[Co-Administration, Pregnancy & Technical Rules]]):
- **Non-Live Co-Admin Confirmation (`IP26 p. 43`):** Confirms all 8 mandatory adult vaccines are non-live (*Totimpfstoffe*) → **may be co-administered on the same day** (left vs right deltoid, or `≥2.5 cm` apart if same limb; never mixed in one syringe) or at any arbitrary interval.
- **Explicit RSV + Flu/COVID Citation (`RSV26 p. 7`):** Cites explicit BAG approval for same-day RSV + Flu and/or COVID-19.
- **Shared `AS01E` Adjuvant Reactogenicity Counsel (`RSV26 p. 10`):** When both recombinant zoster and RSV are due, alerts the pharmacist that the adjuvanted RSV option shares the `AS01E` adjuvant with recombinant zoster — counsel on additive local/systemic reactogenicity (or space if patient prefers).
- **Anticoagulation / Bleeding Disorder Callout (`IP26 p. 43 Kap. 5.b`):** Whenever `anticoagulation === true`, pins a high-visibility technical reminder: **ALWAYS inject IM (never SC, overriding SmPC)** — `25G` long thin needle, *M. deltoideus*, **no aspiration**, **≥2 min firm compression without rubbing**.

---

## 3. Layer 2 — Slide-Over Drawers (Zero Main-Screen Clutter)

### 3.1 Official Yellow-Highlighted PDF Proof Viewer (`<50ms`)
- Clicking **any** citation chip opens a crisp slide-over drawer showing:
  1. **Exact Metadata Header** (from `04_Sources_metadata.xlsx`): Document ID (`D01`–`D05`), Official Title, Version, Date, Page Number, and truncated SHA-256 hash proving it came from the frozen `02.12.2026` pack.
  2. **Pre-Rendered Local `.webp` Official PDF Page** (`public/pdf-pages/`) with a **pixel-accurate translucent yellow highlight overlay** (`[xmin, ymin, xmax, ymax]` normalized `[0..1]`) directly over the exact BAG / KLV / pharmaSuisse sentence!
  3. **Verbatim Passage Box** (exact quoted text) + **Approved `L01–L04` Deep Links** (`Infovac`, `Swissmedicinfo` for SmPC/excipient/allergy check, `BAG` portals — zero live scraping!).

### 3.2 Fast 26-Canton Comparison Pill Grid Drawer
*(Replaces the cut 5-hour interactive SVG choropleth map per [[Six Unfair Edges & Cut List]] — 10× faster to ship and far cleaner on a projector!)*
- Displays all **26 cantons (`AG`–`ZH`)** in a compact pill grid for the selected vaccine, color-coded into 4 crisp states:
  - **Green (`Y`)** — Allowed without Rx (subject to general conditions)
  - **Blue (`F`)** — Follow-up doses only (`GR` dTpa/Pneu/Men; `VD` HZ/dTpa)
  - **Red (`N`)** — Not in cantonal list (Doctor only)
  - **Amber (`!`)** — Cantonal conflict or special override (`NE` triple conflict; `FR`/`VD` no IPV; `GR|HZ` immunocompetent only; `AG|COVID-19` SmPC age)
- Includes live **`05.12.2026 ↔ 01.01.2027`** re-coloring and **1-click preview** (clicking any canton pill flips `pharmacyCanton` and triggers the Live Fact-Flip Delta Banner!).

---

## 4. Part A — Easy-Read Patient Card & Zero-PII Takeaways

> [!tip] Grounded in BAG Health Literacy Data (`HLS19-21-CH`)
> Switzerland's official BAG `HLS19-21-CH` survey found that **49% of the Swiss population has low or problematic health literacy**. Part A is designed at a calm, supportive **Grade-7 plain-language reading level**, passes `assertBrandNeutral()` (`0/213` brand names!), contains **zero clinical diagnoses**, and works in **DE, FR, IT, and EN**.

### 4.1 The 3-Question Patient Screen & Print Card
Every patient card clearly answers 3 questions in calm visual blocks:
1. **What is recommended for you today?** *(Generic vaccine names only — e.g., "Seasonal Flu", "Pneumococcal conjugate vaccine", "Shingles vaccine — Dose 2 due from 15.12.2026")*
2. **Can this pharmacy vaccinate you today?** *(Clear green "Yes, right here today" OR calm blue "Please see your doctor — here is why", citing the exact cantonal/federal reason without alarming medical jargon)*
3. **What will it cost? — 3-Tier Cost Clarity:**

| Cost Tier | Visual Badge | Exact Plain-Language Explanation | Concrete Examples |
| :--- | :---: | :--- | :--- |
| **Tier 1: Basic Insurance (OKP)** | **Green** | Covered by basic health insurance (**exempt from your annual deductible / *Franchise*** since 01.01.2026; only the **10% co-pay / *Selbstbehalt*** applies). *(Clearly notes if a doctor's prescription is required first under Art. 4a Abs. 1bis KLV or pre-2027 rules.)* | Healthy ≥65 Flu, COVID-19, Shingles, PCV; exposed FSME; routine dTpa booster |
| **Tier 2: Recommended — Self-Pay Today** | **Amber** | Clinically recommended by the Swiss BAG vaccination plan, **but currently NOT reimbursed by basic health insurance (OKP)** — you pay out of pocket (or check supplemental insurance). | Non-pregnant **RSV ≥75 / 18–74 risk** (`KLV-Ref27 p. 21`); **Pertussis / Flu cocooning** for newborn contacts (`KLV-Ref27 p. 5`); **16–17yo high-risk PCV** (`KLV-Ref27 p. 10`) |
| **Tier 3: Optional — Self-Pay / Other Payer** | **Slate** | Available on personal request (self-pay), OR covered by employer (occupational) / Accident Insurance (UVG) / Military Insurance (MV). | Healthy 16–64 Flu; healthy 50–64 Shingles; travel ACWY; occupational FSME |

### 4.2 Three High-Impact Zero-PII Patient Utilities
1. **Clean Print Handout (`@media print`):** Formats cleanly onto a single A4/A5 sheet with an approved **`L01` Infovac (`infovac.ch`)** patient-information link and QR code.
2. **Client-Side QR `.ics` Dose-2 Calendar Reminder:** Whenever a multi-dose series has an upcoming next dose (e.g., [[Booklet B2 - Pierre-Alain Rochat (NE, FR)|B2]] Shingles Dose 2 due `15.12.2026`, [[Booklet B5 - Léa Morand (VD, FR)|B5]] MenB Dose 2 due now, or FSME Dose 2/3), renders a **locally generated QR code** containing a standard VEVENT `.ics` reminder with **zero PII** (only generic vaccine class + target due date — never name, DOB, or diagnosis!).
3. **1-Click Zero-PII GP Handoff Slip:** Whenever any due vaccine resolves to `Doctor Needed` (e.g., `B2` Pneumococcal in `NE`, `B5` MenB Dose 2 in `VD`, pregnancy, immunodeficiency, missing vaccination card), generates a concise, printable/copyable **Note for Your Doctor** listing:
   - Exact triggering rule (`Art. 4a Abs. 1bis KLV` / cantonal ordinance + date),
   - Verified generic immunization dates from the booklet (no patient name persisted!),
   - Zero diagnostic claims — strictly factual handover so the GP saves time.

---

## 5. Layer 3 — Live Stage Audit Modal (`<200ms`)

Accessible via a subtle **`[Verify Rules & Run Audit]`** button in the top bar. Clicking **`[Run Live Audit]`** executes the shared pure-TypeScript test runner right inside the browser in **`<200ms`** and renders a clean scorecard:
- `208 / 208` Cantonal Rules Verified (`171 Allowed · 5 Follow-Up · 32 Not in List · 3 NE Conflicts`)
- `15 / 15` Forensic Official PDF Jury Traps Passed
- `5 / 5` Frozen Booklets (`B1–B5`) Ground-Truth Matches (`05.12.2026`)
- `0` `DE ↔ FR` Parity Diffs (`100%` identical verdicts, dates, and citations)
- `0 / 213` Brand & Pharma-Name Leaks (`assertBrandNeutral()`)
- `100%` Citation Coverage · `0 B` Patient Data Stored

---

## Related Notes
- [[Architecture & Build Index]]
- [[System Architecture & Tech Stack]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[CH VACD Brand Dictionary & Neutrality Linter]]
- [[Six Unfair Edges & Cut List]]
- [[Live Unseen Jury Exam Playbook]]
- [[Judging Rubric & Scoring Strategy]]
- [[Co-Administration, Pregnancy & Technical Rules]]
- [[Epistemic Provenance & Conflict Handling]]
- [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)]]
