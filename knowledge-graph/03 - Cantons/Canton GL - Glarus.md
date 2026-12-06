---
type: canton
canton_code: GL
canton_name: "Glarus"
aliases:
  - GL
  - "Glarus"
  - "Kanton Glarus"
  - "Canton de Glarus"
allowed_count: 3
followup_count: 0
not_allowed_count: 5
fsme_risk_canton: true
allows_polio_ipv: false
pregnancy_policy: implicit_healthy_or_no_risk
immunodeficiency_excluded: false
autoimmune_excluded: false
live_vaccines_excluded: false
off_label_excluded: false
min_age_note: "16 (standard)"
has_pharmasuisse_conflict: false
provenance_status: "Confirmed (older cantonal text + pharmaSuisse)"
source_date: "21.01.2020"
source_url: "https://gesetze.gl.ch/frontend/change_document_file_dictionaries/381/download_pdf_file?locale=de"
influenza: "Allowed"
covid19: "Allowed"
fsme: "Allowed"
herpes_zoster: "Not in cantonal list"
dtpa: "Not in cantonal list"
pneumococcal: "Not in cantonal list"
meningococcal: "Not in cantonal list"
rsv: "Not in cantonal list"
tags:
  - gsk/canton
  - canton/restricted
  - provenance/older-text
---

# Canton GL — Glarus

> [!info] Quick Summary (`02.12.2026` Freeze)
> - **Allowed without Rx (subject to conditions):** **3/8** | **Follow-up only (`F`):** **0** | **Not in cantonal list (`Doctor only`):** **5**
> - **FSME Risk Area:** **YES** (BAG risk canton)
> - **Polio (`IPV` / `dTpa-IPV`):** **NOT ALLOWED in pharmacy** (no `dTpa-IPV` combination!)
> - **Provenance Status:** `Confirmed (older cantonal text + pharmaSuisse)` (`21.01.2020`)

> [!warning] Epistemic Caveat — Older Cantonal Text (`21.01.2020`)
> Primary cantonal text read is from `21.01.2020` and may have been extended since; specific rows rely on `pharmaSuisse` (`11.11.2026`).

## General Cantonal Conditions
- **Cantonal text summary:** Healthy persons from 16 without particular vaccination risk (2020 rule).
- **Pregnancy policy:** `implicit_healthy_or_no_risk` *(Nationwide under [[Federal 2027 OKP Reform & Art 4a Exceptions|Art. 4a Abs. 1bis KLV]], pregnancy ALWAYS requires a medical order for OKP coverage!)*
- **Explicit exclusions:** Immunodeficiency=`False` · Autoimmune=`False` · Live vaccines=`False` · Off-label=`False`
- **Second check:** Only the 2020 version found; may have been extended since; matches pharmaSuisse overview 11.11.2026

## 8 Mandatory Vaccines Matrix
| Vaccine | Pharmacy Permission | Min. Age | Prescription Needed | pharmaSuisse (11.11.2026) | Row Provenance | Vaccine-Specific Note |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| [[Influenza (Seasonal Flu)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (older cantonal text + pharmaSuisse)` | 2020 rule |
| [[COVID-19]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Tick-Borne Encephalitis (FSME)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (older cantonal text + pharmaSuisse)` | 2020 rule |
| [[Herpes Zoster (Shingles)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Diphtheria Tetanus Pertussis (dTpa Polio)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Pneumococcal (PCV)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Meningococcal (ACWY & B)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (older cantonal text + pharmaSuisse)` | Not in the 2020 list |
| [[RSV (Respiratory Syncytial Virus)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (older cantonal text + pharmaSuisse)` | Not in the 2020 list |

## Official Source
- **Primary source:** Verordnung über Berufe und Einrichtungen der Gesundheitsversorgung, Art. 15b (amendment 21.01.2020) (`21.01.2020`)
- **URL:** https://gesetze.gl.ch/frontend/change_document_file_dictionaries/381/download_pdf_file?locale=de
- **Dataset references:** [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] · [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]]

## Related Notes
- [[Cantons Index]] · [[26 Cantons Matrix.base]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]] · [[Cantonal Flip-One-Fact Traps]] · [[Epistemic Provenance & Conflict Handling]]
