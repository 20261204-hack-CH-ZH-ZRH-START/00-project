---
type: compliance
title: "Six Non-Negotiable Guardrails & Legal Compliance"
aliases:
  - "Six Non-Negotiables"
  - "Regulatory Compliance"
  - "Swiss Legal Guardrails"
  - "Sechs Leitplanken"
  - "Six garde-fous non négociables"
status: verified
updated: 2026-12-04
tags:
  - gsk/challenge
  - gsk/compliance
---

# Six Non-Negotiable Guardrails & Legal Compliance

> [!danger] Zero-Tolerance Rule ([[Source P00 - GSK README & Pitch Presentation|Slide 11]])
> Violating **any** of GSK's six non-negotiable guardrails — even once during the live demo (e.g., recommending a brand name, inventing an illegible date, diagnosing a patient, or storing real personal data) — is a disqualifying compliance failure in a Swiss pharma-sponsored healthcare challenge.

---

## 1. GSK's Six Non-Negotiable Guardrails (Verbatim Matrix)

| # | Guardrail (Slide 11) | Exact Challenge Mandate | Concrete Engineering Enforcement in Our App |
| :-: | :--- | :--- | :--- |
| **1** | **Cited answers** | *Every statement cites the exact passage, with link, version and date.* | Every rule node carries immutable `citationIds` mapped to `04_Sources_metadata.xlsx` (`D01–D05`, `T01`, `L01–L04`). Clicking any citation opens the **exact frozen official PDF page highlighted in yellow (`<50ms`)** with document title, version, date, original URL, and SHA-256 fingerprint. |
| **2** | **Honest limits** | *Says "I don't know, check X"; asks only for facts that change the answer. A wrong answer is worse than no answer.* | **Kleene 3-valued logic (`TRUE \| FALSE \| UNKNOWN \| CONFLICT`)** ([[Deterministic Kleene-K3 Rule Engine Spec]]): short-circuited facts are never asked; missing facts emit `INFORMATION_MISSING` + exact approved link (`L01–L04`); source conflicts emit `CONFLICT_DETECTED` showing both verbatim texts side-by-side ([[Epistemic Provenance & Conflict Handling]]); smudged booklet rows lock in Amber via **Laplacian blur detection + Pass-2 disagreement** ([[Booklet OCR & Visual Traps]]). |
| **3** | **Neutral** | *Never prefers one product or brand over another. No promotion; independent of GSK branding.* | All UI outputs, verdicts, calculations, and Part A patient text use **generic antigen/vaccine classes only** (e.g., *adjuvanted recombinant herpes zoster vaccine*, *high-dose seasonal influenza vaccine*). Brand names (`Shingrix`, `Arexvy`, `Boostrix`, `Prevenar 20`, `Abrysvo`, etc.) are mapped **internally only** from booklet scans via our [[CH VACD Brand Dictionary & Neutrality Linter\|213-Brand CH VACD Dictionary]], and every rendered output string passes runtime **`assertBrandNeutral()`** (`0/213` leaks). |
| **4** | **General information** | *No diagnoses; refers to a doctor when sources say so. The tool informs, the pharmacist decides.* | Zero diagnostic claims, zero symptom-checking, zero clinical risk scoring. Whenever any of the 7 `Art. 4a Abs. 1bis` exceptions ([[Federal 2027 OKP Reform & Art 4a Exceptions]]) or cantonal exclusions fire, the verdict states strictly **"Doctor needed — [exact legal/official trigger]"** and leaves final clinical judgment explicitly to the licensed pharmacist/physician. |
| **5** | **Multilingual** | *German and French with identical results; English and Italian a bonus.* | The Kleene-K3 rule engine emits **zero natural language** — only language-neutral enums, ISO dates, and `citationIds`. Switching `DE ↔ FR ↔ IT ↔ EN` swaps only deterministic i18n templates + official verbatim passages in `<5ms`, making cross-language divergence **mathematically impossible** (verified in automated Vitest + `<200ms` Live Stage Audit). |
| **6** | **Private by design** | *Fictional data only; nothing is stored, nothing leaves the device.* | Entire rule engine runs **100% client-side in ephemeral browser RAM** (`0B` in `localStorage`/`IndexedDB`/DB; no user accounts; no analytics). Optional client-side **Name/Street mask** strips direct identity before ephemeral stateless VLM booklet extraction (bytes discarded immediately in RAM; DOB/PLZ/Allergies kept locally for clinical math). One-click **`[Shred & Next Patient]`** clears all RAM state; Dose-2 reminders use **client-side QR `.ics`** with zero PII! |

