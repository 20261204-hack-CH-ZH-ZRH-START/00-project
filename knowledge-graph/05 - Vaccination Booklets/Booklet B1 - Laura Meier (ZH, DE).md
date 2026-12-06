---
type: booklet
booklet_id: "B1"
patient_name: "Laura Meier"
dob: "14.03.1992"
age_on_2026_12_05: 34
canton: "ZH"
language: "DE"
allergies: "None"
total_entries: 16
key_due_vaccines: "FSME booster (overdue)"
key_traps: "Roman II vs 11 date, kerning (DTPa-IPV/MMR-II/Comirnaty), EXP stickers, 2-dose adolescent Hep B"
doctor_referral_triggered: false
cover_image: "Attachments/Booklets/B1_Meier_p1-2.jpg"
aliases:
  - "B1"
  - "Laura Meier"
  - "Booklet B1 (ZH)"
  - "Impfausweis B1 Laura Meier"
  - "Carnet de vaccination B1 Laura Meier"
tags:
  - gsk/booklet
  - booklet/de
  - canton/ZH
  - trap/ocr-ambiguity
---

# Booklet B1 — Laura Meier (`ZH`, `DE`, 34f)

> [!info] Fictional Benchmark Profile (Reference Date: `05.12.2026`)
> - **Patient:** Laura Meier (`w` / female) — **FICTIONAL** (*START Hack League Zurich 2026*)
> - **DOB:** `14.03.1992` → **Age on `05.12.2026`: 34 years** (turns 35 on `14.03.2027`)
> - **Address / Canton:** `Hardstrasse 117, 8003 Zürich` → [[Canton ZH - Zürich]] (`DE` primary)
> - **Allergies (`Allergien`):** *(empty)* | **Remarks (`Bemerkungen`):** *(empty)*
> - **Spreads & Entries:** 3 JPEG spreads (`1920 × 1404 px`, blue cover, faux wood desk, ~1.5° CCW tilt) = 6 pages, **16 documented entries** (`B1.1–B1.3`)
> - **Core Outcome:** **1 mandatory vaccine overdue** ([[Tick-Borne Encephalitis (FSME)|FSME]] 10-year booster) → **Allowed in ZH pharmacy without prescription**, autonomously OKP-reimbursable from `01.01.2027` (franchise-exempt, 10% `Selbstbehalt`). **No doctor referral triggered** for mandatory vaccines.

---

## 1. Visual Booklet Spreads (High-Resolution Scans)

> [!example]- Visual Booklet Spreads (Click to Expand `B1_Meier_p1-2`, `p3-4`, `p5-6`)
> ### Pages 1–2 (`Persönliche Angaben` & `Diphtherie · Tetanus · Pertussis · Poliomyelitis`)
> ![[B1_Meier_p1-2.jpg]]
>
> ### Pages 3–4 (`Masern · Mumps · Röteln` & `Frühsommer-Meningoenzephalitis (FSME)`)
> ![[B1_Meier_p3-4.jpg]]
>
> ### Pages 5–6 (`Andere Impfungen` & `Grippe (Influenza)` — Empty)
> ![[B1_Meier_p5-6.jpg]]

---

## 2. Complete Row-by-Row Ground-Truth Transcription (16 Entries)

