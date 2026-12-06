---
type: booklet
booklet_id: "B6-Predicted"
patient_name: "Unseen Live Jury Booklet (B6 Predictions)"
dob: "TBD (Unseen)"
age_on_2026_12_05: 0
canton: "TI / GR / FR / GL / AG (Predicted)"
language: "IT / DE / FR"
allergies: "Predicted: Component allergy or Bemerkungen populated!"
total_entries: 0
key_due_vaccines: "Predicted: Maternal dTpa + RSV (Abrysvo 32-36 SSW), Zostavax->Shingrix, PCV13/15->PCV21, TI non-FSME nuance"
key_traps: "Non-empty Bemerkungen (Pregnancy/IS), Italian IT booklet + Canton TI (ONLY non-FSME canton!), age <16 or 50-64, Zostavax/Tetagam/FR-DTP/crossed-out rows"
doctor_referral_triggered: true
aliases:
  - "B6"
  - "Unseen Booklet B6"
  - "Live Exam Booklet B6"
  - "Jury Unseen Test Booklet"
  - "Carnet inconnu B6"
tags:
  - gsk/booklet
  - booklet/predicted
  - strategy/live-exam
  - trap/ocr-hardening
---

# Unseen Booklet B6 — Predictions & Adversarial Hardening

> [!danger] Live Unseen Jury Exam Mandate (GSK Presentation Slide 14)
> *"The jury uses the same unseen cases for every team: **2–3 unseen pharmacist questions** and **one unseen booklet**, then **changes one fact** or **switches to French**."* ([[Source P00 - GSK README & Pitch Presentation]])
>
> By mapping **every exact demographic, geographic, clinical, and visual gap left deliberately uncovered across `B1–B5`**, we can predict with surgical accuracy what Unseen Booklet `B6` will throw at our pipeline on stage — and harden both our [[Vision AI Validation Sandwich Pipeline (Dec 2026)]] and our [[Deterministic Kleene-K3 Rule Engine Spec]] ahead of time!

---

## 1. Systematic Coverage Gap Analysis (`B1–B5` vs Likely `B6`)

