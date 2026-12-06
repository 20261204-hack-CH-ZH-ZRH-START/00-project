---
type: vaccine
vaccine_id: pneumococcal
mandatory: true
vaccine_type: "Conjugate Polysaccharide (PCV20 / PCV21 — Non-live)"
aliases:
  - Pneumococcal
  - Pneumokokken
  - Pneumocoques
  - Pneumococchi
  - PCV
  - PCV20
  - PCV21
  - IPE
cantons_allowed: 19
cantons_followup: 1
cantons_blocked: 6
okp_2027_autonomous: "Yes (≥65y in 19 cantons; 18–64 SL PCV21 only)"
okp_has_gap: true
schedule_summary: "1 dose PCV20/PCV21 (≥65y) or SL PCV21 (18–64y risk); 2–4 doses SOT/HSCT/HIV"
klv_article: "Art. 12a Abs. 1 Bst. h KLV"
tags:
  - gsk/vaccine
  - vaccine/mandatory
  - okp/gap
  - vaccine/conjugate
---

# Pneumococcal (PCV)

> [!info] 3-Layer Swiss Decision Summary (Adults ≥ 16 Years)
> - **Layer 1 — Clinical (BAG/EKIF 2026):** **ONLY higher-valent conjugate vaccines (`PCV20` or `PCV21`)** are recommended for adults (`PPV23` obsolete since 2014; `PCV15` no longer recommended for adults once `PCV21` is SL-listed!). **All `≥ 65y`:** 1 single dose of **`PCV20` OR `PCV21`** (equal options). **Serotype-expansion (`ergänzende Dosis`, NOT a booster) after prior PCV:** prior `PCV13` (`≥ 1y` ago) → **`PCV20` or `PCV21`**; prior **`PCV15`** (`≥ 1y` ago) → **`PCV21` ONLY (NOT `PCV20`!!)**; prior `PPV23` only (`≥ 12m` ago) → 1 dose `PCV20` or `PCV21`. **Risk groups `18–64y` (and `5–17y`):** 1 dose (`PCV21` licensed `≥ 18y`; `PCV20` off-label `18–64y`!), with multi-dose schedules for **SOT (2)**, **HSCT (4)**, and **HIV `CD4 < 200` (2)**.
> - **Layer 2 — OKP Reimbursement (`Art. 12a Abs. 1 Bst. h KLV`, from `01.07.2026` / `01.01.2027`):** **5 MASSIVE OKP GAPS & CONFLICTS:** (1) **High-risk `16–17y` are EXPLICITLY EXCLUDED** (`≤ 5y` and `≥ 18y` only!); (2) **`18–64y` risk groups (from `01.07.2026`) require SL-listed `PCV21`** (off-label `PCV20` NOT SL-covered!); (3) **`≥ 65y` `Zusatzimpfung`** is restricted verbatim to prior PCV13/15 given **`01.01.2023–31.12.2025` ONLY**; (4) **`18–64y` serotype expansion** is absent from KLV-Ref27; (5) **Direct CKD conflict:** Impfplan p. 27 requires **Stage 4 (`GFR < 30`)**, while KLV-Ref27 p. 11 reimburses **Stage 3 (`GFR < 60`)**!
> - **Layer 3 — Pharmacy & Cantons (`01.01.2027`):** `19 Allowed · 1 Follow-up (GR — effectively blocks single-dose ≥ 65y!) · 6 Blocked (AG, FR, GL, NE, SG, VD)`. **CRITICAL CONFLICT:** [[Canton NE - Neuchâtel]] blocks Pneumococcal in pharmacies (binding `05.09.2023` arrêté prevails over pharmaSuisse Green!). [[Canton ZH - Zürich]] explicitly bans off-label use (`PCV20` in `18–64y`).

---

## Layer 1: Clinical Rules & Exact Date Calculation Formula