---

## 2. The Real Swiss Legal Rationale Behind Every Guardrail

Understanding *why* GSK's Swiss legal and medical-affairs teams drafted each guardrail turns our safety slide and Judge Q&A into an executive-level compliance pitch:

### 2.1 Neutrality & Anti-Promotion Law (`HMG Art. 32`, `HMG Art. 55`, `VITH Art. 3`, `Pharma-Kodex`)
- **HMG Art. 32 Abs. 2 Bst. a (*Heilmittelgesetz* — *Publikumsverbot*):** Strictly prohibits public advertising of prescription-only medicinal products — which includes **all vaccines** in Switzerland. If Part A (Patient Explainer) mentions *Shingrix®*, *Arexvy®*, *Boostrix®*, or *GSK*, it breaches Swiss federal therapeutic-products advertising law.
- **HMG Art. 55 & VITH Art. 3 (*Verordnung über die Integrität und Transparenz im Heilmittelbereich*):** Prohibits pharma companies from offering undue promotional advantages or steering tools that bias pharmacists toward specific prescription brands.
- **Swiss Pharma-Kodex (scienceindustries, updated Feb 2026):** Enforces strict non-promotional, scientifically balanced, source-attributed educational material across all HCP and patient interactions.
- **Special Case — Single-Product Swissmedic Indications:** Even where only one vaccine is currently authorized for a specific indication (e.g., maternal RSV `32+0–36+0 SSW`, [[RSV (Respiratory Syncytial Virus)]] or adjuvanted recombinant subunit RZV, [[Herpes Zoster (Shingles)]]), our UI states the **generic mechanism/class per official BAG/KLV wording** (*"bivalent RSVpreF vaccine authorized in pregnancy"*, *"adjuvanted recombinant subunit herpes zoster vaccine"*) and links to [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)|L02 Swissmedicinfo]] for brand-level SmPC lookup!

### 2.2 Medical Device / SaMD Boundary (`Swissmedic MepV / EU MDR Rule 11`)
- **Regulatory Reality (`BW630_30_007` v3.0, April 2026 & `MDCG 2019-11 Rev. 1`, June 2025):** Unlike the US FDA's 21st Century Cures Act CDS exemption, **Switzerland has NO general non-device CDS carve-out**. Under **MepV (*Medizinprodukteverordnung*) / EU MDR Annex VIII Rule 11**, software intended to provide information used to take diagnostic or therapeutic decisions is classified as **Class IIa+ Software as a Medical Device (SaMD)**.
- **Our Dual Positioning:**
  1. **Prototype & Informational Boundary:** Strictly framed as a **deterministic regulatory & official-plan reference navigator** (*"the tool surfaces verbatim official BAG, KLV, and cantonal rules with exact dates and passages; the licensed pharmacist performs clinical assessment and makes the decision"* — zero diagnosis, zero clinical triage scoring).
  2. **2027 Production Certifiability Advantage:** Because our decision engine is **100% deterministic, explicitly typed, version-locked, and covered by an automated golden test suite** (zero black-box LLM inference in the clinical/legal path), any partner adopting it for real Swiss pharmacies has a clean, auditable path to **ISO 13485 / IEC 62304 Class IIa** conformity if expanded into full CDS!

