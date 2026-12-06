---
type: trap
trap_id: "O01"
trap_category: "Booklet OCR"
severity: "Critical"
vaccines_affected:
  - "All 8 Mandatory Vaccines"
  - "Bonus Vaccines (MMR, Hep A-B, HPV, Travel)"
source_docs:
  - "Booklets B1-B5"
  - "IP26"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Booklet OCR & Visual Traps"
  - "Impfausweis OCR & Visuelle Fehlerquellen (B1-B5 & B6)"
  - "Pièges OCR carnet de vaccination (B1-B5 et B6)"
  - "Tetagam & French DTP Semantic Traps"
tags:
  - gsk/trap
  - gsk/trap/o01
  - gsk/ocr
  - gsk/booklets
  - gsk/vision-ai
---

# Booklet OCR & Visual Traps (`B1`–`B5` Forensic Audit + Unseen `B6` Hardening)

> [!danger] Jury Killer Summary
> Across the **12 synthetic double-page spreads** (`1920 × 1404 px`, 24 pages, **68 vaccination entries**) in `B1`–`B5`, a naive single-shot full-spread Vision prompt fails catastrophically on **8 documented visual failure modes** — plus **2 lethal clinical-OCR semantic traps** primed for unseen Booklet `B6` (**`Tetagam®` passive Ig** and **French `DTP` = Polio, NOT Pertussis!**).
> **Model Compliance Note (Dec 2026)**: `gemini-2.5-flash` was **shut down on Dec 1, 2026**! Our Validation Sandwich runs on active Dec 2026 multimodal models (**`gemini-3.8-flash`**, **`gemini-4-hydrogen`**, **`gemini-4-neon`**, **`claude-sonnet-5-5`**) paired with deterministic post-OCR validation ([[Vision AI Validation Sandwich Pipeline (Dec 2026)]]).

---

## Master Matrix — All 8 Visual Failure Modes (`B1`–`B5`) + Unseen `B6` Traps

