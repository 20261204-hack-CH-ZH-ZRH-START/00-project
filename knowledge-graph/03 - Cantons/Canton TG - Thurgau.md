---
type: canton
canton_code: TG
canton_name: "Thurgau"
aliases:
  - TG
  - "Thurgau"
  - "Kanton Thurgau"
  - "Canton de Thurgau"
allowed_count: 7
followup_count: 0
not_allowed_count: 1
fsme_risk_canton: true
allows_polio_ipv: true
pregnancy_policy: not_specified_in_summary
immunodeficiency_excluded: false
autoimmune_excluded: false
live_vaccines_excluded: false
off_label_excluded: false
min_age_note: "16 (standard)"
has_pharmasuisse_conflict: false
provenance_status: "Confirmed (cantonal text + pharmaSuisse)"
source_date: "01.07.2024"
source_url: "https://www.rechtsbuch.tg.ch/api/de/versions/2795/pdf_file"
influenza: "Allowed"
covid19: "Allowed"
fsme: "Allowed"
herpes_zoster: "Allowed"
dtpa: "Allowed"
pneumococcal: "Allowed"
meningococcal: "Allowed"
rsv: "Not in cantonal list"
tags:
  - gsk/canton
  - canton/restricted
---

# Canton TG — Thurgau

> [!info] Quick Summary (`02.12.2026` Freeze)
> - **Allowed without Rx (subject to conditions):** **7/8** | **Follow-up only (`F`):** **0** | **Not in cantonal list (`Doctor only`):** **1**
> - **FSME Risk Area:** **YES** (BAG risk canton)
> - **Polio (`IPV` / `dTpa-IPV`):** Allowed
> - **Provenance Status:** `Confirmed (cantonal text + pharmaSuisse)` (`01.07.2024`)

> [!warning] Conservative RSV Exclusion on General Cantonal Text
> Thurgau's cantonal text refers generically to the Swiss vaccination plan without naming RSV, while `pharmaSuisse` (`11.11.2026`) marks RSV as **Not allowed**. Per frozen dataset rules, **RSV is treated as Not in cantonal list (refer to doctor)**.

## General Cantonal Conditions
- **Cantonal text summary:** Persons from 16 per Swiss vaccination plan, with departmental permit.
- **Pregnancy policy:** `not_specified_in_summary` *(Nationwide under [[Federal 2027 OKP Reform & Art 4a Exceptions|Art. 4a Abs. 1bis KLV]], pregnancy ALWAYS requires a medical order for OKP coverage!)*
- **Explicit exclusions:** Immunodeficiency=`False` · Autoimmune=`False` · Live vaccines=`False` · Off-label=`False`
- **Second check:** Single official source; matches pharmaSuisse overview 11.11.2026

## 8 Mandatory Vaccines Matrix
| Vaccine | Pharmacy Permission | Min. Age | Prescription Needed | pharmaSuisse (11.11.2026) | Row Provenance | Vaccine-Specific Note |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| [[Influenza (Seasonal Flu)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text + pharmaSuisse)` | — |
| [[COVID-19]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text + pharmaSuisse)` | — |
| [[Tick-Borne Encephalitis (FSME)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text + pharmaSuisse)` | — |
| [[Herpes Zoster (Shingles)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text + pharmaSuisse)` | — |
| [[Diphtheria Tetanus Pertussis (dTpa Polio)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text + pharmaSuisse)` | — |
| [[Pneumococcal (PCV)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text + pharmaSuisse)` | — |
| [[Meningococcal (ACWY & B)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text + pharmaSuisse)` | Covered by the general cantonal rule (vaccines per Swiss vaccination plan); confirmed by pharmaSuisse |
| [[RSV (Respiratory Syncytial Virus)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (pharmaSuisse; cantonal text is general)` | The cantonal text only refers to the Swiss vaccination plan and does not name this vaccine; the pharmaSuisse overview (11.11.2026) lists it as not allowed. Treated as not allowed: refer to a doctor |

## Official Source
- **Primary source:** Heilmittelverordnung TG § 11a (Stand 01.07.2024) (`01.07.2024`)
- **URL:** https://www.rechtsbuch.tg.ch/api/de/versions/2795/pdf_file
- **Dataset references:** [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] · [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]]

## Related Notes
- [[Cantons Index]] · [[26 Cantons Matrix.base]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Trap 01 - RSV Zero Autonomous OKP Paradox]] · [[Cantonal Flip-One-Fact Traps]]