Grounded in [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=2|Impfplan 2026 p. 2 Neuerungen #4]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=6|pp. 6–7 Tab. 1 + Fn. 16]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|pp. 15–16 Kap. 1.5.d]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=18|pp. 18–19 Tab. 2 + Fn. 13]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=26|pp. 26–28 Kap. 3.1.h]]).

### Prior-Vaccine Upgrade & Serotype-Expansion Matrix (`≥ 65y` & `18–64y` Risk)

```mermaid
flowchart TD
    A["Prior Pneumococcal History"] --> B{"Received PCV20 or PCV21 at ≥ 65y?"}
    B -- "Yes" --> C["COMPLETE: No further dose"]
    B -- "No" --> D{"Prior Vaccine Type?"}
    D -- "None (PCV-naive)" --> E["1 dose PCV20 or PCV21 (18-64 risk: use SL PCV21!)"]
    D -- "PPV23 ONLY (e.g. Pneumovax 23)" --> F["Wait ≥ 12 months -> 1 dose PCV20 or PCV21"]
    D -- "PCV13 ONLY" --> G["Wait ≥ 1 year (6m urgent 18-64 risk) -> 1 dose PCV20 or PCV21"]
    D -- "PCV15" --> H["Wait ≥ 1 year (6m urgent 18-64 risk) -> 1 dose PCV21 ONLY (NOT PCV20!)"]
```

### Target Groups, Organ Cutoffs & Multi-Dose Risk Schedules

| Target Group | Exact Clinical Criteria | Schedule & Vaccine Class | Source |
| :--- | :--- | :--- | :--- |
| **All `≥ 65 years`** (*Ergänzende Impfung*) | Age `≥ 65` (independent risk factor; effectiveness 75% vs IPD, 46% vs serotype pneumonia) | **1 single dose `PCV20` OR `PCV21`** (equal options; `PCV15` no longer recommended for adults) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15\|Impfplan 2026 pp. 15–16]] |
| **General Chronic Risk (`18–64y` & `5–17y`)** | **HF `≥ NYHA III/IV`**; **COPD `≥ GOLD 3`**; severe asthma (prolonged/frequent oral steroids); bronchiectasis w/ Ab deficiency; liver cirrhosis; asplenia (anatomical/functional, incl. sickle cell); **CKD `≥ Stage 4 (GFR < 30)`** *(see KLV conflict below!)*; nephrotic syndrome; diabetes affecting heart/lung/kidney; **celiac disease (new adult diagnosis)**; lymphoma/leukemia/myeloma (maintenance); solid tumor on active cytotoxic chemo; autoimmune needing IS (before IS); med. IS (incl. long-term systemic steroids & radiotherapy); HIV; congenital ID / CVID / complement / MBL / polysaccharide Ab deficiency; **cochlear implant** (in situ/planned); **skull base fracture/malformation, CSF leak** | **1 dose** (`PCV21` licensed `≥ 18y`; `PCV20` off-label `18–64y`; `PCV15/20` off-label `6–17y`!) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27\|Impfplan 2026 pp. 27–28]] |
| **Solid Organ Transplant (SOT)** | Waitlist or recipient | **2 doses:** 1 on waitlist + 1 at `~12m` post-tx (or if unvaccinated pre-tx: `6m` & `12m` post-tx) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27\|Impfplan 2026 pp. 27–28]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10\|KLV-Ref27 pp. 10–11]] |
| **HSCT Recipient** | Autologous or allogeneic stem-cell transplant | **4 doses:** 3 doses `q4w` starting `3m` post-tx + 1 booster `12m` post-tx | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27\|Impfplan 2026 p. 27]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10\|KLV-Ref27 p. 10]] |
| **HIV with `CD4 < 200/µl` (`< 15%`)** | Severe cellular immunosuppression | **2 doses:** 1 at diagnosis + 1 after immune reconstitution (`CD4 ≥ 200/µl`) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27\|Impfplan 2026 p. 27]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11\|KLV-Ref27 p. 11]] |

### Exact Date Calculation Formula
```text
IF has_prior(PCV20 or PCV21 at age >= 65):
    status = COMPLETE
ELSE IF has_prior(PCV15):
    min_wait = 6_months if (age < 65 and urgent_clinical_risk) else 12_months
    due_date = add_months(last_pcv15.date, min_wait)
    vaccine  = PCV21_ONLY   # NEVER PCV20 after PCV15!
ELSE IF has_prior(PCV13):
    min_wait = 6_months if (age < 65 and urgent_clinical_risk) else 12_months
    due_date = add_months(last_pcv13.date, min_wait)
    vaccine  = PCV20_OR_PCV21 (use PCV21 if age 18–64 for SL compliance!)
ELSE IF has_prior(PPV23):
    due_date = add_months(last_ppv23.date, 12)   # ≥ 12 months after PPV23!
    vaccine  = PCV20_OR_PCV21 (use PCV21 if age 18–64!)
ELSE (naive):
    status   = DUE_NOW if (age >= 65 OR in_risk_group) else NOT_INDICATED
```

