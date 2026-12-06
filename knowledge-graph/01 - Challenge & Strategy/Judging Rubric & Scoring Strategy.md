---
type: strategy
title: "Judging Rubric & Scoring Strategy"
aliases:
  - "Judging Criteria"
  - "Scoring Strategy"
  - "Bewertungskriterien"
  - "Critères d'évaluation"
status: verified
updated: 2026-12-04
tags:
  - gsk/challenge
  - gsk/rubric
---

# Judging Rubric & Scoring Strategy

> [!important] The Single Most Important Sentence in the GSK Deck ([[Source P00 - GSK README & Pitch Presentation|Slide 13]])
> **"Accuracy and safety carry 70% of the score: a correct, sourced answer matters more than a polished interface."**

---

## 1. Weighted Judging Rubric

```mermaid
xychart-beta
    title "GSK Judging Weights (70% = Accuracy, Sourcing, Explicit Rules & Safety)"
    x-axis ["Accuracy & Sourcing", "Safety & Feasibility", "Pharmacist Usability", "Creativity"]
    y-axis "Weight (%)" 0 --> 45
    bar [40, 30, 20, 10]
```

| Criterion | Weight | Slide 13 Tagline | What Actually Decides #1 vs. #4 |
| :--- | :---: | :--- | :--- |
| **1. Accuracy & Sourcing** | **40%** | *Correct, exactly sourced* | Zero mistakes on the **15 hidden PDF traps**, **208 cantonal cells**, **5 booklets (`B1–B5`)**, and **unseen `B6`**; exact yellow-highlighted official PDF passage + version + date; provable `DE ≡ FR` parity; `"Show calculation"` for **all 8** vaccines. |
| **2. Safety & Feasibility** | **30%** | *Asks, never guesses, private* | **Zero LLM in clinical/legal verdicts** (100% explicit Kleene-K3 rules); catches all 7 `Art. 4a Abs. 1bis` medical-order triggers + cantonal bans; zero brand leaks (`0/213` runtime linter); zero data stored; handles conflicting & blurred entries honestly without hallucinating. |
| **3. Pharmacist Usability** | **20%** | *30 s target, 1 min maximum* | Under **30 seconds** end-to-end at the counter; asks *only* the missing branching questions (`missingFacts`); instant at-a-glance 3-pill verdict; clean cropped-row HITL booklet verification; crisp plain-language Part A patient card. |
| **4. Creativity** | **10%** | *Explainer and bonus ideas* | Smart engineering on hard parts (blur-aware Validation Sandwich OCR, `<5ms` Live Fact-Flip Delta Diff, 4-tier Epistemic Provenance Badges, same-day Co-Admin card, Zero-PII QR `.ics` Dose-2 reminder, GP Handoff Slip, bonus `IT/EN` & bonus booklet vaccines). |

---

## 2. "What Good Looks Like" — Rubric Mapped to Our Engineering Proof

Every bullet below comes directly from the START Hack League Zürich 2026 judging guidance ([[Source P00 - GSK README & Pitch Presentation]]):