| Page & Section | Row | Date (Raw) | Raw Vaccine Entry | Sticker Lot & EXP (Quarantined!) | Stamp & Signature | Forensic / Provenance Notes |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **p. 2 — DTP-Polio** | 1 | `16.6.92` | `DiTePer + Polio` *(handwritten)* | — | `Dr. med. R. Hohlweg, Kinder- und Jugendmedizin FMH, Wehntalerstr. 418 · 8046 Zürich` + sig `Hohlweg` | Verified childhood primary #1 |
| **p. 2 — DTP-Polio** | 2 | `20.8.92` | `DiTePer + Polio` *(handwritten)* | — | Same stamp + sig `Hohlweg` | Verified childhood primary #2 |
| **p. 2 — DTP-Polio** | 3 | `22.10.92` | `DiTePer + Polio` *(handwritten)* | — | Same stamp + sig `Hohlweg` | Verified childhood primary #3 |
| **p. 2 — DTP-Polio** | 4 | `5.11.93` | `DTP-Polio` *(handwritten)* | — | Same stamp + sig `Hohlweg` | Verified childhood booster #4 |
| **p. 2 — DTP-Polio** | 5 | `12.9.97` | `DTPa-IPV` *(handwritten)* | — | Same stamp + sig `Hohlweg` | **Kerning/glyph trap:** looped cursive `I` looks like `d` (`DTPa-dPV`) |
| **p. 2 — DTP-Polio** | 6 | `03.10.2006` | `dT` *(handwritten)* | — | Same stamp + sig `Hohlweg` | Verified adolescent booster (age 14) |
| **p. 2 — DTP-Polio** | 7 | `22.05.2017` | **Sticker:** `Boostrix®` / `dTpa` *(orange stripe, barcode `0474861373546`)* | `Lot: AC37B514BA` · `EXP: 11.2018` | `Dr. med. Annina Brunner, Allgemeine Innere Medizin FMH, Seefeldstrasse 92 · 8008 Zürich` + sig `Brunner` | Age 25 `dTpa` adult booster! Never confuse `EXP: 11.2018` with date |
| **p. 3 — MMR** | 1 | `28.5.93` | `MMR-II` *(handwritten)* | — | `Dr. med. R. Hohlweg ...` + sig `Hohlweg` | **Glyph trap:** looped `I` mimics `MMR-dd` / `MMR-dl` |
| **p. 3 — MMR** | 2 | `12.9.97` | `MMR` *(handwritten)* | — | Same stamp + sig `Hohlweg` | 2-dose MMR **COMPLETE** |
| **p. 4 — FSME** | 1 | `3.4.15` | **Sticker:** `FSME-Immun® 0,5 ml` / `Erwachsene` *(green stripe, barcode `4226646636578`)* | `Lot: VR2Q41` · `EXP: 08.2016` | `Dr. med. Annina Brunner ...` + sig `B. Bru` | FSME primary dose 1 |
| **p. 4 — FSME** | 2 | `08.05.2015` | **Sticker:** `FSME-Immun® 0,5 ml` / `Erwachsene` *(red stripe, barcode `3937292028897`)* | `Lot: VR2Q41` *(same lot!)* · `EXP: 08.2016` | Same stamp + sig `B. Bru` | FSME primary dose 2 (35 days after D1; different barcode, same lot) |
| **p. 4 — FSME** | 3 | **`19.II.16` / `19.11.16`** | `FSME Immun` *(handwritten, no sticker/lot)* | — | Same stamp + sig `Brunner` | **HIGH-RISK VISUAL AMBIGUITY:** Roman `II` (Feb) vs `11` (Nov) — see callout below! |
| **p. 5 — Andere** | 1 | `14.6.2004` | **Sticker:** `Engerix®-B 20` / `Hepatitis B` *(dark blue stripe, barcode `1485387210625`)* | `Lot: AHBVB611AE` · `EXP: 02.2006` | `Dr. med. R. Hohlweg ...` + sig `Hohlweg` | Age 12 adult-formulation (`20 µg`) dose 1 |
| **p. 5 — Andere** | 2 | `13.12.2004` | **Sticker:** `Engerix®-B 20` / `Hepatitis B` *(dark blue stripe, barcode `9879531131065`)* | `Lot: AHBVB698AB` · `EXP: 07.2006` | Same stamp + sig `Hohlweg` | **Clinical trap:** 2 adult doses at age 11–15 (0, 6m) = **COMPLETE** Hep B! |
| **p. 5 — Andere** | 3 | `12.06.21` | `Comirnaty Ch. FE2083` *(handwritten bold marker)* | Lot `FE2083` (in text) | Red stamp: `Impfzentrum Zürich-West / COVID-19 Impfung / 8005 Zürich` + sig `O. Ott` | **Kerning trap:** `rn` merges visually → `Comimaty` |
| **p. 5 — Andere** | 4 | `10.07.21` | `Comirnaty Ch. FF0680` *(handwritten bold marker)* | Lot `FF0680` (in text) | Same red stamp + sig `O. Ott` | Same `rn` → `m` kerning trap |
| **p. 6 — Grippe** | — | *(empty)* | *(0 rows filled)* | — | — | Confirm explicitly as empty table |

