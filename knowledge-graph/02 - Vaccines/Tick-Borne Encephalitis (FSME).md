---
type: vaccine
vaccine_id: fsme
mandatory: true
vaccine_type: "Inactivated Whole-Virus (Non-live)"
aliases:
  - FSME
  - TBE
  - Tick-Borne Encephalitis
  - Frühsommer-Meningoenzephalitis
  - Zeckenimpfung
  - Encéphalite à tiques
  - MEVE
  - Encefalite da zecche
cantons_allowed: 26
cantons_followup: 0
cantons_blocked: 0
okp_2027_autonomous: "Yes (≥16y exposed, whole CH except TI)"
okp_has_gap: true
schedule_summary: "3 doses (0, 1, 6–12m; rapid 0, 14d, 6–12m), booster q10y"
klv_article: "Art. 12a Abs. 1 Bst. k KLV"
tags:
  - gsk/vaccine
  - vaccine/mandatory
  - okp/gap
  - vaccine/regional-risk
---

# Tick-Borne Encephalitis (FSME)

> [!info] 3-Layer Swiss Decision Summary (Adults ≥ 16 Years)
> - **Layer 1 — Clinical (BAG/EKIF 2026):** Recommended for all adults & children (generally `≥ 3y`, individually `1–2y`) who **live in or temporarily stay in an FSME risk area** AND have tick exposure. **ALL of Switzerland EXCEPT [[Canton TI - Ticino]] is an FSME risk area** ([[Canton GE - Genève]] IS a risk area since 2024!). Primary series = **3 doses** (`0, 1, 6–12 months`; accelerated D1–D2 `14 days` possible), followed by **1 booster every 10 years** (Swiss 10-year rule overrides 3–5-year SmPC!). Incomplete series: **"Jede Impfung zählt"** — never restart!
> - **Layer 2 — OKP Reimbursement (`Art. 12a Abs. 1 Bst. k KLV`, from `01.01.2027`):** Reimbursed (franchise-exempt since `01.01.2026`, **10% `Selbstbehalt` still applies**) for persons living in OR **temporarily staying in** a Swiss risk area (**explicitly includes Ticino residents visiting other Swiss cantons!**). **Hidden KLV gem:** [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]] explicitly reimburses a **4th primary dose for immunodeficient persons** (*not mentioned in Impfplan 2026 p. 22*!). **Gaps:** occupational exposure (foresters/farmers) and travel-only outside Switzerland are **excluded from OKP**.
> - **Layer 3 — Pharmacy & Cantons (`01.01.2027`):** Permitted in **26/26 cantons** (`26 Allowed · 0 Follow-up · 0 Blocked`). Healthy exposed adults ≥ 16y can receive **both primary doses (1–3) and 10-year boosters** autonomously under OKP from `01.01.2027`. **Medical order (`Art. 4a Abs. 1bis KLV`) required** for pregnancy, immunodeficiency (incl. the optional 4th primary dose), or unknown status without vaccination card.

---

## Layer 1: Clinical Rules & Exact Date Calculation Formula

Grounded in [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|Impfplan 2026 p. 22 Kap. 3.1.a]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=37|p. 37 Tab. 8]]) and [[Source D02 - KLV Art 12a Reference Document 2027]] ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]]).

> [!danger] Geographic Rule — ONLY Ticino Is Outside the Swiss FSME Risk Area!
> Verbatim from [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|Impfplan 2026 p. 22]] & [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]]:
> > *"Die ganze Schweiz, mit Ausnahme des Kantons Tessin, gilt als FSME-Risikogebiet. Die Impfung ist aber auch indiziert bei Personen aus dem Kanton Tessin, die sich zeitweise in einem Risikogebiet aufhalten."*
>
> - **[[Canton GE - Genève]] IS an FSME risk area (since 2024)!** Never use stale pre-2024 training data excluding Geneva.
> - **Two-Canton Model Required:** Always distinguish **`Pharmacy Canton`** from **`Residence / Exposure Canton`**! A Ticino resident hiking in Graubünden, Bern, or Zürich **IS clinically indicated AND OKP-reimbursed** even if vaccinated at a Ticino pharmacy! Conversely, vaccination is unnecessary for persons with **zero outdoor tick exposure** (*"Eine Impfung erübrigt sich für Personen, welche kein Expositionsrisiko haben"*, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22|Impfplan 2026 p. 22]]).

### Schedules & Swiss-Specific Rules