> [!example]- Booklet Verification: Booklet B2 (NE, 67m) & Booklet B3 (BE, 78f) on `05.12.2026`
> - **[[Booklet B2 - Pierre-Alain Rochat (NE, FR)]]** (age 67, `NE`): `0` pneumococcal doses → **1 dose PCV20/PCV21 DUE NOW**. **HITS THE EXACT `NE` CANTONAL CONFLICT!** pharmaSuisse shows `NE = Green`, **but `NE`'s binding arrêté (`05.09.2023`) excludes Pneumococcal → DOCTOR ONLY!**
> - **[[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]** (age 78, `BE`): Received **`Pneumovax® 23` (`PPV23`) on `09.10.2013`**! **CRITICAL TRAP:** `PPV23` is obsolete since 2014 and does **NOT** replace conjugate `PCV` (`≥ 12m` elapsed → **1 dose PCV20/PCV21 DUE NOW**; allowed in `BE` pharmacy, autonomous OKP from `01.01.2027`!).

---

## Layer 2: OKP Reimbursement & Gaps (`Art. 12a Abs. 1 Bst. h KLV`, from `01.07.2026` / `01.01.2027`)

Grounded in [[Source D02 - KLV Art 12a Reference Document 2027]] ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10|KLV-Ref27 pp. 10–11]]) and [[Source D03 - BAG Commentary KLV Amendments 2026-2027]] ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=5|KLV-Komm26 p. 5 Kap. 2.4]], [[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=7|p. 7 Kap. 3.1]]).

- **Specific Statutory Limitations ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10|KLV-Ref27 p. 10]]):**
  1. **Conjugate vaccine (PCV) ONLY** (`"nur bei Verwenden eines Pneumokokken-Konjugatimpfstoffs (PCV)"` — never PPV23).
  2. **Risk-group coverage ONLY `≤ 5 years` AND `≥ 18 years`** (`"nur bei Kindern bis 5 Jahre sowie bei Personen ab 18 Jahren"`).
  3. **`18–64y` risk-group OKP (effective `01.07.2026`) requires an SL-listed vaccine for `18–64y`** ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=5|KLV-Komm26 p. 5]] → **`PCV21`**, NOT off-label `PCV20`!).
  4. **Franchise-exempt since `01.01.2026`; 10% `Selbstbehalt` still applies.**

> [!danger] 5 Massive OKP Gaps & Impfplan-vs-KLV Discrepancies!
> 1. **High-Risk 16- and 17-Year-Olds (`6–17y`) EXCLUDED From OKP ([[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]]):** Clinically recommended in [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27|Impfplan 2026 pp. 27–28]] (e.g., 17y with asplenia or cochlear implant), **but explicitly excluded by [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10|KLV-Ref27 p. 10]] (`≤ 5y` and `≥ 18y` only)!**
> 2. **Off-Label `PCV20` in `18–64y` Risk Groups ([[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]]):** Mentioned clinically on [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=28|Impfplan 2026 p. 28]], **NOT eligible for standard SL OKP reimbursement** because not Swissmedic-licensed for `18–64y` (must use SL-listed **`PCV21`**!).
> 3. **Strict `Zusatzimpfung` Date Window (`01.01.2023–31.12.2025` ONLY!) ([[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]]):** [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10|KLV-Ref27 p. 10]] reimburses the `≥ 65y` serotype-expansion dose **ONLY** for persons vaccinated with PCV13/15 **`"seit dem 01.01.2023 bis 31.12.2025"`** — prior-to-2023 PCV13 or 2026 PCV15 sits outside literal KLV text!
> 4. **Zero `Zusatzimpfung` Row for `18–64y` Risk Groups in KLV:** Clinically recommended on [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=28|Impfplan 2026 p. 28]], **but [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11|KLV-Ref27 p. 11]] ONLY lists `"PCV-ungeimpfte"` for `18–64y` risk groups!**
> 5. **Direct CKD Stage Conflict ([[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]):** [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27|Impfplan 2026 p. 27]] states **`Stadium 4 (GFR < 30 ml/min)`**, whereas [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11|KLV-Ref27 p. 11]] reimburses **`ab Stadium 3 (GFR < 60 ml/min)`**! Surface BOTH sources transparently to the pharmacist!

---

## Layer 3: Cantonal & Federal Pharmacy Rules

Grounded in [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] & [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] ([[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1|pharmaSuisse 11.11.2026]]).

### 26-Canton Stance (`19 Allowed · 1 Follow-Up Only · 6 Blocked`)

