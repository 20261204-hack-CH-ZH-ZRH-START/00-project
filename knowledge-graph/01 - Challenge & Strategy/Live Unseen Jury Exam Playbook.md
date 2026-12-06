---
type: pitch
title: "Live Unseen Jury Exam Playbook"
aliases:
  - "Final Presentation Playbook"
  - "Slide 14 Live Exam"
  - "Demo Choreography"
  - "Judge Q&A Battlecard"
  - "Jury-Prüfung Leitfaden"
  - "Guide d'examen en direct du jury"
status: verified
updated: 2026-12-04
tags:
  - gsk/challenge
  - gsk/pitch
---

# Live Unseen Jury Exam Playbook

> [!quote] GSK Culture & Presentation Bar ([[Source P00 - GSK README & Pitch Presentation|Slide 14]])
> *"GSK's culture sets the bar: **ambitious for patients, accountable for impact, and doing the right thing with integrity and care**. Bring that same spirit to your demo."*
>
> **Golden Stage Rule:** Keep slides to **max 2–3 ultra-clean visuals** (Hook + Architecture/2027 Rollout) and spend **≥75% of stage time inside the live product**.

---

## 1. Exact Slide 14 Final Presentation Format

Every team faces the exact **3-part evaluation protocol** defined on Slide 14 of `05_GSK_PRESENTATION.pptx`:

| Stage Segment | Verbatim Expectation ([[Source P00 - GSK README & Pitch Presentation\|Slide 14]]) | How We Dominate It |
| :---: | :--- | :--- |
| **1. Live Demo** | *"The full flow: booklet scan, vaccination status, counter questions and patient explanation, with sources shown."* | 3.5-minute stopwatch-rehearsed flow showing **Part B → Core Counter → Yellow PDF Proof → Live Fact-Flip → Part A + QR `.ics` → `<200ms` Live Audit**. |
| **2. Live Unseen Test** | *"The jury uses the **same unseen cases for every team**: **2–3 pharmacist questions** and **one booklet**, then **changes one fact** or **switches to French**."* | **Glass-Box Question Bar** (`<0.8s` editable Fact Chips) + **`<5ms` Live Fact-Flip Delta Diff Banner** + **Validation Sandwich OCR** hardened for [[Unseen Booklet B6 - Predictions & Hardening\|Unseen B6]] + instant **`DE ↔ FR`** parity. |
| **3. Pitch** | *"Benefits for pharmacists and patients, how a partner could adopt and run it, technical design and safety approach (**accuracy test results if possible**)."* | 1-click **`[Run Live Audit]`** (`208/208` cantonal rules + `15/15` PDF traps + `B1–B5` ground truth + `0` DE/FR diffs + `0/213` brand leaks in `<200ms`) + 3-Phase 2027 Pharmacy Rollout (`HIN Sidebar → Documedis/ProPharmaX/triaPHARM/Tactil → GitOps Rule Packs`). |

---

## 2. High-Signal Mentor Interrogation Questions (Caroline Köstinger & Tobias Sunderer)

Use mentoring check-ins strategically to confirm jury expectations AND quietly signal our forensic depth without giving away our entire demo early:

| # | Target Mentor | Strategic Question to Ask | Why It Gives Us an Unfair Read |
| :-: | :--- | :--- | :--- |
| **1** | **Caroline / Tobias** | *"In `02_Cantonal_table.xlsx`, Neuchâtel's cantonal arrêté (`05.09.2023`) restricts Shingles to >65 and excludes Pneumo/Meningo, contradicting pharmaSuisse (`11.11.2026`), and we also caught a Pneumococcal CKD Stage 3 (`KLV-Ref27 p. 11`) vs Stage 4 (`Impfplan p. 27`) discrepancy. Should our UI strictly follow the governing legal source AND show the conflicting text side-by-side?"* | Confirms how judges grade explicit conflict handling ([[Epistemic Provenance & Conflict Handling]]) and proves we forensically audited every single page & cell. |
| **2** | **Caroline / Tobias** | *"The README sets `05.12.2026` as today while federal autonomous OKP billing begins `01.01.2027`. Should our counter default to `05.12.2026` clinical math with a clear `01.01.2027 OKP Preview` toggle so pharmacists see both today's rule and January's reimbursement impact?"* | Validates our dual-date design ([[Six Unfair Edges & Cut List]]) so we never lose points on date interpretation during the unseen test. |
| **3** | **Caroline** | *"Because non-pregnant adult RSV (`≥75` and `18–74` risk) is recommended in the Sept 2026 Bulletin (`D05`) but explicitly 0% OKP-covered in `KLV-Ref27 p. 21`, how should Part A communicate 'recommended self-pay' to patients neutrally without discouraging informed uptake?"* | Nails the exact clinical/patient-communication nuance of [[Trap 01 - RSV Zero Autonomous OKP Paradox]] and our 3-Tier Cost Clarity card. |
| **4** | **Tobias** | *"When you imagine a partner running this across ~1,300 Swiss Impfapotheken in 2027 — alongside `Documedis®`, `ProPharmaX`, `triaPHARM`, or `Tactil` — what is the #1 operational or governance hurdle (e.g., cantonal ordinance updates, pharmaSuisse/HIN onboarding, or Swissmedic MepV boundary) you'd want our pitch to address?"* | Lets us tailor the 30-second Adoption Pitch directly to what Tobias Sunderer cares about most as Business Unit Director Vaccines. |
| **5** | **Caroline / Tobias** | *"On Part B, if a handwritten row is deliberately smudged or ambiguous (like a partial date or unstamped self-report `lt. Pat.`), do you prefer hard abstention locking that vaccine until the pharmacist edits/confirms it, rather than guessing?"* | Reinforces our **Validation Sandwich + Laplacian blur Amber Lock** ([[Booklet OCR & Visual Traps]]) ahead of the unseen booklet test. |

---

## 3. Timed 3.5-Minute Live Demo Choreography

```mermaid
flowchart LR
    T1["0:00–0:25<br/>2027 Hook<br/>(1 Slide)"] --> T2["0:25–1:25<br/>Part B Scan +<br/><30s Counter +<br/>Yellow PDF +<br/>DE→FR"]
    T2 --> T3["1:25–2:10<br/>Fact-Flip Diff +<br/>ZH→NE Conflict +<br/>Art 4a Doctor +<br/>I Don't Know"]
    T3 --> T4["2:10–2:45<br/>Part A Card +<br/>Co-Admin +<br/>QR .ics + GP Slip"]
    T4 --> T5["2:45–3:20<br/><200ms Live Audit +<br/>2027 Adoption<br/>(1 Slide)"]
    T5 --> T6["3:20–3:30<br/>Punchy Close"]
```

### Minute-by-Minute Script
1. **`0:00–0:25` — The 1 January 2027 Hook (Slide 1 only):**
   - *"In four weeks — on January 1, 2027 — `Art. 4a KLV` lets qualified Swiss pharmacists vaccinate adults 16+ and bill OKP directly without a prescription, franchise-free. Yet in winter 2023/24 only **37%** of adults 65+ got a flu shot (vs **70%** in Australia). Why won't 2027 close that gap automatically? Because at the counter, a pharmacist has **30 seconds** to reconcile the BAG Vaccination Plan, federal KLV exceptions, 26 cantonal ordinances, and a handwritten paper booklet."*