| Phase | Standard Schedule | Rapid / Accelerated Option | Special Clinical Rules |
| :--- | :--- | :--- | :--- |
| **Primary Series (3 doses)** | **M0, M1** (1–3m), **M6–12** (D2–D3 per product SmPC) | **D0, D14, M6–12** (D1–D2 shortened to **14 days** for both Swiss vaccines, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|Impfplan 2026 p. 22]]) | Brand interchange (e.g., `Encepur®` → `FSME-Immun®`, as in [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]) is valid. Not for post-exposure prophylaxis; does **not** protect against Lyme borreliosis. |
| **Immunodeficient Primary** | **3 doses + optional 4th primary dose** | Doctor determines timing | **Hidden KLV gem:** [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14\|KLV-Ref27 p. 14]] explicitly reimburses `"bei immundefizienten Personen ggf. eine 4. Dosis"` — absent from Impfplan p. 22! |
| **Incomplete Series ("Jede Impfung zählt")** | Give **missing dose(s) only** — **NEVER restart** | — | Example: [[Booklet B4 - Daniel Furrer (VS, DE)]] received 2 doses (`02.04.2020`, `04.05.2020`) → needs **ONLY 1 catch-up dose (Dose 3)** now, NOT a restart! |
| **Routine Boosters** | **1 dose every 10 years** | — | **Swiss 10-year rule applies at ALL ages (even ≥ 60y!)** — explicitly overrides manufacturer SmPC / German-Austrian 3–5-year intervals ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|Impfplan 2026 p. 22]]). |

### Exact Date Calculation Formula
```text
exposure_eligible = (residence_canton != "TI" OR stays_in_ch_risk_canton) AND has_tick_exposure

IF count(valid_fsme_doses) == 0:
    status = DUE_PRIMARY_DOSE_1 (3-dose schedule: 0, 1m [or 14d rapid], 6–12m)
ELSE IF count(valid_fsme_doses) == 1:
    due_date = add_months(dose_1_date, 1)  # or +14d rapid
    status = DUE_PRIMARY_DOSE_2 if today >= due_date else UPCOMING
ELSE IF count(valid_fsme_doses) == 2:
    due_date = add_months(dose_2_date, 5)  # 5–12m per SmPC; if >12m elapsed, DO NOT RESTART -> give Dose 3 now!
    status = DUE_PRIMARY_DOSE_3 if today >= due_date else UPCOMING
ELSE (count >= 3, primary complete):
    next_booster_date = add_years(last_fsme_dose_date, 10)  # Swiss 10-year rule!
    status = DUE_BOOSTER if today >= next_booster_date else UP_TO_DATE
```

> [!example]- Booklet Verification Across B1, B2, B3, B4, B5 (Reference Date `05.12.2026`)
> - **[[Booklet B1 - Laura Meier (ZH, DE)]]:** 3 primary doses (`3.4.15`, `08.05.2015`, **`19.II.16` / `19.11.16`** Roman-numeral OCR trap!). Regardless of whether Dose 3 was `19.02.2016` or `19.11.2016`, `last_dose + 10 years` has already passed by `05.12.2026` → **1 single 10-year booster DUE NOW!**
> - **[[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]:** 3 primary (`Encepur®` 1999–2000) + 1 booster (`FSME-Immun®` `20.05.2008`). Over 18 years elapsed → **1 single booster DUE NOW** (never restart!).
> - **[[Booklet B4 - Daniel Furrer (VS, DE)]]:** Only **2 doses** (`02.04.2020`, `04.05.2020`) → **incomplete primary series!** Give **Dose 3 now** (completes priming; next booster +10y after Dose 3).
> - **[[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] & [[Booklet B5 - Léa Morand (VD, FR)]]:** `0` documented doses, both reside in Swiss risk cantons (`NE`, `VD`) → ask tick exposure; if exposed, **start 3-dose primary series**!

---

## Layer 2: OKP Reimbursement & Gaps (`Art. 12a Abs. 1 Bst. k KLV`, from `01.01.2027`)

Grounded in [[Source D02 - KLV Art 12a Reference Document 2027]] ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2|KLV-Ref27 p. 2]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|p. 14]]).

- **Covered Populations (Franchise-Exempt since `01.01.2026`, 10% `Selbstbehalt` Unchanged):**
  - Persons `≥ 3y` (`≥ 1y` high individual risk) **living in OR temporarily staying in** an FSME risk area (whole Switzerland except Ticino — **explicitly covers Ticino residents visiting risk cantons**).
  - Schedule covered: **3 primary doses** (`+ optional 4th dose if immunodeficient`) + **booster every 10 years**.