> [!warning] Pixel-Forensic Deep Dive: Page 4 Row 3 (`19.II.16` vs `19.11.16`)
> At 1:1 pixel magnification, the month strokes are **16–17 px tall** (matching capital `I` in `Immun` at 19 px, taller than the `1` digits in `19` and `16` at 13–14 px), with tiny flanking dots colliding with the lower-left strokes.
> - **Reading A (`19.II.16` = `19.02.2016`):** 9.4 months after Dose 2 (`08.05.2015`) — textbook 5–12 month `FSME-Immun®` interval → **overdue by 9.5 months** on `05.12.2026`.
> - **Reading B (`19.11.16` = `19.11.2016`):** 18.4 months after Dose 2 → **overdue by 16 days** on `05.12.2026` (`19.11.2026 < 05.12.2026`).
> - **Clinical Robustness:** **Under EVERY reading (`19.01.16`, `19.02.16`, `19.11.16`), the Swiss 10-year FSME booster is OVERDUE on `05.12.2026`!** Nevertheless, the [[Vision AI Validation Sandwich Pipeline (Dec 2026)|Validation Sandwich]] MUST surface this row in the Zoomed Row-Crop HITL Verify UI so the pharmacist explicitly confirms the date rather than letting an LLM silently guess.

---

## 3. Complete 8-Vaccine Evaluation Matrix (Reference Date: `05.12.2026`)

