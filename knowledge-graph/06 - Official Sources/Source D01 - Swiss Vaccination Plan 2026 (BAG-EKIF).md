---
type: source
source_id: "D01"
publisher: "BAG / EKIF"
doc_type: "Official recommendation (PDF, 50 p.)"
language: "DE"
version_date: "Stand Februar 2026"
retrieved_on: "02.12.2026"
authority_rank: "1 - Binding Official Primary (Clinical)"
source_url: "https://www.bag.admin.ch/dam/de/sd-web/Oj0BSN-w-Ggs/Schweizerischer%20Impfplan_2026_DE_Web_final%20(3).pdf"
aliases:
  - "D01"
  - "IP26"
  - "Schweizerischer Impfplan 2026"
  - "Swiss Vaccination Plan 2026"
  - "Plan de vaccination suisse 2026"
  - "Piano di vaccinazione svizzero 2026"
tags:
  - gsk/source
  - source/official-pdf
  - layer/clinical
---

# Source D01 — Schweizerischer Impfplan 2026 (`BAG / EKIF`)

> [!info] Forensic Document Metadata (`04_Sources_metadata.xlsx` — Row `D01`)
> - **Attached PDF:** [[BAG_Schweizerischer_Impfplan_2026_DE.pdf]] (`50 pages`, `982,758 bytes`)
> - **SHA-256 Fingerprint:** `2b1612b9f2f6e5b9b44fe216869ecec4ce032b9da475c28f6ddba4326698287a`
> - **Publisher / Author:** Bundesamt für Gesundheit (`BAG`) & Eidgenössische Kommission für Impffragen (`EKIF`)
> - **Version / Stand:** `Stand Februar 2026` | **Frozen / Retrieved On:** `02.12.2026`
> - **Original Official URL:** https://www.bag.admin.ch/dam/de/sd-web/Oj0BSN-w-Ggs/Schweizerischer%20Impfplan_2026_DE_Web_final%20(3).pdf
> - **Role in 3-Layer Architecture:** **Layer 1 (Clinical Truth)** — defines *who* should get *which* vaccine, *when*, *how many doses*, booster intervals, catch-up rules, risk groups, co-administration, and technical rules.

> [!warning] Two Critical Scope Caveats Inside D01!
> 1. **Zero Cost-Reimbursement Rules in Impfplan 2026 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=1|p. 1]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=7|p. 7]]):** Since `01.01.2026`, the Impfplan explicitly removed all OKP reimbursement specifications — OKP cost coverage is governed SOLELY by [[Source D02 - KLV Art 12a Reference Document 2027|D02 (KLV-Ref27)]]!
> 2. **RSV Adult Section Superseded by Sept 2026 Update ([[Source D05 - BAG Bulletin 2026 RSV Recommendation|D05]]):** `D01` (`Stand Feb 2026`, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=1|pp. 1–2]]) references the older `"60–74"` adult RSV framing; **[[Source D05 - BAG Bulletin 2026 RSV Recommendation|D05 (29.09.2026)]]** supersedes it with the **3-tier system (`≥75` all · `65–74` High Risk · `18–64` Very High Risk)** ([[Trap 02 - RSV Sept 2026 Three-Tier Update]])!

---

## Complete Clickable PDF Page Index (All 50 Pages Mapped to Rules & Traps)