> [!warning] 3 Explicit OKP Gaps ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]])
> 1. **Occupational Indication (Foresters, farmers, landscape workers):** **Explicitly excluded** on [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14|KLV-Ref27 p. 14]] (`"Keine Kostenübernahme bei beruflicher Indikation"`) — **employer pays** under UVG/VUV/SAMV!
> 2. **Pure Travel Indication (Abroad only):** A Ticino resident who NEVER visits Swiss risk cantons and vaccinates purely for a hiking trip to Austria/Germany is **excluded under `Art. 12a Abs. 3 KLV`** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2|KLV-Ref27 p. 2]]) → **Self-Pay**.
> 3. **Zero Exposure Risk (e.g., Ticino resident staying strictly in TI):** Neither indicated nor reimbursed by OKP.

---

## Layer 3: Cantonal & Federal Pharmacy Rules

Grounded in [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] & [[Federal 2027 OKP Reform & Art 4a Exceptions]].

- **Cantonal Availability (`26 / 26` Allowed):**
  - **Allowed (`26`):** All 26 Swiss cantons (`26 Allowed · 0 Follow-up · 0 Blocked`, baseline `≥ 16 years`).
  - **Note on [[Canton TI - Ticino]]:** FSME IS allowed in Ticino pharmacies (`2024` circular + pharmaSuisse) — crucial for Ticino residents traveling to other Swiss cantons! However, TI explicitly excludes `< 16y`, pregnant women, and immunocompromised patients.
  - **Provenance caveats:** `pharmaSuisse only` in [[Canton AI - Appenzell Innerrhoden]], [[Canton JU - Jura]], [[Canton NW - Nidwalden]], [[Canton OW - Obwalden]], [[Canton SH - Schaffhausen]], [[Canton VD - Vaud]]. Older primary text (`2020/2021/2024`) in [[Canton GL - Glarus]], [[Canton SG - St. Gallen]], [[Canton TI - Ticino]].
- **Federal `Art. 4a Abs. 1bis KLV` Medical-Order Triggers (from `01.01.2027`):**
  - **Autonomous OKP:** Healthy exposed adults `≥ 16y` — **both primary series (Doses 1–3) AND 10-year boosters**! (Unlike `dTpa/IPV`, FSME primary immunization is NOT in the Art. 4a Abs. 1bis catch-up exclusion list!)
  - **Doctor's order required:** **Immunodeficiency** (especially for the KLV-covered **4th primary dose**!), **pregnancy**, and **unknown vaccination status without vaccination card** ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 pp. 3–4]]).

---

## Booklet Brand Names Mapped Internally (CH VACD — Never Output to Patient!)

> [!danger] Strict Brand Neutrality (`HMG Art. 32 Abs. 2 Bst. a` & `VITH Art. 3`)
> Output ONLY generic *"tick-borne encephalitis (TBE / FSME) vaccine"*. Internal OCR lookup table via [[CH VACD Brand Dictionary & Neutrality Linter]]:

| Internal Booklet Brand / Sticker | Normalized Class | Seen in GSK Booklets / Notes |
| :--- | :--- | :--- |
| `FSME-Immun® 0,5 ml` / `FSME Immun` | `FSME_ADULT` | [[Booklet B1 - Laura Meier (ZH, DE)]] (p. 4, 3 doses incl. `19.II.16`), [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] (p. 3 booster) |
| `Encepur® N` / `Encepur` | `FSME_ADULT` | [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] (p. 3 primary), [[Booklet B4 - Daniel Furrer (VS, DE)]] (p. 3 incomplete 2/3 doses) |
| `TicoVac®` / `FSME-Immun® Junior` | `FSME_ADULT` / `FSME_PED` | International/pediatric CH VACD aliases (foreign EU booklets often show `TicoVac®`) |

---

## Related Notes
- [[Vaccines Index]] · [[8 Mandatory Vaccines.base]] · [[26 Cantons Matrix.base]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Co-Administration, Pregnancy & Technical Rules]]
- Cantonal Highlights: [[Canton TI - Ticino]] · [[Canton GE - Genève]]
- Traps: [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]] · [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]] · [[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]] · [[Booklet OCR & Visual Traps]]
- Booklets: [[Booklet B1 - Laura Meier (ZH, DE)]] · [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] · [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] · [[Booklet B4 - Daniel Furrer (VS, DE)]] · [[Booklet B5 - Léa Morand (VD, FR)]]
- Sources: [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] · [[Source D02 - KLV Art 12a Reference Document 2027]] · [[Source D03 - BAG Commentary KLV Amendments 2026-2027]] · [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