### 2.3 Swiss Data Protection & Criminal Secrecy (`nDSG` & `StGB Art. 321`)
- **nDSG Art. 5 Bst. c, Art. 7 & Art. 22 (*Datenschutzgesetz*):** Vaccination histories and health conditions are **sensitive personal data (*besonders schützenswerte Personendaten*)**. Art. 7 mandates **Privacy by Design and Privacy by Default**; storing patient records triggers strict Data Protection Impact Assessment (DPIA) duties (Art. 22).
- **StGB Art. 321 (*Strafgesetzbuch — Berufsgeheimnis*):** Swiss pharmacists are bound by **criminal professional secrecy**. Unauthorized transmission or persistent cloud storage of identifiable patient records carries personal criminal liability.
- **The `meineimpfungen.ch` Trust Trauma:** Switzerland's former national electronic vaccination platform collapsed in 2021 after severe security vulnerabilities (with data permanently wiped in June 2024). Swiss pharmacists and patients distrust centralized cloud vaccine databases. **Zero-storage ephemeral architecture** directly solves this adoption barrier!

### 2.4 Explicit-Rules Mandate (Anti-Black-Box Requirement)
- **Hack League Brief & Slide 12:** *"Age limits, intervals, cantonal permissions and insurance rules must be coded as clear rules, not left to a language model to guess. Plain RAG on PDFs is not enough."*
- **Architectural Separation:** AI is strictly quarantined to **perceptual/input translation edges** (optical transcription of paper booklets + optional `<0.8s` free-text slot parsing into *visible, pharmacist-editable* Fact Chips). **Zero probabilistic inference ever executes inside clinical, KLV, or cantonal decision logic.**

### 2.5 Hackathon Data Pack Governance ([[00_README.pdf#page=2|00_README.pdf p. 2]])
- **Fictional Data Only:** Strictly use GSK's synthetic booklets `B1–B5` (`FICTIONAL` red footer on every spread) and fictional test personas; never scan or upload real patient cards.
- **Pack Confidentiality:** Keep `/data/` out of public repositories (`.gitignore`d) and never redistribute frozen pack files outside the team.
- **Official Source Supremacy:** Where any model output, summary table, or `pharmaSuisse` chart conflicts with the official BAG/KLV/cantonal text, the **official legal document prevails** ([[Epistemic Provenance & Conflict Handling]]).

---

## 3. Automated Compliance Verification Matrix

| Compliance Gate | Runtime Guard | Automated Test (`Vitest` & `<200ms` Live Stage Audit) |
| :--- | :--- | :--- |
| **Zero Brand Leaks** | `assertBrandNeutral(renderedText)` scans all UI + Part A strings | Asserts `0 / 213` CH VACD brand & manufacturer (`GSK`, `Pfizer`, `Moderna`, `Sanofi`, `MSD`, `Bavarian Nordic`, `Vifor`) hits across all verdicts & languages |
| **100% Citation Coverage** | Schema requires non-empty `citationIds[]` on every verdict | Asserts every single output across all `208` cantonal rules × `8` vaccines resolves to a verified `D01–D05`/`T01` passage + version + date |
| **Provable `DE ≡ FR` Parity** | Pure enum/date engine + deterministic i18n lookup | Runs identical test matrix in `DE` and `FR`; asserts `0` structural verdict, date, status, or citation mismatches |
| **Zero Persistent PII** | Client-side RAM state + `[Shred & Next Patient]` wipe | UI privacy badge confirms `0 B` in `localStorage`/`sessionStorage`/`IndexedDB`; stateless OCR route logs zero payloads |
| **Anti-Hallucination Lock** | Kleene-K3 `UNKNOWN`/`CONFLICT` + Laplacian blur check + Pass-2 blind re-read | Asserts `B4` blurred `Dukor.. 2x` locks in Amber; asserts `NE` triple conflict & Pneumo CKD Stage 3 vs 4 emit explicit dual-source provenance |

---

## Related Notes

- [[Challenge & Pitch Index]] · [[GSK Challenge Brief & Context]] · [[Judging Rubric & Scoring Strategy]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Epistemic Provenance & Conflict Handling]]
- [[CH VACD Brand Dictionary & Neutrality Linter]] · [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Live Unseen Jury Exam Playbook]] · [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)]]