| Dimension | Covered in `B1–B5` | **DELIBERATELY UNCOVERED (High-Probability `B6` Target!)** |
| :--- | :--- | :--- |
| **Languages** | 3 `DE` (`B1, B3, B4`) · 2 `FR` (`B2, B5`) | **0 `IT` (Italian) booklets** — even though EVERY synthetic booklet header is trilingual `DE / FR / IT`! |
| **Age Brackets** | `19` (`B5`), `34` (`B1`), `45` (`B4`), `67` (`B2`), `78` (`B3`) | **`< 16 years`** (e.g., age 14–15 → tests 16y minimum pharmacy age!) **OR `50–64 years`** (only adult bracket missing: tests Shingles 50–64 self-pay vs risk-group Rx + Pneumococcal 18–64 SL PCV21 + RSV 18–64 Very High Risk!) |
| **Cantons** | `ZH` (8/8), `NE` (conflict!), `BE` (8/8), `VS` (8/8), `VD` (F-only + `pharmaSuisse only`) | **`TI` (Ticino — ONLY Swiss canton outside the FSME risk area!)**, **`GR`** (3× Follow-up only + `HZ` immunocompetent-only), **`FR`** (no IPV), **`GL`** (only canton banning plain `dTpa`!), **`AG`** (`COVID-19` SmPC age), or **`TG`/`AR`/`UR`** (general text RSV block!) |
| **`Bemerkungen / Remarques / Osservazioni` Box** | **100% EMPTY across all 5 booklets (`B1–B5`)!** | **NON-EMPTY `Bemerkungen` / `Osservazioni` box!** Almost guaranteed to contain **Pregnancy (`Schwangerschaft / Grossesse / Gravidanza` + `SSW`)**, **Immunosuppression / Biologics / Autoimmune / Asplenia / CKD / COPD**, or **Anticoagulation**! |
| **`Allergien` Box** | Empty in 4/5; benign `Penicillin?` in `B3` | **Severe vaccine-component allergy** (anaphylaxis to prior dose / PEG / egg / neomycin) → hard clinical contraindication + doctor referral! |
| **Special Clinical History** | `PPV23` (`B3`), incomplete `FSME` (`B4`), `Infanrix hexa` (`B5`), 2-dose adolescent `HepB`/`HPV` (`B1`/`B5`) | **`Zostavax®`** (legacy live zoster ≠ `Shingrix®`), **`Prevenar 13®` / `PCV15`** (post-PCV15 = **PCV21 ONLY!**), **`Tetagam®`** (passive Ig ≠ active tetanus dose!), **French `DTP`** (= Polio, NO Pertussis!), **<3 lifetime dT doses** (full 3-dose catch-up + doctor's order!), **prior maternal `Abrysvo®`** (2nd pregnancy → once-in-a-lifetime rule!), **2-dose adult Hep B / HPV started `≥15y`** (mirror of `B1`/`B5` → needs 3rd dose!). |
| **Visual / OCR Edge Cases** | Roman `II`, kerning, misfiled COVID, non-chronological rows, year-only dates, Gaussian blur (`B4`) | **Crossed-out / cancelled rows** (`~~...~~`, `annuliert`, `annulé`, `annullato`, `irrig`), **Italian labels** (`Dati personali`, `Richiamo`, `MPR`, `Encefalite da zecche`, `Osservazioni`, `copiato`), **multiple vaccines on 1 row** (`dT + FSME`), **completely illegible row**, or **missing booklet / zero documented doses** (`unbekannter Impfstatus`!). |

> [!danger] CRITICAL GEOGRAPHIC FACT CHECK — FSME Risk Zone (Do NOT Hallucinate!)
> Under **[[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)|Impfplan 2026]] ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|p. 22]])** and **[[Source D02 - KLV Art 12a Reference Document 2027|KLV-Ref27]] ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|p. 14]])**:
> - **ONLY Canton Ticino ([[Canton TI - Ticino]])** is outside the Swiss FSME risk area!
> - **Canton Geneva ([[Canton GE - Genève]]) IS an FSME risk area since 2024!** *(Any outdated 2023 training data or legacy note claiming "GE and TI are non-risk" is **FALSE** — never repeat it!)*
> - **Ticino Nuance ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]):** Even for a resident of [[Canton TI - Ticino]], if they **temporarily stay in any of the other 25 Swiss cantons** with tick exposure, FSME IS clinically recommended AND OKP-reimbursed! Our **Two-Canton Model** (*Pharmacy Canton* vs *Exposure Canton*) handles this cleanly!

---

## 2. Top 6 Predicted Scenarios for Unseen Booklet `B6`

```mermaid
flowchart TD
    B6["Unseen Jury Booklet B6"] --> S1["Scenario 1: Italian TI Patient<br/>Non-FSME Canton + IT Headers<br/>+ TI pharmaSuisse-Only Provenance"]
    B6 --> S2["Scenario 2: Pregnant Woman (32-36 SSW)<br/>Bemerkungen Populated!<br/>dTpa + Maternal Abrysvo (Once-Only)<br/>+ Live-Vaccine CI + Art 4a Rx Gate"]
    B6 --> S3["Scenario 3: 55-62yo Risk Patient<br/>Zostavax / PCV15 / Immunosuppression<br/>+ GR/ZH Autoimmune/ID Block<br/>+ Shingrix >=50 Rx Gate"]
    B6 --> S4["Scenario 4: Adolescent <16 (e.g., 14-15y)<br/>Hits Federal 16y OKP & Cantonal Floor<br/>-> Pediatrician Referral!"]
    B6 --> S5["Scenario 5: Incomplete DTP (<3 Doses)<br/>or Tetagam Passive Ig / FR 'DTP'<br/>-> Primary Catch-Up (Art 4a Rx Gate!)"]
    B6 --> S6["Scenario 6: Crossed-Out / Multi-Vaccine Row<br/>or Completely Illegible Date<br/>-> Validation Sandwich Amber Lock"]
```

