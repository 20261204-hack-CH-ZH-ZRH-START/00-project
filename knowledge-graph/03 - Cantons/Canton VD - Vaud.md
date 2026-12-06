---
type: canton
canton_code: VD
canton_name: "Vaud"
aliases:
  - VD
  - "Vaud"
  - "Kanton Vaud"
  - "Canton de Vaud"
allowed_count: 3
followup_count: 2
not_allowed_count: 3
fsme_risk_canton: true
allows_polio_ipv: false
pregnancy_policy: not_checked_assume_non_pregnant
immunodeficiency_excluded: false
autoimmune_excluded: false
live_vaccines_excluded: false
off_label_excluded: false
min_age_note: "16 (standard)"
has_pharmasuisse_conflict: false
provenance_status: "Confirmed (pharmaSuisse only)"
source_date: "11.11.2026"
source_url: "https://pharmasuisse.org/system/files/media/documents/2026-11/261111_Erlaubte%20Impfungen%20in%20der%20Apotheke%20nach%20Kantonen.pdf"
influenza: "Allowed"
covid19: "Allowed"
fsme: "Allowed"
herpes_zoster: "Follow-up doses only"
dtpa: "Follow-up doses only"
pneumococcal: "Not in cantonal list"
meningococcal: "Not in cantonal list"
rsv: "Not in cantonal list"
tags:
  - gsk/canton
  - canton/restricted
  - canton/follow-up-only
  - provenance/pharmasuisse-only
---

# Canton VD — Vaud

> [!info] Quick Summary (`02.12.2026` Freeze)
> - **Allowed without Rx (subject to conditions):** **3/8** | **Follow-up only (`F`):** **2** | **Not in cantonal list (`Doctor only`):** **3**
> - **FSME Risk Area:** **YES** (BAG risk canton)
> - **Polio (`IPV` / `dTpa-IPV`):** **NOT ALLOWED in pharmacy** (no `dTpa-IPV` combination!)
> - **Provenance Status:** `Confirmed (pharmaSuisse only)` (`11.11.2026`)

> [!warning] Epistemic Caveat — `pharmaSuisse only` Provenance
> Primary cantonal legal text and general exclusions were **not directly checked** (`pharmaSuisse 11.11.2026` overview only). Assume healthy, non-pregnant persons ≥ 16 and verify with the cantonal pharmacist if the patient has risk factors or pregnancy.

## General Cantonal Conditions
- **Cantonal text summary:** Persons from 16 (pharmaSuisse). Cantonal general conditions not checked: assume healthy, non-pregnant persons.
- **Pregnancy policy:** `not_checked_assume_non_pregnant` *(Nationwide under [[Federal 2027 OKP Reform & Art 4a Exceptions|Art. 4a Abs. 1bis KLV]], pregnancy ALWAYS requires a medical order for OKP coverage!)*
- **Explicit exclusions:** Immunodeficiency=`False` · Autoimmune=`False` · Live vaccines=`False` · Off-label=`False`
- **Second check:** Only pharmaSuisse overview; no cantonal text found

## 8 Mandatory Vaccines Matrix
| Vaccine | Pharmacy Permission | Min. Age | Prescription Needed | pharmaSuisse (11.11.2026) | Row Provenance | Vaccine-Specific Note |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| [[Influenza (Seasonal Flu)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[COVID-19]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Tick-Borne Encephalitis (FSME)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Herpes Zoster (Shingles)]] | 🟡 Follow-up only | 16 | Yes for the first dose (doctor) | Follow-up doses only | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Diphtheria Tetanus Pertussis (dTpa Polio)]] | 🟡 Follow-up only | 16 | Yes for the first dose (doctor) | Follow-up doses only | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only. Polio (IPV) not allowed in this canton: no dTpa-IPV combination |
| [[Pneumococcal (PCV)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[Meningococcal (ACWY & B)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |
| [[RSV (Respiratory Syncytial Virus)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (pharmaSuisse only)` | From pharmaSuisse overview only |

## Official Source
- **Primary source:** pharmaSuisse – Erlaubte Impfungen in der Apotheke nach Kantonen (Stand 11.11.2026) (`11.11.2026`)
- **URL:** https://pharmasuisse.org/system/files/media/documents/2026-11/261111_Erlaubte%20Impfungen%20in%20der%20Apotheke%20nach%20Kantonen.pdf
- **Dataset references:** [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] · [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]]

## Related Notes
- [[Cantons Index]] · [[26 Cantons Matrix.base]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Booklet B5 - Léa Morand (VD, FR)]] · [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]] · [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]] · [[Cantonal Flip-One-Fact Traps]] · [[Epistemic Provenance & Conflict Handling]]
