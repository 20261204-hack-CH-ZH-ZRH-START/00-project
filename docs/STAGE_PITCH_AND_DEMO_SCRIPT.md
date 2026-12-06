# GSK × START Hack 2026 — Final Pitch Deck & Live Stage Script
**Case:** *The Trusted Vaccine Navigator* (Caroline Köstinger & Tobias Sunderer, GSK Switzerland)  
**Target Judging Weights (GSK Slide 13):**
- **40% Accuracy & Sourcing** (*Correct, exact passage cited with link, version & date*)
- **30% Safety & Feasibility** (*Asks rather than guesses, zero stored PII, zero brand bias, explicit deterministic rules*)
- **20% Pharmacist Usability** (*< 30 seconds target, 1 minute max at the counter*)
- **10% Creativity** (*Plain-language patient handout, Zero-PII `.ics` QR calendar reminder, GP referral slip, 2026 ↔ 2027 OKP toggle*)

---

## PART 1 — 6-Slide Pitch Deck Structure (GSK Slide 14, Item 3)

### Slide 1 — The Counter Bottleneck on 1 January 2027 (30 sec)
- **Why now:** From **01.01.2027**, Swiss basic insurance (**OKP, Art. 12a KLV**) covers pharmacist-administered vaccinations for everyone **16+** (franchise-exempt, 10% co-pay) without a doctor's prescription.
- **The real problem at the pharmacy counter:** To answer *"Can I get this today, and will insurance pay?"*, a pharmacist currently has to cross-check **3 separate layers** in under 60 seconds:
  1. **Medical need** (50-page *BAG Impfplan 2026* + *Sept 2026 RSV Bulletin* updates),
  2. **Cantonal pharmacy law** (26 cantons with different lists, minimum ages, and *pharmaSuisse* disagreements),
  3. **OKP reimbursement** (*KLV Art. 12a* + the 7 *Art. 4a Abs. 1bis* exceptions that still require a medical order).
- **Our solution:** **The Trusted Vaccine Navigator** — one 15-second screen that resolves all 3 layers deterministically, scans paper booklets, and proves every single answer on the highlighted official PDF page.

---

### Slide 2 — Benefits for Pharmacists & Patients (30 sec)
| For the Pharmacy Team (Primary User) | For the Patient (Part A & Follow-Up) |
| --- | --- |
| **< 15s decision** instead of 10+ minutes searching PDFs | **Plain-language handout** in **DE / FR / IT / EN** (what it protects against, why recommended, common side effects, exact cost tier) |
| **Catches real legal & clinical traps** (e.g., Neuchâtel cantonal text vs *pharmaSuisse*; healthy 55y Shingles self-pay; Adult RSV recommended vs **CHF 0 OKP**) | **Zero-PII `.ics` QR Code** on screen — patient scans with phone camera to save their 2nd dose / booster reminder locally without giving email or phone |
| **1-click GP Referral Slip** whenever a cantonal restriction, pregnancy rule, or *Art. 4a Abs. 1bis* exception requires a physician | **Brand-neutral trust** — zero product pushing, linked directly to *Infovac* & *Swissmedicinfo* |

---

### Slide 3 — Technical Design: AI Reads Input, Deterministic Code Decides Law (45 sec)
> **Key Architecture Message (GSK Slide 12):** *"LLMs never decide cantonal law or dose schedules."*

```
[ Counter Question OR Paper Booklet Photo / Webcam ]
                        │
        ┌───────────────┴───────────────┐
        ▼                               ▼
  1. Local Canvas Guard          2. Vision / Slot Parser
  • Masks Cover Name/Street      • Reads handwriting + stamps
  • Laplacian blur check         • Maps 235+ Swiss brands → generic CH VACD tokens
  • Quarantines lot/expiry       • Flags blurry rows for pharmacist confirmation
        └───────────────┬───────────────┘
                        ▼
  3. Deterministic 3-Layer Swiss Rule Engine (< 1 ms, 100% Offline-Capable)
  • Layer 1: BAG Impfplan 2026 + Sept 2026 RSV Update (date math + Show Calculation)
  • Layer 2: 26 Cantons × 8 Vaccines = 208 typed cantonal rules (Cantonal law > pharmaSuisse)
  • Layer 3: KLV Art. 12a (Today 05.12.2026 vs 01.01.2027 Reform + 7 Rx-only exceptions)
                        │
                        ▼
  4. Brand-Neutrality Gate + Highlighted Official PDF Proof + Zero-RAM Shred
```