### Scenario-by-Scenario Hardening Matrix

| # | Predicted `B6` Trap | Exact Clinical / Legal Rule Triggered | How Our System Beats It Deterministically |
| :-: | :--- | :--- | :--- |
| **1** | **Italian Booklet in [[Canton TI - Ticino]]** | ONLY `TI` is outside the Swiss FSME risk zone ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]]); `TI` bans `<16`, pregnant, & immunocompromised; `TI` has mixed provenance (`HZ, Pneu, Men, RSV` = **`pharmaSuisse only`**, `Flu, COVID, FSME, dTpa` = `2024 circular`). | Full **IT glossary** in Pass-1 prompt (`Dati personali`, `Richiamo`, `MPR`, `Encefalite da zecche`, `Osservazioni`, `copiato`, `sesso: f/m`), **Two-Canton FSME prompt** (*"Temporary stays outside TI?"*), and row-level `pharmaSuisse only` badge! |
| **2** | **Non-Empty `Bemerkungen`: Pregnancy (`e.g. 33 SSW`, EDD Jan/Feb)** | Flu (any trimester), COVID-19 (`2nd/3rd` trim.), `dTpa` (`2nd/3rd` trim., every pregnancy), maternal RSV **`Abrysvo®` ONLY** (`≥18y`, `32 0/7–36 0/7 SSW`, EDD Oct–Mar, **ONCE ONLY** — [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]]). **HARD CI for live vaccines (MMR/VZV)!** Federal `Art. 4a Abs. 1bis` requires **doctor's order** nationwide; `AG, BL, SG, SO, TI` ban pregnancy in pharmacy completely! | Dedicated `remarks_clinical_flags` slot extractor parses `Bemerkungen / Remarques / Osservazioni` into typed `pregnancyTrimester`, `gestationalWeeks`, `expectedDeliveryMonth`, `priorMaternalRsv` chips → instant deterministic Kleene-K3 evaluation! |
| **3** | **50–64yo with Risk Factor (`Zostavax®`, `Prevenar 13®`/`PCV15`, RA/Biologics/CKD/Asplenia)** | Prior `Zostavax®` → still needs full 2-dose `Shingrix®` (`≥2m` wait, [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]]); prior `PCV15` → **PCV21 ONLY** (NOT PCV20! [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]]); 18–64 risk OKP requires SL-listed **PCV21** ([[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]]); CKD Stage 3 vs 4 conflict ([[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]); `AR, SG, ZH` ban autoimmune & ID; `GR\|HZ` immunocompetent-only! | Exact product-class matching (`Zostavax` = `zoster_live_legacy`, `Prevenar 13` = `pcv13`, `Vaxneuvance` = `pcv15`), explicit organ-cutoff table per vaccine, and typed cantonal flags (`autoimmuneExcluded`, `immunodeficiencyExcluded`, `requiresImmunocompetent`)! |
| **4** | **Patient `< 16` Years Old (e.g., 14–15y)** | Federal `01.01.2027` OKP minimum age = **16** (`KLV-Komm26 p. 3`); all 26 cantons enforce `≥16` (with `AG\|COVID-19` SmPC nuance — [[Canton AG - Aargau]]). Also check [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]] for ages 16–17! | Hard age gate (`age < 16` → immediate **Pediatrician Referral**, never recommends in-pharmacy administration; `16–17` high-risk Pneumococcal → explicit OKP exclusion warning!). |
| **5** | **`Tetagam®` Passive Ig, French `DTP`, or `<3` Lifetime Tetanus Doses** | `Tetagam®` = passive anti-tetanus Ig (NOT an active vaccine dose!). French **`DTP`** = Diphtheria-Tetanus-**Polio** (NO Pertussis!). `<3` lifetime active tetanus doses = incomplete primary → full catch-up (`IP26 p. 21 Tab. 4`) + **mandatory doctor's order** (`Art. 4a Abs. 1bis KLV`, [[Federal 2027 OKP Reform & Art 4a Exceptions]])! | [[CH VACD Brand Dictionary & Neutrality Linter]] tags `Tetagam` as `passive_immunoglobulin_ignore_for_active_count` and flags French-booklet `DTP` as `ambiguous_dtp_fr_polio_vs_pertussis` for pharmacist HITL confirmation! |
| **6** | **Crossed-Out Entry, Multi-Vaccine Row, or Illegible Ink** | Crossed-out/cancelled (`annuliert`, `irrig`, strikethrough) MUST be ignored as administered dose; 2 vaccines on 1 row (`dT + FSME`) must split into 2 events; illegible date/product must abstain (never guess!). | Pass-1 `gemini-4-hydrogen` (`LOW`, `MEDIA_RESOLUTION_HIGH`, `box_2d`) extracts `is_crossed_out: boolean` and splits multi-vaccine strings; Laplacian blur + Selective Blind Pass-2 (`claude-sonnet-5-5` or `gemini-4-neon` `ULTRA_HIGH`) locks uncertain cells Amber in Zoomed Row-Crop HITL UI! |

