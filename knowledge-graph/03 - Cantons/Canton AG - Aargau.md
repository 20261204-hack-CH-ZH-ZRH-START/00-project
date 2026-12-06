---
type: canton
canton_code: AG
canton_name: "Aargau"
aliases:
  - AG
  - "Aargau"
  - "Kanton Aargau"
  - "Canton de Aargau"
allowed_count: 5
followup_count: 0
not_allowed_count: 3
fsme_risk_canton: true
allows_polio_ipv: true
pregnancy_policy: explicitly_banned
immunodeficiency_excluded: false
autoimmune_excluded: false
live_vaccines_excluded: false
off_label_excluded: false
min_age_note: "Per SmPC (COVID-19)"
has_pharmasuisse_conflict: false
provenance_status: "Confirmed"
source_date: "11.06.2026"
source_url: "https://www.ag.ch/media/kanton-aargau/dgs/dokumente/gesundheit/dienste-fuer-fachpersonen/berufsbewilligungen/apotheker/merkblatt-impfen-per-11-06-2026.pdf"
influenza: "Allowed"
covid19: "Allowed"
fsme: "Allowed"
herpes_zoster: "Allowed"
dtpa: "Allowed"
pneumococcal: "Not in cantonal list"
meningococcal: "Not in cantonal list"
rsv: "Not in cantonal list"
tags:
  - gsk/canton
  - canton/restricted
---

# Canton AG — Aargau

> [!info] Quick Summary (`02.12.2026` Freeze)
> - **Allowed without Rx (subject to conditions):** **5/8** | **Follow-up only (`F`):** **0** | **Not in cantonal list (`Doctor only`):** **3**
> - **FSME Risk Area:** **YES** (BAG risk canton)
> - **Polio (`IPV` / `dTpa-IPV`):** Allowed
> - **Provenance Status:** `Confirmed` (`11.06.2026`)

> [!warning] Special Aargau Trap — COVID-19 Age Split vs Federal 2027 OKP
> - `AG|COVID-19` sets cantonal age **per product SmPC**, whereas **Federal 2027 OKP coverage strictly requires age ≥ 16** (`National_2027`).
> - Herpes Zoster was added on `01.03.2026`.

## General Cantonal Conditions
- **Cantonal text summary:** Healthy persons who have completed their 16th year; no pregnant women; COVID-19 age per product information.
- **Pregnancy policy:** `explicitly_banned` *(Nationwide under [[Federal 2027 OKP Reform & Art 4a Exceptions|Art. 4a Abs. 1bis KLV]], pregnancy ALWAYS requires a medical order for OKP coverage!)*
- **Explicit exclusions:** Immunodeficiency=`False` · Autoimmune=`False` · Live vaccines=`False` · Off-label=`False`
- **Second check:** Cross-checked with Merkblatt of 01.03.2026 (list extended 01.03.2026); matches pharmaSuisse overview 11.11.2026

## 8 Mandatory Vaccines Matrix
| Vaccine | Pharmacy Permission | Min. Age | Prescription Needed | pharmaSuisse (11.11.2026) | Row Provenance | Vaccine-Specific Note |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| [[Influenza (Seasonal Flu)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed` | — |
| [[COVID-19]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed` | Age per product information |
| [[Tick-Borne Encephalitis (FSME)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed` | — |
| [[Herpes Zoster (Shingles)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed` | Added 01.03.2026 |
| [[Diphtheria Tetanus Pertussis (dTpa Polio)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed` | Listed as diphtheria, tetanus and pertussis |
| [[Pneumococcal (PCV)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed` | Not on the AG list |
| [[Meningococcal (ACWY & B)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed` | Not on the AG list |
| [[RSV (Respiratory Syncytial Virus)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed` | Not on the AG list |

## Official Source
- **Primary source:** Merkblatt Durchführung von Impfungen in Apotheken (Kantonsapotheker Dienst AG) (`11.06.2026`)
- **URL:** https://www.ag.ch/media/kanton-aargau/dgs/dokumente/gesundheit/dienste-fuer-fachpersonen/berufsbewilligungen/apotheker/merkblatt-impfen-per-11-06-2026.pdf
- **Dataset references:** [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] · [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]]

## Related Notes
- [[Cantons Index]] · [[26 Cantons Matrix.base]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Cantonal Flip-One-Fact Traps]]
