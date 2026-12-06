---
type: canton
canton_code: NE
canton_name: "Neuchâtel"
aliases:
  - NE
  - "Neuchâtel"
  - "Kanton Neuchâtel"
  - "Canton de Neuchâtel"
allowed_count: 5
followup_count: 0
not_allowed_count: 3
fsme_risk_canton: true
allows_polio_ipv: true
pregnancy_policy: implicit_healthy_or_no_risk
immunodeficiency_excluded: false
autoimmune_excluded: false
live_vaccines_excluded: false
off_label_excluded: false
min_age_note: "65 (Herpes Zoster)"
has_pharmasuisse_conflict: true
provenance_status: "Confirmed (cantonal text prevails over pharmaSuisse)"
source_date: "05.09.2023"
source_url: "https://www.ne.ch/sites/default/files/2025-10/ArreteCE_ListeVaccinsAutorises.pdf"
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
  - status/conflict
---

# Canton NE — Neuchâtel

> [!info] Quick Summary (`02.12.2026` Freeze)
> - **Allowed without Rx (subject to conditions):** **5/8** | **Follow-up only (`F`):** **0** | **Not in cantonal list (`Doctor only`):** **3**
> - **FSME Risk Area:** **YES** (BAG risk canton)
> - **Polio (`IPV` / `dTpa-IPV`):** Allowed
> - **Provenance Status:** `Confirmed (cantonal text prevails over pharmaSuisse)` (`05.09.2023`)

> [!danger] CANTONAL LAW PREVAILS OVER pharmaSuisse (Triple Disagreement!)
> Neuchâtel's binding cantonal arrêté (`05.09.2023`) disagrees with the `pharmaSuisse` overview (`11.11.2026`) on **3 vaccines**:
> 1. **Herpes Zoster:** Cantonal `Min. age = 65` (pharmaSuisse shows 16+)
> 2. **Pneumococcal:** **Not in cantonal list (Doctor only)** (pharmaSuisse shows Allowed)
> 3. **Meningococcal:** **Not in cantonal list (Doctor only)** (pharmaSuisse shows Allowed)
> Per Art. 24 para. 3 HMG and pharmaSuisse's own disclaimer, **the cantonal arrêté prevails**. Always display BOTH sources side-by-side!

## General Cantonal Conditions
- **Cantonal text summary:** Persons at least 16 without particular risks (healthy).
- **Pregnancy policy:** `implicit_healthy_or_no_risk` *(Nationwide under [[Federal 2027 OKP Reform & Art 4a Exceptions|Art. 4a Abs. 1bis KLV]], pregnancy ALWAYS requires a medical order for OKP coverage!)*
- **Explicit exclusions:** Immunodeficiency=`False` · Autoimmune=`False` · Live vaccines=`False` · Off-label=`False`
- **Second check:** Cross-checked with second copy of the arrêté (ne.ch) and pharmaSuisse overview 11.11.2026, which differs on pneumococcal and meningococcal (shown as allowed) and shingles (no age limit); the cantonal text is used

## 8 Mandatory Vaccines Matrix
| Vaccine | Pharmacy Permission | Min. Age | Prescription Needed | pharmaSuisse (11.11.2026) | Row Provenance | Vaccine-Specific Note |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| [[Influenza (Seasonal Flu)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text prevails over pharmaSuisse)` | — |
| [[COVID-19]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text prevails over pharmaSuisse)` | — |
| [[Tick-Borne Encephalitis (FSME)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text prevails over pharmaSuisse)` | — |
| [[Herpes Zoster (Shingles)]] | ✅ Allowed | 65 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text prevails over pharmaSuisse)` | Only persons over 65 (arrêté 05.09.2023); pharmaSuisse overview shows no age limit, cantonal text prevails |
| [[Diphtheria Tetanus Pertussis (dTpa Polio)]] | ✅ Allowed | 16 | No, if the canton's general conditions are met (see Cantons) | Allowed | `Confirmed (cantonal text prevails over pharmaSuisse)` | DiTp listed |
| [[Pneumococcal (PCV)]] | 🔴 Not in list | — | Yes, doctor only | Allowed | `Confirmed (cantonal text prevails over pharmaSuisse)` | Not on the cantonal list (arrêté 05.09.2023). The pharmaSuisse overview (11.11.2026) shows it as allowed; cantonal text prevails |
| [[Meningococcal (ACWY & B)]] | 🔴 Not in list | — | Yes, doctor only | Allowed | `Confirmed (cantonal text prevails over pharmaSuisse)` | Not on the cantonal list (arrêté 05.09.2023). The pharmaSuisse overview (11.11.2026) shows it as allowed; cantonal text prevails |
| [[RSV (Respiratory Syncytial Virus)]] | 🔴 Not in list | — | Yes, doctor only | Not in cantonal list | `Confirmed (cantonal text prevails over pharmaSuisse)` | Not on the cantonal list (arrêté 05.09.2023) |

## Official Source
- **Primary source:** Arrêté fixant la liste des vaccins pouvant être administrés par les pharmaciens (05.09.2023) (`05.09.2023`)
- **URL:** https://www.ne.ch/sites/default/files/2025-10/ArreteCE_ListeVaccinsAutorises.pdf
- **Dataset references:** [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] · [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]]

## Related Notes
- [[Cantons Index]] · [[26 Cantons Matrix.base]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] · [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]] · [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]] · [[Cantonal Flip-One-Fact Traps]] · [[Epistemic Provenance & Conflict Handling]]
