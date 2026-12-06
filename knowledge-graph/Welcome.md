---
type: home
title: GSK Trusted Vaccine Navigator — Knowledge Graph Command Center
aliases:
  - Home
  - Dashboard
  - GSK Command Center
tags:
  - gsk/index
  - gsk/home
event: START Hack League Zürich 2026
challenge_partner: GSK Switzerland
evaluation_date: 2026-12-05
data_pack_snapshot: 2026-12-02
reform_effective_date: 2027-01-01
---

# GSK Trusted Vaccine Navigator — Command Center

> [!abstract] Mission Snapshot — START Hack League Zürich 2026 (4–6 Dec 2026)
> **Partner:** GSK Switzerland (Mentors: Caroline Köstinger & Tobias Sunderer) · **Reference Eval Date:** `05.12.2026` · **Frozen Data Pack:** `02.12.2026` · **Federal OKP Reform:** `01.01.2027`
>
> Build a **neutral, source-verified, deterministic Swiss pharmacy vaccination navigator** covering **all 8 mandatory vaccines** across **all 26 cantons**, ingesting real handwritten vaccination booklets (`B1–B5` + unseen live `B6`), separating **Layer 1 (BAG/EKIF Clinical Recommendation)**, **Layer 2 (Cantonal Pharmacy Competence)**, and **Layer 3 (KLV Art. 12a / 2027 OKP Reimbursement)** — with **zero hallucination, zero brand bias, and full PDF/page provenance**.

---

> [!success] Live Implementation & Forensic Audit Sync (`05.12.2026`)
> Every rule, cantonal cell (`208/208`), forensic PDF trap (`15/15`), booklet row crop (`68/68` across `B1–B5`), full-line yellow PDF highlight (`34/34` citations across `31` WebP pages, `0` fallbacks), 4-locale (`DE ≡ FR ≡ IT ≡ EN`) deterministic localizer, surgical Cover PII mask, stamp-aware Laplacian blur detector, and multi-model Vision cascade documented in this vault is **implemented and verified in `../app/`** (`0` TypeScript errors, `0 / 235+` CH-VACD brand leaks, `<200ms` Live Audit).

---

## Visual Canvases (Start Here for the Big Picture)

- [[00 - GSK Challenge Master Board.canvas|Master Board Canvas]] — Full challenge overview, 8 vaccines, guardrails, edges, and build roadmap on one spatial board
- [[01 - 3-Layer Swiss Decision Architecture.canvas|3-Layer Swiss Decision Architecture Canvas]] — End-to-end flow from booklet scan → Validation Sandwich → Kleene-K3 engine → Counter UI
- [[02 - Booklets B1-B5 Visual Gallery.canvas|Booklets B1–B5 Visual Gallery Canvas]] — Side-by-side visual spread inspection of all 12 official test pages with planted traps annotated

---

## Vault Map & Architecture

```mermaid
flowchart TD
    W["Welcome (Command Center)"] --> C["Challenge & Pitch Index"]
    W --> V["Vaccines Index (8 Mandatory + Bonus)"]
    W --> K["Cantons Index (All 26 Cantons)"]
    W --> T["Jury Traps Index (15 PDF + Cantonal + OCR)"]
    W --> B["Booklets Index (B1-B5 + Unseen B6)"]
    W --> S["Official Sources Index (Frozen 02.12.2026)"]
    W --> A["Architecture & Build Index"]

    V <--> K
    V <--> T
    K <--> T
    B --> V
    B --> K
    B --> T
    S --> V
    S --> K
    S --> T
    A --> V
    A --> K
    A --> B
```

---

## Maps of Content (7 Vault Pillars)

