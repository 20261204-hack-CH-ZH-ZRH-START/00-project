---
type: canton
canton_code: UR
canton_name: "Uri"
aliases:
  - UR
  - "Uri"
  - "Kanton Uri"
  - "Canton de Uri"
allowed_count: 7
followup_count: 0
not_allowed_count: 1
fsme_risk_canton: true
allows_polio_ipv: true
pregnancy_policy: implicit_healthy_or_no_risk
immunodeficiency_excluded: false
autoimmune_excluded: false
live_vaccines_excluded: false
off_label_excluded: false
min_age_note: "16 (standard)"
has_pharmasuisse_conflict: false
provenance_status: "Confirmed (cantonal text + pharmaSuisse)"
source_date: "01.09.2023"
source_url: "https://www.lexfind.ch/tol/18235/de"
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

# Canton UR — Uri

> [!info] Quick Summary (`02.12.2026` Freeze)
> - **Allowed without Rx (subject to conditions):** **7/8** | **Follow-up only (`F`):** **0** | **Not in cantonal list (`Doctor only`):** **1**
> - **FSME Risk Area:** **YES** (BAG risk canton)
> - **Polio (`IPV` / `dTpa-IPV`):** Allowed
> - **Provenance Status:** `Confirmed (cantonal text + pharmaSuisse)` (`01.09.2023`)

> [!warning] Conservative RSV Exclusion on General Cantonal Text
> Uri's cantonal text refers generically to the Swiss vaccination plan without naming RSV, while `pharmaSuisse` (`11.11.2026`) marks RSV as **Not allowed**. Per frozen dataset rules, **RSV is treated as Not in cantonal list (refer to doctor)**.

## General Cantonal Conditions
- **Cantonal text summary:** Healthy persons from 16; hepatitis follow-ups only if first dose by a doctor.
- **Pregnancy policy:** `implicit_healthy_or_no_risk` *(Nationwide under [[Federal 2027 OKP Reform & Art 4a Exceptions|Art. 4a Abs. 1bis KLV]], pregnancy ALWAYS requires a medical order for OKP coverage!)*
- **Explicit exclusions:** Immunodeficiency=`False` · Autoimmune=`False` · Live vaccines=`False` · Off-label=`False`
- **Second check:** Single official source; includes 'further vaccinations per national plan'; matches pharmaSuisse overview 11.11.2026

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
- **Primary source:** Reglement über die Berufe und Organisationen im Gesundheitswesen (30.2117) Art. 4, Stand 01.09.2023 (`01.09.2023`)
- **URL:** https://www.lexfind.ch/tol/18235/de
- **Dataset references:** [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] · [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]]

## Related Notes
- [[Cantons Index]] · [[26 Cantons Matrix.base]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Trap 01 - RSV Zero Autonomous OKP Paradox]] · [[Cantonal Flip-One-Fact Traps]]