2. **`0:25–1:25` — Live Counter + Booklet Scan (Visible `<30s` Stopwatch!):**
   - Switch to the live app (**Canton [[Canton NE - Neuchâtel|NE]]** or **[[Canton BE - Bern|BE]]**, reference date **`05.12.2026`** + `01.01.2027 OKP` toggle active). Upload **[[Booklet B2 - Pierre-Alain Rochat (NE, FR)|B2]]** or **[[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3]]** (or **[[Booklet B4 - Daniel Furrer (VS, DE)|B4]]** to showcase the blur lock!).
   - In `~6.5s`, show the **Zoomed Row-Crop HITL Verification Strip**: highlight 2 forensic catches — e.g., catching `Spikevax LP.8.1` / `Comirnaty` **misfiled inside the Influenza table**, ignoring sticker `EXP` dates, or locking `B4`'s blurred `?.06.2013 Dukor.. 2x` in **Amber (*never guessing!*)**.
   - Click **Confirm** → answer only the 2 adaptive Kleene-K3 triage pills → full **3-Axis Traffic-Light Dashboard** appears in **under 30 seconds**.
   - Click **`Show Calculation`** on **FSME** (proving Switzerland's **10-year** rule!) and **dTpa / Herpes Zoster** → click a source chip to pop open the **exact official BAG / KLV PDF page highlighted in yellow (`<50ms`)**.
   - Click **`DE → FR`** live → identical verdicts, dates, calculations, and French labels in `<5ms`!
3. **`1:25–2:10` — Glass-Box Counter Bar, `<5ms` Fact-Flip Delta Diff, Conflicts & Honest Limits:**
   - Paste Slide 10's exact question into the **Glass-Box Question Bar**: *"Patient, 55 years old, wants flu and shingles vaccines today. Allowed together? Covered? Can I give it in my canton?"* → visible **Fact Chips** populate in `<0.8s` → shows **Co-Admin = YES (`≥2.5 cm`)**, **Flu + Shingles = Self-Pay (healthy 55)**.
   - **Flip 1 Fact (`Age 55 → 65`):** **Live Delta Diff Banner** flashes in `<5ms` (`Flu & Shingles: Self-Pay → OKP Franchise-Exempt [10% Co-pay]`).
   - **Flip 1 Fact (`Canton ZH → NE` + `Pneumococcal`):** **Live Delta Diff Banner** flashes **Cantonal vs. pharmaSuisse Conflict** side-by-side (`NE arrêté 05.09.2023 prevails → Doctor Needed`).
   - **Flip 1 Fact (`Immunocompromised` or `Pregnant`):** Triggers **`Art. 4a Abs. 1bis KLV` → Doctor Needed** (zero diagnosis, zero brand names).
4. **`2:10–2:45` — Part A Patient View, Co-Admin & Zero-PII Takeaway:**
   - Open **Part A Easy-Read Patient Card** (`DE / FR / IT / EN`) showing 3-Tier Cost Clarity (including `Recommended Self-Pay` on RSV `≥75`!) + [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)|L01 Infovac]] link.
   - Show the **Same-Day Co-Admin Card** (`≥2.5 cm` spacing, `AS01E` adjuvant counseling note for Arexvy+Shingrix, anticoagulation IM `25G / ≥2 min` rule).
   - Flash the **client-side QR Code → `.ics` Dose-2 Reminder** (e.g., `B2` Shingles Dose 2 on `15.12.2026` — zero PII stored!) and the **Zero-PII GP Handoff Slip**.
5. **`2:45–3:20` — `<200ms` Live Stage Audit & 2027 Swiss Rollout (Slide 2):**
   - Click **`[Run Live Audit]`** live on stage → in `<200ms`, display **`208/208 Cantonal Rules · 15/15 PDF Traps · 5/5 Booklets · 0 DE/FR Parity Diffs · 0/213 Brand Leaks · 0 B Stored`**.
   - Flash **3-Phase 2027 Rollout:** Phase 1 Day-1 zero-IT HIN browser sidebar beside **triaPHARM / Tactil / ProPharmaX** → Phase 2 **Documedis® / CDS Hooks + CH VACD** export → Phase 3 annual BAG + cantonal GitOps JSON rule-pack updates with pharmacist sign-off.
6. **`3:20–3:30` — Punchy Close:**
   - *"Under 30 seconds. Zero brand bias. Zero stored PII. Zero LLM guessing. Verified across all 208 cantonal rules and ready for your unseen cases right now."*

---

## 4. Live Unseen Exam Execution Protocol (The Torture Test)

> [!tip] Stage Discipline During the Jury's Unseen Test
> 1. **For the 2–3 unseen pharmacist questions:** Type or paste verbatim into the **Glass-Box Question Bar** → **pause 2 seconds to verbally inspect the extracted Fact Chips** (correct any nuanced condition with 1 click if needed) → point straight at the 3-Pill Verdict, click **Show Calculation**, and click one **Yellow PDF Citation**!
> 2. **For the unseen booklet (`B6`):** Hit **`[Shred & Next Patient]`** first (proves zero carryover!) → upload `B6` → immediately scan `Bemerkungen/Remarques/Osservazioni`, DOB, PLZ, and any **Amber-locked rows** in the Zoomed Row-Crop strip → confirm with the judge watching → point to the updated per-vaccine statuses (`Up to date`, `Booster due`, `Catch-up needed`, `Information missing`).
> 3. **For the 1-Fact Flip:** Click the single Fact Chip the judge changes → **read the Live Delta Diff Banner aloud**, citing the exact rule/article that flipped!
> 4. **For the French Switch (`FR`):** Click **`FR`** in the top bar → point out `<5ms` switch with identical verdict, dates, calculation steps, and French terminology!
> 5. **Fail-Safe Check:** Keep **Mode C Offline Deterministic Parser** active as automatic fallback if venue Wi-Fi stalls — counter questions work 100% offline in Airplane Mode!

---

## 5. 20-Second Judge Q&A Battlecard