---

### Slide 4 — Six Non-Negotiable Safety Guardrails & Accuracy Results (45 sec)
- **Accuracy Benchmark Results (Built-in `System Check` + Automated Test Suite):**
  - **`22 / 22`** automated clinical, cantonal & legal test suites passing (`~100 ms`).
  - **`208 / 208`** cantonal pharmacy rules verified across all **26 cantons × 8 vaccines** (including all **3** cantonal-law vs *pharmaSuisse* disagreements in **NE** and **SH**).
  - **`5 / 5`** fictional booklets (**B1–B5**, `68` handwritten/sticker rows across `12` spreads) parsed with **100% trap detection** (crossed-out rows, passive RSV antibody *Beyfortus*, expiry-vs-admin date swap, French *Rappel DTP* ambiguity, blurry date confirmation).
  - **`34 / 34`** official PDF citations linked with exact full-line yellow highlights, SHA-256 hashes, version dates, and direct `bag.admin.ch` URLs.
  - **`DE ≡ FR ≡ IT ≡ EN` parity verified:** Identical statuses across all 4 languages (`0` drift).
  - **`0` Brand Leaks & `0 Bytes` Stored:** Outbound linter blocks 235+ vaccine trade names & manufacturer names (*HMG Art. 32/55*); RAM-only state (`nDSG`).

---

### Slide 5 — How a Swiss Partner Can Adopt & Run It Tomorrow (30 sec)
- **Who deploys it:**
  1. **Professional body / neutral host:** *pharmaSuisse* or *Infovac* as a standalone web counter tool for independent pharmacies.
  2. **Pharmacy software & chain integration:** Embeddable widget inside **Galenica / Amavita / Sun Store / Coop Vitality / TopPharm / Rotpunkt** counter workflows or **HCI Solutions ( Compendium / Documedis ) / Abacus / Pharmatic**.
- **Why operations & compliance teams say YES:**
  - **Zero patient database = Zero nDSG / hosting liability** (stateless container, `< CHF 0.003` per booklet scan).
  - **Versioned Regulatory Rule Packs:** When a canton updates its ordinance or BAG publishes the 2027 Vaccination Plan, a pharmacist-auditor updates one JSON rule + SHA-256 PDF page — deterministic regression tests verify all 26 cantons before release.

---

## PART 2 — Live Demo Choreography (2 Min 30 Sec — GSK Slide 14, Item 1)

> **Before going on stage:**
> 1. Make sure `http://localhost:3000` is open on the clean **Step 1** welcome screen (`Reset / Next Customer`).
> 2. Make sure `GEMINI_API_KEY=...` is pasted in `app/.env.local` (check that the badge in *Scan Vaccination Booklet* says **`Live Vision Ready`**).

### Beat 1 — Counter Question in < 15 Seconds (GSK Slide 10 Classic Case)
1. Click the first example card: **`55y Healthy · Zürich · Flu + Shingles`** (or type it live).
2. Point to the **Direct Answer** box at the top (< 5 seconds):
   - *"In Zürich, both **Flu** and **Shingles** can be given **together today** (non-live vaccines, separate deltoids). Both are **Self-Pay** for a healthy 55-year-old because basic insurance covers Shingles and routine Flu from age 65."*