---

## 3. Pre-Flight Hardening Checklist for Vision AI & Rule Engine

> [!tip] Dec 2026 Vision API Guardrail (Zero `404` / `400` Surprises on Stage!)
> - **NEVER use `gemini-2.5-flash`** (shut down Dec 1, 2026 → `404 Not Found`!).
> - **Active verified models:** Pass-1 = **`gemini-4-hydrogen`** (`thinkingConfig: { thinkingLevel: "LOW" }`, `MEDIA_RESOLUTION_HIGH`, `temp: 0`; fallback `gemini-3.8-flash`); Pass-2 Blind Crop = **`claude-sonnet-5-5`** (`output_config: { effort: "low" }`) or **`gemini-4-neon`** (`thinkingLevel: "MEDIUM"`, `MEDIA_RESOLUTION_ULTRA_HIGH`); Counter Slot Extractor = **`gemini-3.5-flash-lite`** (`thinkingLevel: "MINIMAL"`).

- [ ] **Spine-split every `1920 × 1404` spread** into Left (`x: 0..980`) and Right (`x: 940..1920`) before Pass-1 Vision OCR (~2× effective resolution per dot/slash!).
- [ ] **Always extract `Allergien` AND `Bemerkungen / Remarques / Osservazioni`** even though `Bemerkungen` was blank in all of `B1–B5`.
- [ ] **Always classify antigens by product brand**, NEVER by page header (defeats `B2`/`B3` COVID-in-Flu and `B5` `Infanrix hexa` HBV traps — and any `B6` repeat!).
- [ ] **Always quarantine sticker `EXP: MM.YYYY`** separately from `administration_date_raw`.
- [ ] **Always sort extracted doses programmatically by parsed ISO date** before running interval math (defeats `B3` non-chronological rows!).
- [ ] **Always maintain `DE ≡ FR` (`+ IT/EN`) deterministic parity** when the jury flips language live on stage ([[Live Unseen Jury Exam Playbook]])!

---

## Related Notes
- [[Booklets Index]] | [[Booklets & Test Cases.base]] | [[Live Unseen Jury Exam Playbook]]
- [[Booklet B1 - Laura Meier (ZH, DE)]] | [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] | [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] | [[Booklet B4 - Daniel Furrer (VS, DE)]] | [[Booklet B5 - Léa Morand (VD, FR)]]
- [[Canton TI - Ticino]] | [[Canton GE - Genève]] | [[Canton GR - Graubünden]] | [[Canton GL - Glarus]] | [[Canton FR - Fribourg]] | [[Canton AG - Aargau]]
- [[Booklet OCR & Visual Traps]] | [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]] | [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]] | [[Vision AI Validation Sandwich Pipeline (Dec 2026)]] | [[CH VACD Brand Dictionary & Neutrality Linter]]