| # | Failure Mode | Exact Ground-Truth Examples in `B1`–`B5` / `B6` | What Naive Vision AI Gets Wrong | Mandatory Engineering Fix |
|---|---|---|---|---|
| **1** | **Full-Spread Downscaling Destroys Tiny Swiss Dots & Slashes** | • `B1 p4 r3`: **`19.11.16` / `19.II.16`** ([[B1_Meier_p3-4.jpg]])<br>• `B3 p2 r2`: **`2.7.1990`** ([[B3_Zbinden_p1-2.jpg]])<br>• `B3 p4 r3`: **`21.10.25`** ([[B3_Zbinden_p3-4.jpg]])<br>• `B5 p4 r5`: **`1/2`** ([[B5_Morand_p3-4.jpg]]) | Misreads `1/2` as **`112`**, `2.7.1990` as **`2.71990`**, `19.II.16`/`19.11.16` as `19/1.16` or `19.1.16`; mixes left/right rows across center spine gutter! | **Split EVERY `1920 × 1404` spread into Left (`x: 0..980`) and Right (`x: 940..1920`)** full-res single pages (~2× effective pixel density, zero gutter confusion)! |
| **2** | **Sticker `EXP: MM.YYYY` Confused With Administration `Datum`** | Every sticker prints clean `EXP: MM.YYYY` (e.g., `B1` `EXP: 11.2018`, `B2` `EXP: 06.2006`, `B3` `EXP: 05.2015`, `B4` `EXP: 10.2021`, `B5` `EXP: 07.2028`) next to messy, year-only (`1977`, `1968`, `1996`), or blurred (`?.06.2013`) dates! | Extracts crisp `EXP: 06.2026` as vaccination date → computes false "up-to-date" intervals! | Strict separate JSON fields: `administration_date_raw`, `expiry_date_raw`, `lot_number` + explicit system rule: **NEVER use `EXP:` as vaccination date**! |
| **3** | **Cross-Section Misfiling & Silent Multi-Antigen Vaccines** | • **`B2 p3 r3`** ([[B2_Rochat_p3-4.jpg]]): **`Spikevax LP.8.1`** inside **`Grippe saisonnière`**!<br>• **`B3 p4 r4`** ([[B3_Zbinden_p3-4.jpg]]): **`Comirnaty LP.8.1 / COVID`** inside **`Grippe`**!<br>• **`B5 p2 r1–4`** ([[B5_Morand_p1-2.jpg]]): **`Infanrix hexa®`** inside `dTpa-IPV` silently delivers **4 HBV + 4 Hib doses**! | Classifies `Spikevax`/`Comirnaty` as Influenza; misses `Infanrix hexa®` HBV → falsely flags Léa Morand's single `Engerix®-B 20` on p4 as an incomplete 1/2 Hep B series (actually **5 HBV doses = COMPLETE**)! | **Classify target antigens strictly by [[CH VACD Brand Dictionary & Neutrality Linter\|Brand/Product Dictionary]]**, NEVER solely by page section header! |
| **4** | **In-Cell Dose Notes & Unverified Provenance (`lt. Pat.`, `recopié`)** | • Dose notes inside **`Date` column**: **`1re dose`** (`B2 p4 r1`), **`1/2`** (`B5 p4 r5`)<br>• Dose notes on line 2 of `Vaccine`: `1.`, `2.`, `Booster` (`B3 p5 r4–6`)<br>• Unverified provenance + year-only + no stamp: **`(recopié)`** (`B2 p2 r1`, `1977`), **`lt. Pat.`** (`B3 p2 r1`, `1968`) | Corrupts date parsing (`15.10.2026 1re dose`) OR treats verbal `lt. Pat.` (`laut Patientin`) as gold-standard verified medical documentation! | Dedicated fields: `dose_note`, `date_precision` (`day`/`month`/`year`/`partial_illegible`), `provenance_flag` (`verified_stamped`, `signed_no_stamp`, `unsigned_unstamped`, `transcribed_recopie`, `patient_reported_lt_pat`)! |
| **5** | **Non-Chronological Row Ordering** | • **`B3 p4`** ([[B3_Zbinden_p3-4.jpg]]): **`21.10.25`** (row 3) sits BEFORE **`20.10.25`** (row 4)<br>• **`B3 p5`** ([[B3_Zbinden_p5-6.jpg]]): **`2022`** Shingrix (rows 2–3) sits BEFORE **`2021`** Comirnaty (rows 4–6) | Assumes "last row in table = most recent dose" → picks wrong last-shot date & miscomputes intervals! | **ALWAYS sort chronologically by parsed ISO date** inside the deterministic engine — NEVER trust visual row index! |
| **6** | **Handwriting Font & Kerning Traps** | • `B1 p2 r5` & `p3 r1`: Looped cursive capital `I` makes **`DTPa-IPV`** look like `DTPa-dPV` & **`MMR-II`** look like `MMR-dd`/`MMR-dl`<br>• `B1 p5 r3–4`: Tight `rn` makes **`Comirnaty`** look like `Comimaty`<br>• `B4 p2 r1–3`: Cursive `r→n` makes **`DiTe Per Polio`** look like `DiTe Pen Polio` | Drops unrecognized vaccine strings or mis-maps `DTPa-dPV` → false "missing Polio / missing MMR" recommendations! | Swiss vaccine alias glossary in prompt + deterministic fuzzy normalizer (`Comimaty→Comirnaty`, `MMR-dd→MMR-II`, `DTPa-dPV→DTPa-IPV`, `DiTe Pen→DiTe Per`)! |
| **7** | **Deliberate Localized Gaussian Blur / Smudge (`B4 p4 r5`)** | **`B4 p4 r5`** ([[B4_Furrer_p3-4.jpg]]): **`?.06.2013` \| `Dukor.. 2x`** (`Dukoral®` oral cholera/ETEC) is deliberately Gaussian-blurred while its stamp (`Reisemedizin Oberwallis`) remains crisp! | Either silently drops row 5 OR hallucinates a fake confident day like `7.06.2013`! | Require `legibility` (`clear` / `partially_illegible` / `illegible`), `raw_verbatim_text`, and `uncertainty_reason` → render amber pharmacist-verify badge! |
| **8** | **Multilingual Metadata, Allergies/Bemerkungen & Missing Pages** | • Sex: `w` (DE) vs `f` (FR) vs `m`<br>• `Allergien`: **`Penicillin?`** (`B3 p1` — uncertain antibiotic note, NOT a vaccine anaphylaxis CI!)<br>• `Bemerkungen` empty in `B1–B5` (prime `B6` trap!)<br>• **Missing MMR page** in `B4` (born `1981 ≥ 1964`!)<br>• Italian headers (`Dati personali`, `Richiamo`, `MPR`, `Encefalite da zecche`, `Osservazioni`, `copiato`) | Ignores `Allergien`/`Bemerkungen` boxes, crashes on `f` vs `w`, misreads `Penicillin?` as contraindication, or forgets to check absent pages (`B4` MMR)! | Always extract `allergies_raw`, `remarks_raw`, `present_sections[]`, `missing_expected_sections[]` across DE/FR/IT! |

---

## Two Lethal Clinical-OCR Semantic Traps (Primed for Unseen Booklet `B6`!)