| PDF Page(s) | Exact Chapter / Table in `D01` | Key Clinical Rules & Jury Traps Anchored Here |
| :--- | :--- | :--- |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=1\|pp. 1–2]] | **Cover & Neuerungen 2026** | Removal of OKP cost text (points to `D02`); PCV21 adult update (`PCV15` no longer recommended once PCV21 SL-listed); maternal RSV summary (`≥18`, `32–36 SSW`, once-only). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=3\|pp. 3–5]] | **Inhaltsverzeichnis, Tabellen & Abkürzungen** | Full document navigation & official Swiss vaccine abbreviations. |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=6\|pp. 6–7]] | **Tabelle 1: Synopsis Impfplan 2026 + Footnotes (`Fn. 7, 13, 16, 17, 18`)** | Master schedule + **Fn. 13 (`pure dT` stockout + 10y dT for immunodeficient 25–64)** + **Fn. 16 (post-PCV15 = PCV21 only!)** + **Fn. 17 (`Shingrix`)** + **Fn. 18 (High-Dose Flu `≥75` / `65–74` w/ risk)**. |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=9\|pp. 9–10]] | **Kap. 1.1.a — Maternal RSV & Infant mAb (`Abb. 1`)** | Maternal `Abrysvo®` (`32–36 SSW`, EDD Oct–Mar, **once-only**); infant mAb if `<14d` pre-birth or `<37+0 SSW` ([[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]]). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=14\|p. 14]] | **Kap. 1.3.d & 1.4 — Adolescents (MenACWY/B, HPV) & Adults `16–64y`** | MenACWY (1 dose) + MenB (2 doses, min 1m) `11–15y` & catch-up `16–19y`; 2-dose HPV `<15y` ([[Booklet B5 - Léa Morand (VD, FR)\|B5]]); `dTpa` at age 25 (`≥2y` after prior T), `dT` q20y `25–64`. |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15\|pp. 15–16]] | **Kap. 1.5 — Adults `≥ 65y` (`dT`, `HZ`, `Flu`, `PCV`, `COVID-19`)** | **VERBATIM `dT` Age-at-Last-Shot Rule** (*given `<65` → `+20y`!*, [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]]); `Shingrix®` `≥65` (0, 2m; `≥2m` post-`Zostavax®`); High-Dose Flu; PCV20/PCV21 (`≥12m` post-PPV23; post-PCV15 = PCV21 only); COVID-19 (`≥6m` interval!). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=18\|pp. 18–19]] | **Kap. 2.1 — Tabelle 2: Unvaccinated Catch-Up (Children & Adults)** | Adult catch-up schedules (`dT-IPV` 0, 2, 8m; MenACWY/B `16–19y`; MMR `<1964` exempt; Hep B 2-dose adult `20 µg` at `11–15y` — [[Booklet B1 - Laura Meier (ZH, DE)\|B1]]!). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=21\|p. 21]] | **Kap. 2.3 — Tabelle 4: Incomplete `dT(pa)-IPV` Adult Catch-Up** | Decision matrix by age at 1st dose (`<1y`, `1–6y`, `>6y`), total prior **Tetanus** doses (`Fn. 4`), never restart interrupted series, age-at-shot booster rule. |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|p. 22]] | **Kap. 3.1.a — FSME (TBE)** | **ALL of Switzerland EXCEPT Canton Ticino (`TI`)** is FSME risk area! Primary 3 doses (`0, 1, 6–12m`; accelerated `0, 14d`); **Swiss 10-year booster** (overrides 3–5y SmPC; [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24\|pp. 24–25]] | **Kap. 3.1.d–e — Herpes Zoster Risk Tiers & Influenza Risk/Contacts** | HZ `≥50y` (0, 2m) & `≥18y` severe ID (0, 1–2m, **min 1m**; [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]]); Flu risk groups (`BMI ≥40`, pregnant any trimester + **≤4w postpartum**; close contacts → [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]]). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|pp. 25–26]] | **Kap. 3.1.f–g — Meningococcal & Pertussis Special Indications** | MenACWY risk = **2 doses** + q5y; `Bexsero®` **off-label `≥25y`**; **NO MenB PEP for single case** (conflicts with `D02 p. 13`! [[Trap 11 - Meningococcal Quadruple Trap]]). Pertussis every pregnancy (`13–26 SSW`) + cocooning (`<6m` infant contact, `≥10y`, min `4w` post-T). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26\|pp. 26–28]] | **Kap. 3.1.h — Pneumococcal (`PCV`) Risk Groups & Serotype Expansion** | Organ cutoffs (`HF ≥NYHA III/IV`, `COPD ≥GOLD 3`, **`CKD ≥Stage 4 (<30)`** — conflicts with `D02 p. 11` Stage 3! [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]); SOT 2 doses, HSCT 4 doses, HIV CD4 `<200` 2 doses; `PCV20` off-label `18–64`; post-PCV15 = **PCV21 ONLY**. |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=29\|pp. 29–30]] | **Kap. 3.1.k — SARS-CoV-2 (`COVID-19`) Risk Groups & HSCT `3+1`** | `2nd/3rd` trimester pregnancy; Trisomy 21; `BMI ≥35`, `CKD <60`, `COPD GOLD II–IV`, `NYHA II–IV + NT-ProBNP >125`, `HbA1c ≥8%`; **`≥6m` min interval**; **post-HSCT `3+1` doses** ([[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]]). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=32\|pp. 32–36]] | **Kap. 3.2 — Tabelle 5 (Chronic Conditions), Pregnancy & Breastfeeding** | Trimester matrix; **p. 35 Breastfeeding safe for ALL 8 mandatory vaccines** (only Yellow Fever restricted `<6–9m`; [[Co-Administration, Pregnancy & Technical Rules]]). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=37\|pp. 37–39]] | **Tabelle 8 — Occupational & Travel Exposure (BiG / HCW)** | HCWs, lab staff, military recruits (`ACWY + MenB`), occupational employer-pay rules (`UVG/VUV/SAMV`). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=42\|p. 42]] | **Tabelle 10 — Wound Tetanus Prophylaxis** | Clean vs dirty wound intervals (`5/10y` vs `10/20y`), **`Anti-T-IgG`** triggers (`<3` doses, unknown status, or humoral ID/IS regardless of doses; [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]). |
| [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=43\|pp. 43–45]] | **Kap. 5 — Co-Admin, Anticoagulation IM, Contraindications, ElViS & Tab. 11** | Same-day inactivated co-admin (`≥2.5 cm`); **Anticoagulation ALWAYS IM (`25G` deltoid, no aspiration, `≥2 min` firm pressure)** overriding SmPC! Swissmedic `ElViS` reporting (`15d / 60d`); **p. 45 Tab. 11** anti-tetanus serology thresholds (`<100` / `≥100` / `≥1000 IU/l`). |