| Pillar | MOC Index | Interactive Base / Canvas | Scope |
|---|---|---|---|
| **01. Challenge & Strategy** | [[Challenge & Pitch Index]] | [[00 - GSK Challenge Master Board.canvas]] | Brief, rubric, 6 guardrails, 6 unfair edges, live jury playbook, 2027 reform |
| **02. Vaccines** | [[Vaccines Index]] | [[8 Mandatory Vaccines.base]] | All 8 mandatory vaccines (Flu, COVID-19, FSME, HZ, dTpa±IPV, PCV, Men ACWY/B, RSV) + Bonus |
| **03. Cantons (26)** | [[Cantons Index]] | [[26 Cantons Matrix.base]] | All 26 Swiss cantons (208 cells audited, 0 mismatches vs pharmaSuisse, NE conflict flagged) |
| **04. Jury Traps** | [[Jury Traps Index]] | [[Jury Killer Traps.base]] | 15 forensic PDF traps + 10 cantonal flip-one-fact traps + OCR visual traps + provenance |
| **05. Booklets** | [[Booklets Index]] | [[Booklets & Test Cases.base]] | All 5 synthetic booklets (`B1–B5`, 12 JPG spreads, 68 entries) + unseen `B6` hardening |
| **06. Official Sources** | [[Official Sources Index]] | [[Official Sources Catalog.base]] | Frozen `02.12.2026` PDFs (91 pages), `02_Cantonal_table.xlsx`, GSK deck & links |
| **07. Build & Arch** | [[Architecture & Build Index]] | [[01 - 3-Layer Swiss Decision Architecture.canvas]] | Next.js + Kleene-K3 engine + Dec 2026 Vision Validation Sandwich + Counter UI |

---

## Live Interactive Databases (Obsidian Bases)

> [!tip] Filter, sort, and slice live right inside Obsidian
> Open any `.base` file in a split pane or explore the embedded live views below:
> - [[8 Mandatory Vaccines.base]] · [[26 Cantons Matrix.base]] · [[Jury Killer Traps.base]] · [[Booklets & Test Cases.base]] · [[Official Sources Catalog.base]]

### 8 Mandatory Vaccines Snapshot
![[8 Mandatory Vaccines.base#8 Mandatory Vaccines Overview]]

### Official Test Booklets (`B1–B5` + Unseen `B6`)
![[Booklets & Test Cases.base#Booklets B1-B5 + B6 Ground Truth]]

---

## High-Priority Jury Prep Shortcuts

> [!danger] Top 6 Live-Exam Killers (Never Miss These!)
> 1. **RSV Zero-OKP Paradox:** [[Trap 01 - RSV Zero Autonomous OKP Paradox]] — RSV is NOT on KLV Art. 12a for autonomous pharmacy reimbursement in 2027 (`0` autonomous OKP cases) AND [[Trap 02 - RSV Sept 2026 Three-Tier Update]] supersedes Feb 2026 Impfplan!
> 2. **Neuchâtel Triple Conflict:** [[Canton NE - Neuchâtel]] & [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]] — Cantonal arrêté (`05.09.2023`) prevails over `pharmaSuisse` (`11.11.2026`); never silently pick one.
> 3. **Only Ticino (`TI`) Is Non-FSME-Risk:** [[Canton TI - Ticino]] & [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]] — Geneva joined the FSME risk area in 2024; ONLY `TI` is outside (but still recommend if traveling to risk cantons!).
> 4. **Pneumococcal OKP Minefield:** [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]] & [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]] — 16–17yo gap, 18–64 SL = PCV21 only, post-PCV15 = PCV21 only, CKD Stage 4 vs Stage 3 conflict.
> 5. **Cocooning & Wound Tetanus:** [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]] (recommended ≠ reimbursed) & [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]] (autonomous wound-tetanus carve-out + UVG accident insurance priority).
> 6. **6 Non-Negotiable Guardrails:** [[Six Non-Negotiable Guardrails & Legal Compliance]] — Strict GSK neutrality, no silent guessing (Kleene-K3 `UNKNOWN`), always separate the 3 layers, exact frozen citations.

---

## Quick Navigation for Team Roles

- **Pitch & Demo Lead:** [[GSK Challenge Brief & Context]] → [[Judging Rubric & Scoring Strategy]] → [[Six Unfair Edges & Cut List]] → [[Live Unseen Jury Exam Playbook]]
- **Rule Engine Engineer:** [[Deterministic Kleene-K3 Rule Engine Spec]] → [[Federal 2027 OKP Reform & Art 4a Exceptions]] → [[Co-Administration, Pregnancy & Technical Rules]] → [[Epistemic Provenance & Conflict Handling]]
- **Vision AI Engineer:** [[Vision AI Validation Sandwich Pipeline (Dec 2026)]] → [[Booklet OCR & Visual Traps]] → [[CH VACD Brand Dictionary & Neutrality Linter]] → [[Unseen Booklet B6 - Predictions & Hardening]]
- **Frontend / UX Engineer:** [[Counter UI, Fact-Flip Diff & Patient Explainer UX]] → [[System Architecture & Tech Stack]] → [[Step-by-Step Build Roadmap & Verification Checklist]]