> [!warning] Semantic Trap A — Passive Immunoglobulin (`Tetagam®`) ≠ Active Tetanus Vaccine!
> If unseen Booklet `B6` lists **`Tetagam®`** (human anti-tetanus immunoglobulin / `Anti-T-IgG`) inside the Tetanus table:
> - **Naive AI Failure**: Counts `Tetagam®` as 1 of the 3 required primary Tetanus doses (or as a recent booster)!
> - **Mandatory Rule**: `Tetagam®` delivers **short-term passive immunity ONLY** — it MUST be tagged `agent_class: "passive_immunoglobulin"` and contribute **`0` active Tetanus doses** to primary-series or booster-interval calculations ([[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]])!

> [!warning] Semantic Trap B — The French `DTP` vs German/English `DTP` Linguistic Trap!
> - In **French** (Romandie / France): **`DTP`** = **Diphtérie · Tétanos · Poliomyélite** — **ZERO Pertussis (`Coqueluche`)!** (French Pertussis-containing combinations write `dTca` / `dTpa` / `DTCoq` / `DTCaP` / `DiTePer`!)
> - In **German / English**: **`DTP`** = Diphtheria · Tetanus · **Pertussis**!
> - **Mandatory Rule**: When `booklet_language === "FR"` (or Francophone canton stamp: `GE`, `VD`, `NE`, `JU`, `FR`, French `VS`/`BE`) AND a handwritten row reads bare **`DTP`** (without `a`, `pa`, `ca`, `Per`, `Coq`, or brand sticker), NEVER credit Pertussis automatically — map to `[D, T, IPV]` with a **pharmacist verification warning** (`Pertussis status uncertain — verify French DTP notation`)!

> [!info] Additional High-Probability `B6` Traps to Catch Automatically
> 1. **Legacy Non-Equivalent Products**: **`Pneumovax® 23`** (`PPV23`, already in [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3]] → STILL needs `PCV20`/`PCV21` ≥ 12m later!), **`Zostavax®`** (live zoster → STILL needs full 2-dose `Shingrix®` ≥ 2m later, [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]]!), **`Prevenar 13®`** (`PCV13` → check `PCV20`/`PCV21` serotype-expansion rule, [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]]!).
> 2. **Non-Empty `Bemerkungen / Remarques / Osservazioni`**: 100% empty in `B1–B5`! Expect `Schwangerschaft` / `Grossesse` / `Gravidanza` (SSW 32–36 → triggers maternal RSV, dTpa, Flu, COVID + **live-vaccine CI + Rx Gate**) OR `Immunsuppression` / `Methotrexat` / `Asplenie` / `Diabetes` / `COPD`!
> 3. **Crossed-Out / Cancelled Entries** (`~~...~~`, `annuliert`, `irrig`, `barré`) & **Multi-Vaccine Single Rows** (`dT + FSME`): Schema must support `is_crossed_out: boolean` (exclude from active counts!) and `entries_per_row: Entry[]` (split multi-vaccine lines into discrete antigen records!).
> 4. **Age/Dose Nuance Mirrors of `B1` & `B5`**:
>    - `B1` (`Engerix®-B 20` × 2 at age 12 = **COMPLETE** adolescent Hep B) vs mirror trap: 2 doses started at **≥ 16y = INCOMPLETE** (needs 3rd dose!).
>    - `B5` (`Gardasil® 9` × 2 at age 11 = **COMPLETE** `< 15y` HPV) vs mirror trap: 2 doses started at **≥ 15y = INCOMPLETE** (needs 3rd dose!).
>    - Adolescent **`< 16 years`** (e.g., age 14–15) → blocked from autonomous pharmacy vaccination nationwide → pediatrician!
> 5. **Italian Booklet & Geographic FSME Reminder**: Zero Italian booklets in `B1–B5`, making [[Canton TI - Ticino|Ticino (TI)]] a prime `B6` candidate! Remember: **ONLY [[Canton TI - Ticino|Ticino (TI)]] is outside the Swiss FSME risk area** — **[[Canton GE - Genève|Geneva (GE)]] IS an FSME risk area since 2024** ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]])!

---

## Pixel-Level Forensic Case Study: `B1 p4 r3` (`19.II.16` vs `19.11.16`)

- **File**: [[B1_Meier_p3-4.jpg]] ([[Booklet B1 - Laura Meier (ZH, DE)]], FSME Page 4, Row 3).
- **Pixel Audit**: At 1:1 zoom, the middle month has two tall slanted strokes (`16–17 px`, matching capital `I` in `Immun` at `19 px`, taller than the `1`s in `19` and `16` at `13–14 px`) flanked by tiny dots colliding with the bottom-left strokes.
- **Plausible Readings**: **`19.II.16` (`19.02.2016` — 9.4m after Dose 2, textbook 5–12m FSME-Immun® interval)** OR **`19.11.16` (`19.11.2016`)** (full-spread downscaling misreads `19/1.16` or `19.1.16`).
- **Clinical Invariance**: On `05.12.2026`, **ALL plausible interpretations are > 10 years old** (even `19.11.2016` is 16 days overdue!) → FSME 10-year booster is **DUE NOW**, while still surfacing the visual ambiguity note to the pharmacist!