> [!example]- Q1: How do you guarantee the LLM never hallucinates a clinical or legal rule?
> *"Because no LLM ever executes a clinical, KLV, or cantonal rule. AI is strictly confined to two transparent edges: reading raw text + row bounding boxes from paper booklets (with Laplacian blur detection and selective blind Pass-2 verification) and extracting visible, pharmacist-editable Fact Chips from free-text questions. Every single clinical, OKP, and cantonal verdict runs inside a pure TypeScript Kleene-K3 deterministic engine backed by frozen JSON rule packs compiled directly from GSK's official documents."*

> [!example]- Q2: How do you handle Swissmedic MepV / MDR Rule 11 and HMG neutrality?
> *"We enforce **HMG Art. 32/55** and the **Pharma-Kodex** at runtime: every verdict and Part A patient card uses generic antigen classes only and passes our 213-brand `assertBrandNeutral()` linter (`0/213` leaks). Under **Swissmedic MepV / EU MDR Rule 11 (`BW630_30_007` v3.0, Apr 2026)**, we stay strictly informational — surfacing verbatim official rules with exact PDF proof while the licensed pharmacist decides, with zero diagnosis. And because the engine is 100% deterministic and golden-tested, any partner scaling into Class IIa ISO 13485 / IEC 62304 certification gets an auditable codebase rather than an uncertifiable black-box LLM."*

> [!example]- Q3: How does this integrate with Documedis®, triaPHARM, Tactil, or ProPharmaX in real Swiss pharmacies?
> *"A 2025 usability study of Documedis® Vaccination highlighted pre-consultation counter friction and manual re-typing of paper booklets across disconnected systems. We don't replace ProPharmaX or triaPHARM: Phase 1 launches Day 1 on January 1, 2027 as a zero-IT HIN-authenticated browser sidebar, and Phase 2 integrates via **CDS Hooks** and **CH VACD** structured immunization export into **Documedis®, Tactil/Abilis, and ProPharmaX** — ready for EPD and the future E-GD."*

> [!example]- Q4: How do you keep 26 cantons and annual BAG updates current without breaking accuracy?
> *"Our rules are completely decoupled into three version-stamped JSON data packs — **BAG Clinical (`D01`/`D05`)**, **KLV Reimbursement (`D02`/`D03`)**, and **26 Cantons (`T01`/`D04`)** — with `effectiveFrom` dates and SHA-256 document fingerprints. When BAG publishes the annual Impfplan or a canton amends its ordinance (like Lucerne repealing its follow-up limit in May 2025 or Solothurn's March 2027 pilot), updating a single JSON pack automatically runs our full Vitest golden regression suite (`208` cantonal rules + `DE≡FR` parity) before pharmacist sign-off — zero engine code changes."*

> [!example]- Q5: What about patient privacy after `meineimpfungen.ch`?
> *"Strict **nDSG Art. 7 Privacy by Design** and **StGB Art. 321** criminal secrecy compliance: our entire decision engine runs in ephemeral browser memory with **zero database, zero patient accounts, and `0 B` persisted**. Booklet Name/Street fields can be masked client-side before stateless ephemeral OCR (bytes discarded immediately in RAM), `[Shred & Next Patient]` wipes RAM between customers, and Dose-2 reminders use a local client-side QR `.ics` calendar file with zero PII."*

> [!example]- Q6: What happens when two official sources disagree (e.g., Neuchâtel or Pneumococcal CKD Stage 3 vs 4)?
> *"We never silently pick a side or blend text. Our engine attaches a **4-tier Epistemic Provenance Badge** to every verdict: when Neuchâtel's cantonal arrêté (`05.09.2023`) contradicts pharmaSuisse (`11.11.2026`), we enforce the governing cantonal law AND show both official passages side-by-side. When `Impfplan 2026 p. 27` specifies CKD Stage 4 (`<30`) while `KLV-Ref27 p. 11` reimburses Stage 3 (`<60`), we flag **`Impfplan vs. KLV Discrepancy`**, show both yellow-highlighted PDF pages, and direct the pharmacist to confirm with the prescribing physician."*

---

## Related Notes

- [[Challenge & Pitch Index]] · [[GSK Challenge Brief & Context]]
- [[Judging Rubric & Scoring Strategy]] · [[Six Unfair Edges & Cut List]]
- [[Six Non-Negotiable Guardrails & Legal Compliance]] · [[Unseen Booklet B6 - Predictions & Hardening]]
- [[Cantonal Flip-One-Fact Traps]] · [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[Step-by-Step Build Roadmap & Verification Checklist]]