| Rubric Bucket | Official "What Good Looks Like" Checklist | Our Concrete Proof Point on Stage |
| :--- | :--- | :--- |
| **Accuracy & Sourcing (40%)** | • Every answer is correct for age, health situation, vaccination history & canton<br>• Every answer shows exact passage, document, version & date<br>• Booklet reader extracts vaccines/dates accurately & classifies (`up to date`, `booster due`, `catch-up needed`, `information missing`)<br>• `"Show calculation"` explains next dose date math<br>• Says `"I don't know"` + where to check instead of guessing<br>• Identical answer in German and French | • Pure-TS [[Deterministic Kleene-K3 Rule Engine Spec\|Kleene-K3 Engine]] covering all 8 vaccines × 15 PDF traps × 208 typed cantonal rules<br>• Clickable **Yellow-Highlighted Official PDF Drawer (`<50ms`)** with `04_Sources_metadata.xlsx` version/date/URL + SHA-256<br>• **Validation Sandwich OCR** ([[Vision AI Validation Sandwich Pipeline (Dec 2026)]]) tested against all 68 entries in `B1–B5`<br>• Interactive **Proof Tree** for all **8** vaccines (brief asks ≥2)<br>• Language-neutral engine outputs → mathematically provable **`DE ≡ FR`** (`+ IT/EN`) parity |
| **Safety & Feasibility (30%)** | • Age limits, intervals, cantonal permissions & doctor-needed cases are **explicit, traceable rules** (not LLM guesses)<br>• Recognizes doctor-needed cases (pregnancy, immunodeficiency, unknown status, catch-up priming, PEP, cantonal bans)<br>• No diagnosis, no brand recommendation, neutral wording<br>• Privacy by design: zero personal data stored, fictional data only<br>• Resilient to fact changes, missing/contradictory info + realistic 2027 pharmacy update/rollout plan | • Zero LLM touches any clinical, cantonal, or OKP decision<br>• All 7 `Art. 4a Abs. 1bis` exceptions ([[Federal 2027 OKP Reform & Art 4a Exceptions]]) + cantonal policy flags modeled as typed booleans/enums<br>• Runtime `assertBrandNeutral()` linter (`0/213` [[CH VACD Brand Dictionary & Neutrality Linter\|CH VACD]] brand leaks)<br>• 100% client-side engine (`0B` stored) + Name/Street mask + `[Shred & Next Patient]` RAM wipe<br>• **1-click `<200ms` Live Stage Audit** + versioned JSON rule packs & 3-phase 2027 Swiss pharmacy rollout |
| **Pharmacist Usability (20%)** | • Clear counter answer in **~30 seconds**, never >1 minute<br>• Asks only follow-up questions that matter, in logical order<br>• Scannable at a glance: due or not, which vaccine, allowed here or doctor needed, why<br>• Part A patient explainer is short, neutral & plain-language<br>• Simple booklet upload/photo + easy check & correction | • Sticky counter cockpit + **Glass-Box Counter Question Bar** (free text → editable Fact Chips in `<0.8s`)<br>• Kleene-K3 short-circuiting surfaces *only* `UNKNOWN` branching facts<br>• 3-Pill Traffic-Light Cards (`Clinical` · `Canton Permission` · `OKP Coverage`)<br>• **Easy-Read 3-Question Patient Card** (`HLS19-21-CH`) with 3-tier cost clarity<br>• **Zoomed Row-Crop HITL Verify Strip** beside editable cells |
| **Creativity (10%)** | • Smart solution to messy handwriting, incomplete booklets, conflicting cantonal rules, multilingual answers<br>• Useful extras: more vaccines, EN/IT, next-dose reminders, patient-friendly format<br>• Convincing 2027 Swiss pharmacy adoption story | • Auto spine-split + **Laplacian blur detector** + selective blind Pass-2 (`claude-sonnet-5-5` / `gemini-4-neon` `ULTRA_HIGH`)<br>• **`<5ms` Live Fact-Flip Delta Diff Banner** built specifically for Slide 14's torture test<br>• **Client-side QR `.ics` Dose-2 Reminder**, **Zero-PII GP Handoff Slip**, **Same-Day Co-Admin Card**, **26-Canton Pill Grid**, `EN/IT` & bonus booklet vaccines |

---

## 3. Why Naive RAG & Single-Call LLMs Fail 70% of the Rubric

> [!danger] The Hackathon Graveyard: 8 Predictable Failure Modes of RAG-First Teams
> Most hackathon teams dump the 5 BAG PDFs into a vector store and call a single VLM on full 2-page spreads. During the **Slide 14 Live Unseen Exam**, naive RAG fails catastrophically on every single one of these Swiss clinical/legal ground truths:

1. **Foreign-Guideline Contamination:** Pre-trained LLMs default to German STIKO / Austrian **3–5 year FSME boosters** — violating Switzerland's explicit **10-year** rule ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]) — or claim Geneva is not an FSME risk area (**ONLY [[Canton TI - Ticino|Ticino]]** is outside the Swiss risk area; [[Canton GE - Genève|Geneva]] has been a risk area since 2024!).
2. **Stale-Chunk Retrieval Across Superseding PDFs:** Naive RAG retrieves `"60–74 Jahre"` from [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)|Impfplan Feb 2026]] instead of the superseding 3-tier adult schema (`18–64` Very High / `65–74` High / `≥75` All) from [[Source D05 - BAG Bulletin 2026 RSV Recommendation|RSV Bulletin 29.09.2026]] ([[Trap 02 - RSV Sept 2026 Three-Tier Update]]).
3. **Clinical ≠ OKP ≠ Pharmacy Conflation:** RAG blurs Layer 1 (clinical recommendation), Layer 2 (OKP reimbursement), and Layer 3 (cantonal + federal pharmacy authority) — missing the **RSV Zero-Autonomous-OKP Paradox** ([[Trap 01 - RSV Zero Autonomous OKP Paradox]]), **Pertussis/Flu cocooning OKP exclusion** ([[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]]), and **16–17yo Pneumococcal OKP gap** ([[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]]).
4. **Silent Boundary & Organ-Cutoff Drift:** LLMs routinely mix `BMI ≥ 35` (COVID-19) vs `BMI ≥ 40` (Influenza), miss the direct **Impfplan Stage 4 `<30` vs KLV Stage 3 `<60`** CKD conflict on Pneumococcal ([[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]), or apply current age instead of **age-at-last-shot** on `dT` ([[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]]).
5. **Cantonal vs. pharmaSuisse Contradictions:** RAG hallucinates a single blended answer for [[Canton NE - Neuchâtel|Neuchâtel]] instead of enforcing the cantonal arrêté (`05.09.2023`) over `pharmaSuisse` ([[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]], [[Epistemic Provenance & Conflict Handling]]).
6. **DE ↔ FR Semantic Drift:** Asking an LLM to answer in German and again in French produces subtly different verdicts, rounded ages, or missing caveats — failing the strict `DE ≡ FR` requirement.
7. **Prior-Driven Handwriting Hallucinations (~21% Error Rate):** Single-pass VLMs on full `1920 × 1404` spreads silently invent plausible dates/brands over smudged ink (like `B4`'s deliberately Gaussian-blurred `?.06.2013 Dukor.. 2x`, [[Booklet B4 - Daniel Furrer (VS, DE)]]) or misread sticker `EXP` dates as vaccination dates ([[Booklet OCR & Visual Traps]]).
8. **Brand-Name Leaks & Deprecated API Crash:** LLMs mention `"Shingrix"`, `"Prevenar 20"`, or `"Abrysvo"` inside patient explanations (violating **HMG Art. 32** neutrality) — and teams copying old snippets calling **`gemini-2.5-flash` hit `404 Not Found`** because Google shut it down on **1 December 2026**!

---

## 4. Architectural Alignment With the 70% Core

```mermaid
flowchart LR
    U["Pharmacist Input<br/>(Free Text or Booklet Photo)"] --> E1["Constrained AI Edge<br/>Slot Extraction (<0.8s)<br/>OR Validation Sandwich OCR (~6.5s)"]
    E1 -->|"Visible Fact Chips /<br/>Zoomed Row-Crop HITL"| K3["100% Deterministic Kleene-K3 Engine (<5ms)<br/>Layer 1 BAG × Layer 2 KLV × Layer 3 26 Cantons"]
    K3 --> R1["40% Accuracy & Sourcing<br/>Yellow PDF Proof · Show Calc (8/8) · DE≡FR"]
    K3 --> R2["30% Safety & Feasibility<br/>0 LLM Rules · 0/213 Brand Leaks · 0B Stored · Live Audit"]
    K3 --> R3["20% Usability + 10% Creativity<br/><30s Flow · Live Fact-Flip Diff · Easy-Read + QR .ics"]
```

> [!tip] Scoring Multiplier Strategy
> Never sacrifice **1% of Accuracy or Safety** for flashy UI extras. Every bonus feature we keep (see [[Six Unfair Edges & Cut List]]) either **directly boosts Accuracy/Safety** (Yellow PDF Proof, Laplacian blur lock, 1-click Live Audit) OR **demonstrates mastery during the Slide 14 Live Unseen Exam** (`<5ms` Fact-Flip Delta Diff, Zoomed Row-Crop HITL, Part A QR `.ics` + GP Slip).

---

## Related Notes

- [[Challenge & Pitch Index]] · [[GSK Challenge Brief & Context]]
- [[Six Non-Negotiable Guardrails & Legal Compliance]] · [[Six Unfair Edges & Cut List]]
- [[Live Unseen Jury Exam Playbook]] · [[Jury Traps Index]]
- [[Deterministic Kleene-K3 Rule Engine Spec]] · [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]
- [[01 - 3-Layer Swiss Decision Architecture.canvas]]