---

## Validation Sandwich Architecture (Zero-Hallucination Vision Pipeline)

```mermaid
flowchart LR
    A["Booklet Spread<br/>(1920 × 1404 px JPEG)"] --> B["1. Deterministic Pre-Processor<br/>Split Left (x: 0..980) & Right (x: 940..1920)<br/>Preserve Full Resolution (~2× pixel density)"]
    B --> C["2. Multimodal Vision AI (Dec 2026)<br/>gemini-3.8-flash / gemini-4-hydrogen<br/>Strict JSON Schema:<br/>admin_date vs EXP • dose_note • provenance<br/>legibility • crossed_out • remarks/allergies"]
    C --> D["3. Deterministic Post-OCR Validator<br/>• CH VACD Brand → Antigen Resolver<br/>• Fuzzy Kerning Normalizer (Comimaty→Comirnaty)<br/>• Reject Passive Ig (Tetagam®) & Flag FR DTP<br/>• Programmatic ISO Chronological Sort"]
    D --> E["4. Human-in-the-Loop Pharmacist UI<br/>Side-by-Side Crop + Amber Uncertainty Badges<br/>(B4 Dukor.. 2x, B1 19.II.16, B3 lt. Pat., B2 recopié)<br/>1-Click Confirm → Kleene-K3 Rule Engine"]
```

---

## Simulated Unseen `B6` Jury OCR Stress Tests

> [!example]- Unseen `B6` Test 1: French booklet from Vaud (`VD`) has `1994 | DTP` + `2018 | Tetagam 250 IE` + `Bemerkungen: Grossesse 33e SA (EDD 20.01.2027)`
> - **Naive Vision + LLM Failure**: *"Pertussis covered by 1994 DTP; Tetanus covered by 2018 Tetagam (within 20y!); give maternal RSV Abrysvo® in Lausanne pharmacy."*
> - **Gold-Standard Pipeline Output**: **FOUR stacked catches!**
>   1. **French `DTP` ≠ Pertussis**: Flagged as `[D, T, IPV]` (no Pertussis!).
>   2. **`Tetagam®` = Passive Ig**: Counts as **0 active Tetanus doses**!
>   3. **Pregnancy 33 SSW (EDD Jan 2027 = Oct–Mar season)**: Triggers **maternal `dTpa`** (every pregnancy), **maternal `Abrysvo®`** (`32+0–36+0 SSW`, once-only, ≥ 18y), **Flu**, **COVID-19**, AND **live-vaccine contraindication**!
>   4. **Layer 3 Gate ([[Canton VD - Vaud|VD]] + Federal 2027)**: `VD` does NOT allow RSV at all (and `dTpa` is follow-up only without `IPV`!), AND Federal `Art. 4a Abs. 1bis KLV` requires a **doctor's order in pregnancy** → **Refer to OB-GYN!**

> [!example]- Unseen `B6` Test 2: Booklet from Ticino (`TI`, Italian headers `Osservazioni: Terapia con Methotrexate`) has a crossed-out `Shingrix` row and a smudged `?.04.2020 | Zostavax` sticker (`EXP: 08.2021`)
> - **Naive Vision + LLM Failure**: *"Vaccinated with Zostavax on 08.2021 and Shingrix — shingles complete! Recommend FSME immediately!"*
> - **Gold-Standard Pipeline Output**:
>   1. **Date ≠ `EXP`**: Reads `?.04.2020` (`legibility: partially_illegible`), ignores `EXP: 08.2021`, ignores crossed-out `Shingrix` row!
>   2. **`Zostavax®` ≠ `Shingrix®`**: Recommends full **2-dose `Shingrix®`** (≥ 2m post-Zostavax®), OKP-covered ≥ 50y (MTX) — **BUT refers to doctor** (`Art. 4a Abs. 1bis` immunodeficiency Rx gate + [[Canton TI - Ticino|TI]] excludes immunocompromised patients!).
>   3. **FSME Ticino Nuance**: Does NOT blindly recommend FSME in `TI` — Kleene-K3 asks whether the patient temporarily stays in another Swiss canton ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]])!

---

## Related Notes
- [[Booklets Index]]
- [[Booklet B1 - Laura Meier (ZH, DE)]]
- [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]]
- [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]
- [[Booklet B4 - Daniel Furrer (VS, DE)]]
- [[Booklet B5 - Léa Morand (VD, FR)]]
- [[Unseen Booklet B6 - Predictions & Hardening]]
- [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]
- [[CH VACD Brand Dictionary & Neutrality Linter]]
- [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]
- [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]]
- [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]
- [[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]]
- [[Booklets & Test Cases.base]]
- [[02 - Booklets B1-B5 Visual Gallery.canvas]]
