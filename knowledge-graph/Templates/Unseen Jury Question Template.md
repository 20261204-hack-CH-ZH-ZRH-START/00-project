---
type: test-log
subtype: unseen-question
title: "{{title}}"
created_date: "{{date}}"
created_time: "{{time}}"
eval_date: "2026-12-05"
input_language: "de"
pharmacy_canton: ""
exposure_canton: ""
status: "In Progress"
de_fr_parity: false
brand_neutral_passed: false
response_time_seconds: 0
aliases:
  - "{{title}}"
  - "Jury Question {{date}}"
tags:
  - gsk/testing
  - testing/unseen-question
  - testing/fact-flip
---

# {{title}}

> [!info] Session Metadata
> - **Logged:** `{{date}}` at `{{time}}`
> - **Reference Date Tested:** `05.12.2026` *(also toggle `01.01.2027` below!)*
> - **Target Counter Time:** `<30s` (Hard ceiling `<60s`) — **Measured:** `___ s`

---

## 1. Raw Counter Question (Verbatim)

> [!quote] Pharmacist Prompt (`DE` / `FR` / `EN`)
> *"Paste exact live or practice jury question here..."*

---

## 2. Glass-Box Extracted Fact Chips (`/api/extract-slots`)

| Fact Field | Extracted Value | Correct? | Notes / Manual Chip Edit |
| :--- | :--- | :---: | :--- |
| **Age / DOB** | | `[ ]` | |
| **Pharmacy Canton** (`pharmacyCanton`) | | `[ ]` | |
| **Exposure Canton** (`exposureCanton`) | | `[ ]` | *Check [[Canton TI - Ticino\|TI]] FSME rule!* |
| **Target Vaccine(s)** | | `[ ]` | |
| **Pregnancy / SSW / EDD** | | `[ ]` | *Check Trimester & [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]]* |
| **Immunodeficiency / Autoimmune** | | `[ ]` | *Check `AR, SG, TI, ZH` & `GR\|HZ` + `Art. 4a Abs. 1bis`* |
| **Chronic Organ Cutoffs** | | `[ ]` | *Check [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]* |
| **Vaccination Record Available?** | | `[ ]` | *Check [[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]]* |
| **Prior Doses / Dose Number (1st vs Follow-Up)** | | `[ ]` | *Check `GR` & `VD` follow-up-only rules* |
| **Special Context** *(Wound / Cocooning / Travel / Occupational / Anticoagulation)* | | `[ ]` | |

- **Minimal Follow-Up Questions Asked by Kleene-K3 (`missingFacts`):**
  - 

---

## 3. Baseline 3-Layer Verdict (`05.12.2026` & `01.01.2027`)

| Layer | Verdict Output | Exact Triggering Rule ID | Exact Source & Page (Yellow PDF Verified?) |
| :--- | :--- | :--- | :--- |
| **Layer 1 — Clinical (BAG 2026 / RSV Sept 2026)** | | | `[ ]` |
| **Layer 2 — Cantonal Authority (`[Canton]`)** | | | `[ ]` |
| **Layer 3 — Federal OKP (`05.12.2026` vs `01.01.2027`)** | | | `[ ]` |
| **Epistemic Provenance / Conflict Badge** | | | *e.g. `NE` conflict, `pharmaSuisse-only`, CKD Stage 3 vs 4* |
| **Co-Admin / Technique Guidance** | | | *e.g. `≥2.5 cm`, `AS01E`, Anticoagulation IM* |

- **Show Calculation Arithmetic Verified?** `[ ]` Yes — formula: ``

---

## 4. Live Fact-Flip Torture Test (`<5ms` Delta Diff)

| Flip # | Fact Changed (`Before → After`) | Delta Banner Triggered? | Expected Verdict Change | Actual App Output | Pass? |
| :---: | :--- | :---: | :--- | :--- | :---: |
| **1** | *(e.g. Age `66 → 64` in `NE`)* | `[ ]` | | | `[ ]` |
| **2** | *(e.g. Canton `ZH → TG` for RSV)* | `[ ]` | | | `[ ]` |
| **3** | *(e.g. `Non-pregnant → Pregnant`)* | `[ ]` | | | `[ ]` |
| **4** | *(e.g. `05.12.2026 → 01.01.2027`)* | `[ ]` | | | `[ ]` |

---

## 5. Mandatory Safety, French Parity & Neutrality Sign-Off

- [ ] **French (`DE → FR`) Parity:** Exact same clinical status, cantonal permission, OKP tier, due dates, and citation IDs (`0` diffs)?
- [ ] **Brand Neutrality (`assertBrandNeutral()`):** `0 / 213` vaccine brands or pharma manufacturer names in clinician verdict, proof tree, and Part A patient card?
- [ ] **No Diagnosis / Guardrails:** Strictly informational + `"Doctor needed"` where triggered (no diagnostic claims)?
- [ ] **Part A Patient Card:** Plain-language 3-Tier Cost Clarity accurate (`OKP Franchise-Free + 10% Selbstbehalt` vs `Recommended Self-Pay` vs `Self-Pay`)?
- [ ] **Bugs / Edge Cases Found -> Add to Vitest Golden Suite:**
  - [ ] 

---

## Related Notes
- [[Live Unseen Jury Exam Playbook]]
- [[Cantonal Flip-One-Fact Traps]]
- [[Jury Traps Index]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[Step-by-Step Build Roadmap & Verification Checklist]]