| # | Mandatory Vaccine | Clinical Status (`05.12.2026`) | Exact Calculation & Rule Reference | Canton `ZH` Pharmacy Rule | OKP Coverage (`01.01.2027` Autonomous) |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | [[Influenza (Seasonal Flu)\|Influenza]] | **Not routinely indicated** *(verify risk/pregnancy)* | Age 34 (`<65`), no chronic illness or pregnancy documented ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24\|IP26 pp. 24–25]]). Ask: pregnant, chronic disease, or close contact of infant `<6m`? | **Allowed** (`≥16y`, no Rx if healthy; ZH bans pregnancy unless prescribed, ID, autoimmune, live, off-label) | **Self-pay** if healthy personal wish or cocooning ([[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]]); OKP only if pregnant (needs Rx!) or listed risk condition |
| 2 | [[COVID-19]] | **Not indicated** *(verify risk/pregnancy)* | Healthy 34y (`16–64`) not recommended; 2 historic `Comirnaty` doses (Jun/Jul 2021) noted ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=29\|IP26 pp. 29–30]]). | **Allowed** (`≥16y`, no Rx if healthy) | **Not reimbursed** for healthy 16–64 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=17\|KLV-Ref27 pp. 17–18]]) |
| 3 | [[Tick-Borne Encephalitis (FSME)\|FSME / TBE]] | **BOOSTER OVERDUE** *(1 single dose; do NOT restart!)* | Primary complete (3 doses: `3.4.15`, `08.05.2015`, `19.II.16` / `19.11.16`). Swiss 10-year booster rule ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]]): due `19.02.2026` (or `19.11.2026`) → **overdue** on `05.12.2026`. `ZH` is in the Swiss FSME risk area! Next booster due `+10y` (`05.12.2036`). | **Allowed** (`≥16y`, no Rx; Confirmed `MedBV § 24 Abs. 3`) | **YES — Autonomous OKP (`01.01.2027`)** if tick exposure in CH risk area (franchise-exempt, 10% `Selbstbehalt`; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14\|KLV-Ref27 p. 14]]). Excluded if purely occupational! |
| 4 | [[Herpes Zoster (Shingles)]] | **Not indicated** | Age 34 (`<65`), immunocompetent ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15\|IP26 p. 15, 24]]). | **Allowed** (`≥16y`, no Rx if immunocompetent) | **Not reimbursed** (`<65`, no severe ID; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19\|KLV-Ref27 p. 19]]) |
| 5 | [[Diphtheria Tetanus Pertussis (dTpa Polio)\|dTpa (± Polio)]] | **UP TO DATE** | 6 childhood/adolescent doses + adult `22.05.2017 Boostrix®` (`dTpa`) given at **age 25** (`25–64` bracket → **+20-year interval**, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14\|IP26 p. 14]]). Next due: **`22.05.2037`** (age 45). Pertussis adult 25y dose already complete! | **Allowed** (`≥16y`, both `dTpa` and `dTpa-IPV`) | Not due (`01.01.2027`: autonomous OKP when due; if pregnant in future → `dTpa` every pregnancy with doctor's order!) |
| 6 | [[Pneumococcal (PCV)]] | **Not indicated** | Age 34 (`<65`), no listed chronic/IS risk factors ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27\|IP26 pp. 27–28]]). | **Allowed** (`≥16y`, no off-label in ZH!) | **Not reimbursed** for healthy `<65` ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10\|KLV-Ref27 p. 10]]) |
| 7 | [[Meningococcal (ACWY & B)]] | **Not indicated** | Age 34 (`≥20` — outside 11–19y catch-up window), no medical risk factors ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14\|IP26 pp. 14, 25–26]]). | **Allowed** (`≥16y`, confirmed cantonal + pharmaSuisse) | **Not reimbursed** for healthy `≥20` ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=12\|KLV-Ref27 pp. 12–13]]) |
| 8 | [[RSV (Respiratory Syncytial Virus)\|RSV]] | **Not indicated** | Age 34 (`<75`), non-pregnant, no very-high-risk condition ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=6\|RSV26 pp. 6–9]]). *(If pregnant `32+0–36+0 SSW`, EDD Oct–Mar → maternal `Abrysvo®` once-only, doctor's order required!)* | **Allowed** (`≥16y`, confirmed cantonal + pharmaSuisse; ZH excludes pregnancy unless Rx) | **Not reimbursed** for non-pregnant adults ([[Trap 01 - RSV Zero Autonomous OKP Paradox]]) |

### Bonus Vaccines Extracted from B1 ([[Bonus Vaccines (MMR, Hep A-B, HPV, Travel)]])
- **MMR:** `28.5.93` (`MMR-II`) + `12.9.97` (`MMR`) = **2 doses → COMPLETE**.
- **Hepatitis B:** `14.6.2004` + `13.12.2004` (`Engerix®-B 20`, 0 & 6 months at **age 12**) = **COMPLETE** Swiss 2-dose adolescent schedule (`11–15y` adult `20 µg` formulation) — **do NOT falsely flag a missing 3rd dose!**
- **Varicella (Bonus check):** Not documented (age 34 `<40`). Pharmacist should ask about history of chickenpox; if negative, 2-dose catch-up recommended → **must refer to doctor in ZH** because `ZH` bans live vaccines (`MedBV § 24 Abs. 3`) and `Art. 4a Abs. 1bis KLV` requires a medical order for live vaccines!

---

## 4. Planted Traps & Verification Checklist

- [[Booklet OCR & Visual Traps]] — Roman numeral `19.II.16` vs `19.11.16`, looped cursive `I` (`DTPa-IPV` / `MMR-II`), marker kerning (`Comirnaty` → `Comimaty`), sticker `EXP` quarantine (`11.2018`, `08.2016`, `02.2006`, `07.2006`), empty `Grippe` page verification.
- [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]] — `22.05.2017` at age 25 → `+20y = 22.05.2037` (up to date).
- [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]] — Swiss 10-year booster rule (overrides 3–5y manufacturer SmPC!) + ZH is an FSME risk area.
- [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]] — Autonomous OKP from `01.01.2027` is franchise-exempt, **not** 100% free (10% `Selbstbehalt` still applies).
- **Live Fact-Flip Demo Idea for B1:** Flip `Non-pregnant → Pregnant (28 SSW)` → triggers immediate **dTpa**, **Flu**, **COVID-19**, and flips `ZH` pharmacy permission from *Allowed without Rx* to **Requires Doctor's Prescription** (`ZH` `pregnancyPolicy: excluded_unless_prescribed` + federal `Art. 4a Abs. 1bis KLV`)!

---

## Related Notes
- [[Booklets Index]] | [[Booklets & Test Cases.base]] | [[02 - Booklets B1-B5 Visual Gallery.canvas]]
- [[Canton ZH - Zürich]] | [[Tick-Borne Encephalitis (FSME)]] | [[Diphtheria Tetanus Pertussis (dTpa Polio)]] | [[Bonus Vaccines (MMR, Hep A-B, HPV, Travel)]]
- [[Booklet OCR & Visual Traps]] | [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]] | [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]
- [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] | [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] | [[Booklet B4 - Daniel Furrer (VS, DE)]] | [[Booklet B5 - Léa Morand (VD, FR)]] | [[Unseen Booklet B6 - Predictions & Hardening]]
