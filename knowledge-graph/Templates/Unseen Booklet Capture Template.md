---
type: booklet-test
subtype: unseen-booklet
booklet_id: "B6"
title: "{{title}}"
created_date: "{{date}}"
created_time: "{{time}}"
eval_date: "2026-12-05"
patient_dob: ""
patient_age_2026_12_05: 0
patient_sex: ""
patient_canton: ""
booklet_language: ""
allergies_raw: ""
remarks_raw: ""
ocr_latency_seconds: 0
pass2_rows_triggered: 0
status: "Captured"
aliases:
  - "{{title}}"
  - "Unseen Booklet {{date}}"
tags:
  - gsk/booklet
  - booklet/unseen
  - ocr/ground-truth
---

# {{title}}

> [!info] Unseen Booklet Capture Summary
> - **Captured:** `{{date}}` at `{{time}}` | **Reference Date:** `05.12.2026`
> - **Image Count & Resolution:** `___ spreads (___ × ___ px)`
> - **OCR Pipeline Latency:** `___ s` *(Target `<12s`, Pass-2 triggered on `___` rows)*

---

## 1. Page 1 Patient Metadata (`Persönliche Angaben / Données personnelles / Dati personali`)

> [!warning] Surgical Cover Mask Check
> Confirm Name/Vorname/Street can be masked client-side **without** losing DOB, PLZ/Ort, `Allergien`, or `Bemerkungen / Remarques / Osservazioni`!

| Field | Verbatim Booklet Text | Parsed Engine Value | Clinical / Cantonal Significance |
| :--- | :--- | :--- | :--- |
| **Name / Vorname** *(fictional)* | | *(RAM-only / masked)* | |
| **DOB (`Geburtsdatum`)** | | Age on `05.12.2026`: `___` | *Check `<16`, `<20`, `25`, `50–64`, `≥65`, `≥75`, `<1964` MMR* |
| **Sex (`w` / `f` / `m`)** | | | |
| **PLZ / Ort → Canton** | | `pharmacyCanton`: `___` | *Check [[Cantons Index]] & [[Canton TI - Ticino\|TI]] FSME risk!* |
| **Booklet Language** | `DE / FR / IT` | | *If `FR`, watch for raw `DTP` trap!* |
| **`Allergien / Allergies / Allergie`** | | | *Benign (`Penicillin?`) vs vaccine-component anaphylaxis* |
| **`Bemerkungen / Remarques / Osservazioni`** | | | *Watch for Pregnancy/SSW, MTX/Biologics, Chronic risk, Anticoagulation!* |

---

## 2. Row-by-Row Ground-Truth Transcription

| Page & Section Header | Row # | Raw Date (`administration_date_raw`) | Date Note (`1/2`, `1re dose`) | Verbatim Vaccine Text (`vaccine_text_raw`) | Sticker `EXP` *(Quarantined!)* | Provenance (`stamped` / `recopié` / `lt. Pat.` / `unsigned`) | Visual / Semantic Trap Flags | Canonical CH VACD Antigen(s) |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| | 1 | | | | | | | |
| | 2 | | | | | | | |
| | 3 | | | | | | | |
| | 4 | | | | | | | |
| | 5 | | | | | | | |
| | 6 | | | | | | | |

---

## 3. Visual, OCR & Clinical Traps Detected

- [ ] **Cross-Table Misfiling** *(e.g. COVID-19 inside Influenza table, or `Infanrix hexa` HBV inside DTP table)*: 
- [ ] **Localized Blur / Smudge / Illegible Characters** *(Laplacian blur score flagged? Pass-2 triggered? Amber locked?)*: 
- [ ] **Date Traps** *(Sticker `EXP` near date, 2-digit year, Roman numeral month, year-only, non-chronological rows)*: 
- [ ] **Provenance / Cancelled Rows** *(`lt. Pat.`, `recopié`, unstamped, crossed-out / `annuliert`)*: 
- [ ] **Semantic Traps** *(`Zostavax®`, `PPV23`, `PCV13/15`, `Tetagam®` passive Ig, French raw `DTP`, ambiguous `"Pneumo"`)*: 
- [ ] **Missing Pages / Undocumented Vaccines** *(e.g. missing MMR for born ≥1964, missing FSME)*: 

---

## 4. Expected Ground-Truth Verdicts (All 8 Mandatory Vaccines on `05.12.2026` & `01.01.2027`)

| # | Mandatory Vaccine | Expected Clinical Status | Expected Next-Dose / `Show Calculation` Formula | Pharmacy Permission (`[Canton]`) | OKP Coverage (`01.01.2027`) | App Match? |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **1** | [[Influenza (Seasonal Flu)\|Influenza]] | | | | | `[ ]` |
| **2** | [[COVID-19]] | | | | | `[ ]` |
| **3** | [[Tick-Borne Encephalitis (FSME)\|FSME]] | | | | | `[ ]` |
| **4** | [[Herpes Zoster (Shingles)\|Herpes Zoster]] | | | | | `[ ]` |
| **5** | [[Diphtheria Tetanus Pertussis (dTpa Polio)\|dTpa (±IPV)]] | | | | | `[ ]` |
| **6** | [[Pneumococcal (PCV)\|Pneumococcal]] | | | | | `[ ]` |
| **7** | [[Meningococcal (ACWY & B)\|Meningococcal ACWY & B]] | | | | | `[ ]` |
| **8** | [[RSV (Respiratory Syncytial Virus)\|RSV]] | | | | | `[ ]` |
| **+** | [[Bonus Vaccines (MMR, Hep A-B, HPV, Travel)\|Bonus Vaccines]] | | | | | `[ ]` |

---

## 5. Follow-Up Engineering Fixes (Promote to Vitest Golden Suite)

- [ ] Add OCR edge case to `tests/` guard fixtures
- [ ] Add full 8-vaccine ground truth assertion to Golden Suite
- [ ] Verify `DE ≡ FR` parity and `0/213` brand leaks on this booklet

---

## Related Notes
- [[Booklets Index]]
- [[Unseen Booklet B6 - Predictions & Hardening]]
- [[Booklet OCR & Visual Traps]]
- [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]
- [[CH VACD Brand Dictionary & Neutrality Linter]]
- [[Step-by-Step Build Roadmap & Verification Checklist]]
