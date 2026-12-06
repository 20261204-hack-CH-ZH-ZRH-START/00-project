---
type: strategy
title: "Six Unfair Edges & Cut List"
aliases:
  - "Six Surgical Edges"
  - "Winning Differentiators"
  - "Ruthless Cut List"
  - "Sechs Wettbewerbsvorteile"
  - "Six avantages décisifs"
status: verified
updated: 2026-12-04
tags:
  - gsk/challenge
  - gsk/architecture
---

# Six Unfair Edges & Cut List

> [!tip] Table Stakes vs. #1 Winner
> Every strong ETH / EPFL / START team with GSK's data pack will build the **table-stakes baseline**: *Next.js + Excel JSON lookup + single-call Vision OCR + plain text citation cards + DE/FR toggle + patient summary*. **That wins Top 5, not #1.**
>
> We win #1 by engineering **6 surgical edges** designed directly for **Slide 13's 70% Accuracy+Safety weighting** and **Slide 14's Live Unseen Jury Exam** — while ruthlessly cutting 11–14 hours of low-ROI hackathon bloat!

---

## 1. Why 90% of Other Teams Will Break on Stage

Our forensic audit of all 91 official PDF pages, all 208 Excel rows, and all 12 booklet photos uncovered **three exact stage-killers** that break standard builds:

1. **15 Hidden Clinical & KLV Reimbursement Traps** inside `D01–D05` (e.g., **zero autonomous OKP RSV shots in 2027** [[Trap 01 - RSV Zero Autonomous OKP Paradox]]; Sept 2026 RSV Bulletin replacing Feb 2026's `"60–74"` with 3 tiers [[Trap 02 - RSV Sept 2026 Three-Tier Update]]; Pneumococcal `16–17y` OKP gap + `01.01.2023–31.12.2025` Zusatzimpfung window + post-PCV15 = PCV21-only + CKD Stage 3 vs 4 conflict [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]], [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]], [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]; Pertussis/Flu cocooning exclusion [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]]; wound-tetanus carve-out [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]).
2. **Hidden Cantonal & Provenance Landmines Across the 208 Excel Cells** (not only [[Canton NE - Neuchâtel|NE]]'s triple conflict, also `GR|HZ` immunocompetent-only, `AG|COVID-19` SmPC age vs 16+ OKP, `AR/SG/ZH` autoimmune exclusions, `ZH` off-label ban, `FR/VD` no-IPV ban, `GL` sole plain-dTpa ban, `JU` Pneu/Men split, `ZG` frozen 2023 list, and **58 `pharmaSuisse-only` / older-text caveats** — see [[Cantonal Flip-One-Fact Traps]] & [[Epistemic Provenance & Conflict Handling]]).
3. **Real Visual Traps Inside `1920 × 1404` Booklet Photos + Dec 2026 Vision API Landmines:**
   - COVID-19 doses misfiled inside the Influenza table ([[Booklet B2 - Pierre-Alain Rochat (NE, FR)|B2]], [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3]]); `Infanrix hexa` silently delivering HBV ([[Booklet B5 - Léa Morand (VD, FR)|B5]]); non-chronological rows (`B3`); synthetic Gaussian blur smudge ([[Booklet B4 - Daniel Furrer (VS, DE)|B4]]); tiny handwritten dots/slashes crushed by unsplit spreads ([[Booklet OCR & Visual Traps]]).
   - **API Landmine:** **`gemini-2.5-flash` was shut down on 1 December 2026 (`404 Not Found`)!**

> [!danger] Critical Dec 2026 API Verification ([[Vision AI Validation Sandwich Pipeline (Dec 2026)]])
> - **DEAD / DO NOT USE:** `gemini-2.5-flash` (**404 shut down Dec 1, 2026**), `gemini-2.5-pro`, `gemini-3-flash`, `claude-sonnet-4-5`, `gpt-5*`, `o3`.
> - **ACTIVE & VERIFIED:** **`gemini-4-hydrogen`** (Pass-1 OCR — MUST set `thinkingConfig: { thinkingLevel: "LOW" }` because default is `"HIGH"`, and `thinkingBudget` throws `400`!), **`gemini-3.8-flash`** (budget Pass-1), **`gemini-3.5-flash-lite`** (`thinkingLevel: "MINIMAL"`, `<0.8s` slot extraction), **`gemini-4-neon`** (`MEDIA_RESOLUTION_ULTRA_HIGH` Pass-2 crop), and **`claude-sonnet-5-5`** (cross-family blind Pass-2 with `output_config: { effort: "low" }` — never disable adaptive thinking or it throws `400`!).

---

## 2. Our Six Surgical #1 Edges (Zero Bloat, ~18.5h Core Build)

| # | Surgical #1 Edge | What Other Teams Build | What We Build Instead | Rubric & Live-Exam Payoff | Est. Effort |
| :-: | :--- | :--- | :--- | :--- | :-: |
| **1** | **Glass-Box Counter Question Bar + `<5ms` Live Fact-Flip Delta Diff** | Slow RAG chatbot (hallucinates!) OR rigid manual forms (clunky on unseen questions) | Pharmacist types ANY free-text DE/FR/EN question → `<0.8s` slot extractor (`gemini-3.5-flash-lite` `MINIMAL` / `gemini-4-hydrogen` `LOW`) outputs **visible, 1-click editable Fact Chips** → **100% deterministic Kleene-K3 engine (`<5ms`)**. Flipping ANY single fact (*age 64→65, ZH→NE, Pregnant, Dose 1→2, DE→FR*) triggers a **Live Delta Diff Banner** flashing *exactly* what flipped and which rule/citation fired! | Dominates Slide 14's exact *"2–3 unseen questions, then change 1 fact or switch to French"* torture test! | **3 h** |
| **2** | **Forensic-Grade 3-Layer Engine (8 Vaccines × 15 PDF Traps × 208 Typed Cantonal Rules)** | Flat `Y/N` Excel lookup + simplified clinical thresholds | Models every hidden condition across all **208 cells** (`pregnancyPolicy`, `immunodeficiencyExcluded`, `autoimmuneExcluded`, `offLabelExcluded`, `allowsPolioCombination`, `minAgeOverride`, `ageRuleMode`) + all **15 PDF traps** + **Two-Canton model** (*Pharmacy Canton* vs *Exposure Canton* for [[Canton TI - Ticino\|TI]] FSME) + **`05.12.2026 ↔ 01.01.2027`** toggle + **4-Tier Epistemic Provenance Badges** (*Cantonal Confirmed*, *Cantonal Prevails over pharmaSuisse*, *Impfplan vs KLV Discrepancy*, *pharmaSuisse-Only / Older Text Caveat*). | Unbeatable on **40% Accuracy & Sourcing** + **30% Safety**. | **3 h** |
| **3** | **Exact Yellow-Highlighted Official PDF Proof (`<50ms`)** | Plain-text quote boxes (judges can't tell if paraphrased!) | Pre-index all 5 frozen PDFs (`D01–D05`) via `PyMuPDF` into local `.webp` page renders + normalized `[0..1]` passage bboxes + `04_Sources_metadata.xlsx` titles/versions/dates/URLs + SHA-256 hashes. Clicking ANY citation opens the **actual official PDF page highlighted in yellow** + approved `L01–L04` links (`Infovac`, `Swissmedicinfo`, `BAG`). | Instant visual proof on projector — eliminates all doubt on sourcing. | **3 h** |
| **4** | **Validation Sandwich Vision Pipeline (`~6–7.5s`) + Zoomed Row-Crop Proof** | Single-pass VLM on full 2-page spread (~21% silent date errors; invents smudged text) | Auto spine-split (`Left 0..980`, `Right 940..1920` → 2× resolution) + Name/Street-only mask (keeps DOB/PLZ/Allergies/Bemerkungen!) → Pass-1 **`gemini-4-hydrogen`** (`LOW`, `MEDIA_RESOLUTION_HIGH`, `box_2d`, `EXP` quarantine, `date_column_note`) → **Deterministic Swiss Guards** (*product-overrides-section-header*, **Laplacian blur variance check**, 213-brand `CH VACD` + kerning fixer, passive-Ig `Tetagam` blocker, FR `DTP` trap, chronological sort) → **Selective Blind Pass-2** (`claude-sonnet-5-5` or `gemini-4-neon` `ULTRA_HIGH` on ONLY flagged/blurry crops) → **Zoomed Row-Crop HITL Verify UI** + Amber abstention lock + Offline Fail-Safe Mode C. | Crushes `B1–B5` AND unseen Booklet `B6` ([[Unseen Booklet B6 - Predictions & Hardening]]) with zero silent hallucinations. | **5 h** |
| **5** | **Provable `DE ≡ FR` Parity + Runtime 213-Brand Linter + `<200ms` Live Stage Audit** | "We told the prompt not to use brand names" + manual spot checks | Engine emits pure language-neutral enums/dates/citation IDs → `<5ms` `DE ↔ FR` (`+ EN/IT`) parity by mathematical construction. Runtime **`assertBrandNeutral()`** verifies `0/213` brand leaks on every rendered string. 1-click **`[Run Live Audit]`** modal executes all **208 cantonal rules + 15 PDF traps + `B1–B5` ground truth + `DE≡FR` parity** live on stage in `<200ms`! Plus `0B` stored & `[Shred & Next Patient]`. | Directly delivers Slide 14's *"accuracy test results if possible"* + **30% Safety**. | **2 h** |
| **6** | **Part A Easy-Read Card + Co-Admin Card + Zero-PII QR `.ics` + GP Slip + 26-Canton Pill Grid** | Generic summary text; misses co-admin details & self-pay expectations | Plain-language 3-question patient card (`HLS19-21-CH`: *Recommended? Allowed today? Cost?*) with **3-Tier Cost Clarity** (`OKP Franchise-Free, 10% Co-pay` vs `Recommended Self-Pay [RSV ≥75]` vs `Self-Pay`), **Same-Day Co-Admin Card** (`≥2.5 cm`, `AS01E` adjuvant note for Arexvy+Shingrix, anticoagulation IM 25G/2-min rule), **client-side QR `.ics` Dose-2 reminder**, **Zero-PII GP Handoff Slip**, and fast **26-Canton Comparison Pill Grid (`Y/F/N/Conflict`)**. | Sweeps **20% Usability** + **10% Creativity** while staying strictly under `<30s`. | **2.5 h** |

---

## 3. Edge Synergy Architecture

```mermaid
flowchart TD
    Q["Edge 1: Glass-Box Question Bar<br/>(DE / FR / EN → Editable Fact Chips)"] --> K3
    V["Edge 4: Validation Sandwich OCR<br/>(Spine-Split · Laplacian Blur · Blind Pass-2 · Row Crops)"] --> K3
    K3["Edge 2: Forensic 3-Layer Kleene-K3 Engine<br/>8 Vaccines × 15 PDF Traps × 208 Typed Cantonal Rules<br/>Two-Canton · 05.12.2026 ↔ 01.01.2027"]
    K3 --> D["Edge 1: <5ms Live Fact-Flip Delta Diff"]
    K3 --> P["Edge 3: Yellow-Highlighted PDF Proof (<50ms)"]
    K3 --> A["Edge 5: DE≡FR Parity · 0/213 Brand Linter · <200ms Live Audit"]
    K3 --> U["Edge 6: Easy-Read Card · Co-Admin · QR .ics · GP Slip · 26-Canton Grid"]
```

---

## 4. Ruthless Cut List (Saves 11–14 Hours — Zero Rubric Loss!)

> [!warning] Scope Discipline Wins Hackathons
> Every hour spent on low-rubric chrome steals an hour from testing all **208 cantonal rules**, all **15 PDF traps**, and **unseen Booklet `B6` hardening**. These 6 items are **explicitly CUT**:

| Cut Item | Hours Saved | Forensic Reason to Cut | Clean Replacement |
| :--- | :---: | :--- | :--- |
| **1. `zxing-wasm` GS1 DataMatrix / `HC1:` QR Scanner** | **2–3 h** | Verified directly in `B1–B5` JPGs (`4859789349226`, etc.) that sticker barcodes are synthetic 1D random digits — zero GS1 DataMatrix payoff! | Text + `box_2d` VLM extraction + deterministic 213-brand `CH VACD` dictionary ([[CH VACD Brand Dictionary & Neutrality Linter]]) |
| **2. Interactive 26-Canton SVG Choropleth Map** | **4–5 h** | High styling effort, zero rubric points on 70% Accuracy/Safety, poor readability for tiny cantons (`BS`, `AI`, `ZG`) on a projector | Crisp 30-min **26-Canton Comparison Pill Grid** (`Y / F / N / Conflict` chips + `2026 ↔ 2027` live re-color + 1-click preview) |
| **3. Live Cantonal Rule-Patch JSON Editor Sandbox** | **1.5–2 h** | Developer gimmick that clinical/business GSK judges do not score and risks breaking demo state live | Read-only **Frozen Rule Pack (`02.12.2026`) + 1-Click `<200ms` Live Audit Runner** |
| **4. Full HL7 FHIR R4 `CH VACD` Bundle Serializer** | **2 h** | Zero hackathon rubric weight; slows delivery without improving counter accuracy | Lightweight 25-line JSON summary export + 1 adoption bullet on Phase 2 `Documedis® / CDS Hooks / CH VACD` |
| **5. `PerformanceResourceTiming` Telemetry Dashboard** | **1 h** | Unnecessary network-observer UI bloat | Honest sticky Privacy Pill (`0B Stored · Offline-Ready Engine · 0 Brand Leaks`) + `[Shred & Next Patient]` RAM wipe |
| **6. Autonomous Gemini `codeExecution` Agentic Vision** | **1.5 h** | Unpredictable multi-turn latency (`12–25s+`) and conflicts with strict single-shot JSON schemas | Deterministic 2-pass `box_2d` → local crop → selective blind Pass-2 loop (`~6–7.5s` total!) |

**Total Time Saved:** **11–14 hours** reinvested directly into **100% golden-test coverage**, **unseen `B6` edge hardening**, and **live jury exam rehearsal** ([[Live Unseen Jury Exam Playbook]]).

---

## Related Notes

- [[Challenge & Pitch Index]] · [[Judging Rubric & Scoring Strategy]] · [[Live Unseen Jury Exam Playbook]]
- [[System Architecture & Tech Stack]] · [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Vision AI Validation Sandwich Pipeline (Dec 2026)]] · [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[CH VACD Brand Dictionary & Neutrality Linter]] · [[Step-by-Step Build Roadmap & Verification Checklist]]
- [[Jury Traps Index]] · [[Booklet OCR & Visual Traps]]