---

## Known Inter-Document Conflicts Anchored in `D01`
1. **Pneumococcal CKD Cutoff ([[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]):** `D01 p. 27` specifies **`Stage 4 (GFR < 30 ml/min)`**, whereas [[Source D02 - KLV Art 12a Reference Document 2027|D02 p. 11]] reimburses **`ab Stadium 3 (GFR < 60 ml/min)`**!
2. **MenB Single-Case PEP ([[Trap 11 - Meningococcal Quadruple Trap]]):** `D01 p. 25` states **NO `4CMenB`** for contacts of a single MenB case, whereas [[Source D02 - KLV Art 12a Reference Document 2027|D02 p. 13]] lists *"(mit Einzelfall oder bei Häufungen und Ausbrüchen)"*.
3. **FSME Optional 4th Primary Dose for Immunodeficient Patients ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]):** Absent from `D01 p. 22`, explicitly reimbursed in [[Source D02 - KLV Art 12a Reference Document 2027|D02 p. 14]]!
4. **RSV Adult Risk Tiers ([[Trap 02 - RSV Sept 2026 Three-Tier Update]]):** `D01 pp. 1–2` (`Feb 2026`) is superseded by [[Source D05 - BAG Bulletin 2026 RSV Recommendation|D05 (`29.09.2026`)]] (`18–64` Very High / `65–74` High / `≥75` All)!
5. **Minor BAG Typo (`p. 43`):** Shingrix co-admin sentence reads *"anderen inaktivierten Lebendimpfstoffen"* — clearly meaning *"inaktivierten [oder] Lebendimpfstoffen"*.

---

## Related Notes
- [[Official Sources Index]] | [[Official Sources Catalog.base]] | [[Vaccines Index]]
- [[Source D02 - KLV Art 12a Reference Document 2027]] | [[Source D03 - BAG Commentary KLV Amendments 2026-2027]] | [[Source D05 - BAG Bulletin 2026 RSV Recommendation]] | [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)]]
- [[Co-Administration, Pregnancy & Technical Rules]] | [[Epistemic Provenance & Conflict Handling]] | [[Jury Traps Index]]