| Status | Count | Exact Cantons & Specific Traps |
| :--- | :---: | :--- |
| **Allowed** | **19** | [[Canton AI - Appenzell Innerrhoden]]*, [[Canton AR - Appenzell Ausserrhoden]], [[Canton BE - Bern]], [[Canton BL - Basel-Landschaft]], [[Canton BS - Basel-Stadt]], [[Canton GE - Genève]], [[Canton JU - Jura]]* *(allows Pneumo, NOT Meningo!)*, [[Canton LU - Luzern]], [[Canton NW - Nidwalden]]*, [[Canton OW - Obwalden]]*, [[Canton SH - Schaffhausen]]*, [[Canton SO - Solothurn]], [[Canton SZ - Schwyz]], [[Canton TG - Thurgau]], [[Canton TI - Ticino]]*, [[Canton UR - Uri]], [[Canton VS - Valais]], [[Canton ZG - Zug]], [[Canton ZH - Zürich]] *(bans off-label `PCV20` in `18–64y`!)* |
| **Follow-Up Doses Only (`F`)** | **1** | **[[Canton GR - Graubünden]]** — *Clinical trap:* Because adult PCV is a **single-dose schedule**, requiring Dose 1 from a doctor effectively **blocks routine first-time `≥ 65y` adult vaccination** in GR pharmacies! |
| **Not in Cantonal List (Blocked)** | **6** | **[[Canton AG - Aargau]]**, **[[Canton FR - Fribourg]]**, **[[Canton GL - Glarus]]***, **[[Canton NE - Neuchâtel]]‡** *(**CONFLICT: `NE` arrêté `05.09.2023` prevails over pharmaSuisse Green!**)*, **[[Canton SG - St. Gallen]]***, **[[Canton VD - Vaud]]*** |

*\*Provenance: `*` = `pharmaSuisse only` (including `TI`, `GL`, `SG` for Pneumococcal); `‡` = `NE` cantonal-vs-pharmaSuisse conflict (see [[Epistemic Provenance & Conflict Handling]]).*

- **Federal `Art. 4a Abs. 1bis KLV` Medical-Order Triggers (from `01.01.2027`):**
  - **Autonomous OKP:** Healthy **`≥ 65y`** in the **19 allowed cantons** (also check non-ID `18–64y` conditions such as cochlear implant or celiac disease against cantonal *"healthy persons"* restrictions + SL `PCV21`).
  - **Doctor's order required:** Immunodeficiency / IS / HIV / cancer / SOT / HSCT (`Art. 4a Abs. 1bis`), pregnancy, unknown status without documentation, and any off-label use (`PCV20` in `18–64y`, also explicitly prohibited in [[Canton ZH - Zürich]] pharmacies).

---

## Booklet Brand Names Mapped Internally (CH VACD — Never Output to Patient!)

> [!danger] Strict Brand Neutrality (`HMG Art. 32 Abs. 2 Bst. a` & `VITH Art. 3`)
> Output ONLY generic valency classes (*"20- or 21-valent pneumococcal conjugate vaccine (PCV20/PCV21)"*, *"21-valent pneumococcal conjugate vaccine (PCV21)"*). Internal OCR mapping via [[CH VACD Brand Dictionary & Neutrality Linter]]:

| Internal Booklet Brand / Sticker | Normalized Class | Clinical Logic & Launch Guard |
| :--- | :--- | :--- |
| `Pneumovax® 23` | `PPV23` *(Polysaccharide!)* | [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] (`09.10.2013`): **DOES NOT COUNT as PCV!** Needs 1 dose PCV20/21 (`≥ 12m` later). |
| `Prevenar 13®` | `PCV13` | CH launch `≥ 2010`; triggers 1-dose upgrade (`PCV20` or `PCV21`) after `≥ 1y`. |
| `Vaxneuvance®` | `PCV15` | Triggers **1-dose `PCV21` ONLY (NOT `PCV20`!)** after `≥ 1y`; no longer recommended for adults. |
| `Prevenar 20®` / `Apexxnar®` | `PCV20` | CH launch `≥ 2022`; adult `≥ 65y` complete if given at `≥ 65y`; **off-label `18–64y`**! |
| `Capvaxive®` | `PCV21` | CH launch `≥ 2025`; licensed & SL-eligible for **`≥ 18y`** (covers `18–64y` risk & post-PCV15 upgrade!). |

---

## Related Notes
- [[Vaccines Index]] · [[8 Mandatory Vaccines.base]] · [[26 Cantons Matrix.base]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Co-Administration, Pregnancy & Technical Rules]]
- Cantonal Hotspots: [[Canton NE - Neuchâtel]] · [[Canton GR - Graubünden]] · [[Canton JU - Jura]] · [[Canton AG - Aargau]] · [[Canton FR - Fribourg]] · [[Canton GL - Glarus]] · [[Canton SG - St. Gallen]] · [[Canton VD - Vaud]] · [[Canton ZH - Zürich]]
- Traps: [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]] · [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]] · [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]] · [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]] · [[Cantonal Flip-One-Fact Traps]] · [[Epistemic Provenance & Conflict Handling]]
- Booklets: [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] · [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] · [[Unseen Booklet B6 - Predictions & Hardening]]
- Sources: [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] · [[Source D02 - KLV Art 12a Reference Document 2027]] · [[Source D03 - BAG Commentary KLV Amendments 2026-2027]] · [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] · [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