3. Click **`BAG Plan p.19`** (or `Why & Official PDF Proof ▾`) on Shingles → the **Official PDF Drawer** slides open with the **exact BAG paragraph highlighted in yellow**, version date, SHA-256, and direct `bag.admin.ch` link. Close drawer.
4. Flip the top-right toggle **`Today (05.12.2026)` → `From 01.01.2027 Reform`** and change **`Age: 55` → `66`**:
   - Point to the **Live Change Banner**: *"Watch what happens when this customer is 66 on January 1st, 2027: Shingles and Flu flip immediately to **OKP Covered (no deductible, 10% co-pay)** directly in the pharmacy!"*
5. Now switch **`Pharmacy Canton: ZH` → `NE — Neuchâtel`**:
   - Point to the red alert: *"Wait — in Neuchâtel, *pharmaSuisse* says Yes, but **Neuchâtel cantonal law** says No for Shingles & Pneumococcal. Official cantonal law wins automatically, and 1 click generates a **Doctor Referral Note**."*

### Beat 2 — Patient Handout & Zero-PII QR Code (Part A — 25 Seconds)
1. Switch canton back to **`ZH`** and click the green **`Customer Handout & QR`** button.
2. Show the plain-language explanation (*Protects against*, *Common side effects*, *Insurance / Cost*, **0 Brand Leaks** badge) + the **Zero-PII `.ics` QR Code** for the Shingles 2nd dose in 2 months. Close modal.

### Beat 3 — Booklet Scan + Unclear Entry Confirmation + "Show Calculation" (Part B — 45 Seconds)
1. Click **`Reset / Next Customer`** → click **`Scan Vaccination Booklet`** → click **`B1 · Meier (62f, ZH)`** (or scan with **`Use Camera`** / **`Upload Photo / PDF`**).
2. Point to the amber banner: *"Booklet B1 has 1 blurry handwritten FSME date (`12.04.202?`) and a crossed-out Pneumococcal sticker (`irrig!`). Instead of guessing, the Navigator crops the exact handwritten line for the pharmacist to confirm."*
3. Click **`Edit Question / Booklet`** (already open automatically when a row needs confirmation!), pick/confirm the date on the cropped row (`Confirm`), and scroll to **TBE / FSME** or **dTpa**:
   - Click **`Why & Official PDF Proof ▾`** → **`Show Calculation`** to show the exact date-arithmetic formula (`Last dose + 10y booster interval`).

---

## PART 3 — Jury Live Test Cheat-Sheet (GSK Slide 14, Item 2)

During the **Live Test**, the jury gives every team **2–3 unseen pharmacist questions + 1 unseen booklet (`B6`)**, then **changes one fact** or **switches to French**:

1. **Unseen Counter Questions:**
   - Click **`Reset / Next Customer`**, set the **Pharmacy Canton** and **Insurance Date (`05.12.2026` vs `01.01.2027`)** asked by the jury, type/paste (or dictate via the **`🎙️ Mic`** button in DE/FR/IT/EN) their question, and hit **`Check Eligibility`**.
   - Need to quote a raw legal article on the spot? Press **`⌘K`** (`Search Sources ⌘K` in the top bar) to instantly search all 34 BAG/KLV PDF passages and 208 cantonal rules and open the highlighted official PDF page in 1 click.
   - If the app shows an amber **Clarifying Question** box (e.g. *"Date of last tetanus vaccination?"*), ask the jury aloud — **Slide 13 awards 30% for asking rather than guessing!**
2. **Unseen Booklet (`B6`):**
   - Click **`Scan Vaccination Booklet`** → click **`Use Camera`** (if paper) or **`Upload Photo / PDF`** (if digital file; select all spread files at once or use **`+ Append Spread`**).
   - Confirm any amber blurry/uncertain row before reading out the final status!
3. **"Now change one fact" / "Switch to French":**
   - **Switch to French:** Click **`FR`** in the top bar — every card, handout, and calculation updates in `< 1 ms` with identical clinical/legal verdicts.
   - **Flip 1 fact in 1 click:** Right on the Step 2 customer bar, edit **`Age`**, click **`+ Pregnant`**, **`+ Chronic Risk`**, or **`+ Weakened Immunity`**, or change **`Pharmacy Canton`** in the top bar!
