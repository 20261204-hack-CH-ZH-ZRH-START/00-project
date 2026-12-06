---
type: trap
trap_id: "T02"
trap_category: "Clinical Update"
severity: "Critical"
vaccines_affected:
  - "RSV"
source_docs:
  - "D05"
  - "D01"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Trap 2"
  - "T02"
  - "RSV Sept 2026 Update"
  - "RSV Drei-Stufen-Empfehlung"
  - "Mise à jour VRS septembre 2026"
  - "RSV 60-74 vs 18-64 65-74"
tags:
  - gsk/trap
  - trap/pdf
  - trap/critical
  - trap/update
  - trap/rsv
---

# Trap 02 — RSV Sept 2026 Three-Tier Update

> [!danger] The Trap (Why 95% of Teams Fail Live)
> **The Swiss Vaccination Plan (`Stand Februar 2026`) still cites the outdated September 2025 adult RSV rule (`60–74 Jahre mit hohem Risiko` + `≥ 75 Jahre`). On 29 September 2026, BAG & EKIF replaced it with a brand-new 3-tier adult structure (`18–64 Very High Risk` / `65–74 High Risk` / `≥ 75 All`)!**
>
> Any team that parses only [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] (or relies on LLM pretraining) will:
> 1. **Falsely reject** a 42-year-old with NYHA III heart failure, COPD GOLD 3, leukemia, or a kidney transplant (now **recommended** in the new `18–64 Very High Risk` tier!).
> 2. **Falsely recommend** RSV to a 62-year-old with NYHA II heart failure, diabetes with end-organ damage, active solid cancer, biologic monotherapy, or nursing-home residence — conditions that apply **ONLY to `65–74 High Risk`**, NOT `18–64 Very High Risk`!

---

## Exact Official Ground Truth & Verbatim Quotes

### 1. Outdated Text Inside Impfplan February 2026 (Superseded!)
In February 2026, the Swiss Vaccination Plan explicitly excluded non-pregnant RSV from the main tables and pointed to the older 01.09.2025 recommendation ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=1|IP26 p. 1]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=2|p. 2]]):

> [!quote] IP26 — Superseded February 2026 Reference ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=1|p. 1]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=2|p. 2]])
> *"Aufgrund des negativen Entscheids bzgl. Kostenübernahme durch die OKP ... wird die Impfempfehlung gegen RSV für Risikopersonen im Alter **60–74 Jahre** und für alle Personen ab Alter 75 Jahre nicht in den Impfplan 2026 aufgenommen und weiterhin separat vom Impfplan publiziert."*

### 2. Superseding Ground Truth: BAG Bulletin Update (29 September 2026)
Published 7 months later ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=1|RSV26 p. 1]], [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=6|p. 6]]):

> [!quote] RSV26 — Binding Three-Tier Structure ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=6|p. 6]])
> *"Das BAG und die EKIF empfehlen die Impfung gegen RSV wie folgt: Eine einzelne Dosis mit einem zugelassenen Impfstoff gegen RSV, präferentiell vor oder zu Beginn einer RSV-Welle. Gemäss aktuellem Wissenstand ist eine Dosis mindestens 3 Jahre wirksam.*
> *1. Als ergänzende Impfung für **alle Personen ab 75 Jahren**.*
> *2. Als Risikogruppenimpfung für **Personen zwischen 65 und 74 Jahren mit einem hohen Risiko** für eine schwere RSV-Erkrankung. Dazu gehören: siehe Tabelle 3 (rechte Spalte).*
> *3. Als Risikogruppenimpfung für **Patientinnen und Patienten im Alter von 18 bis 64 Jahren mit einem sehr hohen Risiko** für eine schwere RSV-Erkrankung. Dazu gehören: siehe Tabelle 3 (linke Spalte)."*

### 3. Complete Side-by-Side Diff: `18–64 Very High Risk` vs. `65–74 High Risk` (Tabelle 3)
Verbatim clinical boundaries from [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=7|RSV26 pp. 7–9]]:

| Organ / Domain | **18–64y — VERY HIGH Risk** (`Tabelle 3`, left col.) | **65–74y — HIGH Risk** (`Tabelle 3`, right col.) | **Key Trap Diff (Age 64 → 65 Flip!)** |
|---|---|---|---|
| **Cardiovascular** | CHF **$\ge$ NYHA III**; symptomatic chronic ischemic HD despite adequate therapy | CHF **$\ge$ NYHA II**; symptomatic chronic ischemic HD; **post-MI (`Status nach Myokardinfarkt`)**; **therapy-resistant HTN (`>160 mmHg`) or HTN w/ end-organ damage** | **NYHA II**, **post-MI**, and **severe/end-organ HTN** qualify ONLY at **$\ge 65$y**! |
| **Pulmonary** | **COPD GOLD 3** (or **$\ge$ GOLD 1 w/ frequent exacerbations**); asthma on continuous therapy (steroids/biologics) or w/ prior exacerbations; severe emphysema; severe bronchiectasis; CF; ILD/fibrosis; severely reduced lung capacity | **COPD GOLD 2** (or **$\ge$ GOLD 1 w/ frequent exacerbations**); same asthma, emphysema, bronchiectasis, CF, ILD, severely reduced lung capacity | **COPD GOLD 2** (without frequent exacerbations) qualifies ONLY at **$\ge 65$y**! |
| **Renal (CKD)** | **$\ge$ Stage 4** ($\text{GFR} < 30\text{ ml/min/1.73m}^2$) | **$\ge$ Stage 4** ($\text{GFR} < 30\text{ ml/min/1.73m}^2$) | Same in both tiers (compare COVID-19/KLV Pneumo Stage 3 — see [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]!) |
| **Neurological / NM** | Neuromuscular disease w/ impaired respiration (e.g., MG, myotonic dystrophy); **post-CVI (`Status nach CVI`)** | Same as 18–64 | Identical in both tiers |
| **Diabetes mellitus** | **`---` (NOT LISTED!)** | **Diabetes mellitus with end-organ damage** (`mit Endorganschäden`) | **ZERO diabetes indication below age 65** (even with nephropathy/retinopathy unless CKD reaches Stage 4!) |
| **Oncology / Neoplasia** | **Leukemias, lymphomas, myelomas ONLY** | Leukemias, lymphomas, myelomas **+ active solid cancers under therapy (`Neoplasien / Krebserkrankungen unter aktiver Therapie`)** | Active **solid tumor** on chemo qualifies ONLY at **$\ge 65$y** (unless intensive IS qualifies separately)! |
| **Transplantation** | SOT waitlist/recipient; HSCT candidate/recipient | Same as 18–64 | Identical in both tiers |
| **Immunosuppression** | **Intensive** long-term IS ONLY: high-dose steroids (`>20 mg/d` prednisolone eq.), **CAR-T**, **combination IS** | Long-term IS: high-dose steroids (`>20 mg/d`), CAR-T, combination IS **+ steroid-sparing therapies + biologics** | **Biologic monotherapy** or **steroid-sparing monotherapy** (e.g., MTX/azathioprine for RA/IBD/psoriasis/SLE) qualifies ONLY at **$\ge 65$y**! |
| **HIV & Congenital ID** | HIV $\text{CD4}^+ < 200/\mu\text{L}$; severe congenital ID (e.g., CVID) | Same as 18–64 | Identical in both tiers |
| **Frailty / Nursing Home** | **`---` (NOT LISTED!)** | **Frail persons & nursing-home / long-term care residents** | **Frail / long-term care** qualifies ONLY at **$\ge 65$y**! |

> [!info] Additional Clinical Rules from RSV26 ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=6|pp. 6–7]], [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=10|pp. 10–11]])
> - **Products (equal preference, $\ge 18$y):** `Abrysvo®` (Pfizer, bivalent RSVpreF), `Arexvy®` (GSK, AS01E-adjuvanted RSVPreF3 OA — same AS01E adjuvant as `Shingrix®`), `mResvia®` (Moderna, mRNA-1345).
> - **Timing:** Ideally **mid-October to mid-November** before seasonal epidemic (Oct–Mar); 1 single dose protects for **$\ge 3$ years**; booster interval still under evaluation.
> - **Testing & Co-Admin:** **No RSV serology or antigen testing** before/after vaccination ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=7|p. 7]]). Explicitly co-administrable with Influenza and/or COVID-19 ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=7|p. 7]]).
> - **OKP Status:** **Still 0% OKP-reimbursed** across all three non-pregnant tiers (see [[Trap 01 - RSV Zero Autonomous OKP Paradox]]).

---

## Simulated Unseen Jury Question + Fact-Flip Test

> [!example]- Counter Scenario — The 62-Year-Old Age-Cutoff Trap
> **Jury Prompt:** *"A 62-year-old man in Canton Zürich has COPD GOLD 2 (stable, no frequent exacerbations) and Type 2 diabetes with diabetic retinopathy. He read that RSV vaccination is recommended for risk patients aged 60–74. Should we recommend RSV today?"*
>
> **Winning Answer:**
> - **Layer 1 (Clinical):** **NO — NOT currently recommended under the 29.09.2026 BAG/EKIF Update.** The old *"60–74"* threshold printed in the February 2026 Impfplan was **superseded** on 29.09.2026. At age 62, he falls into the **`18–64 Very High Risk`** bracket, where **COPD requires GOLD 3** (or GOLD 1–2 with frequent exacerbations) and **diabetes with end-organ damage is NOT a qualifying condition** ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=7|RSV26 pp. 7–8]]).
> - **Layer 2 & 3:** Even if he later qualifies, adult non-pregnant RSV is **not OKP-reimbursed** (100% self-pay; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=21|KLV-Ref27 p. 21]]).

### Live Fact-Flip Matrix

| Baseline Fact | **Jury Flips ONE Fact** | What Flips Immediately |
|---|---|---|
| **Age 62** (COPD GOLD 2, DM w/ retinopathy) | Flip age **`62` → `65`** | **NOT RECOMMENDED → RECOMMENDED** (`65–74 High Risk` tier covers BOTH COPD GOLD 2 AND Diabetes with end-organ damage!). Still **0% OKP (self-pay)**. |
| **Age 62** (COPD GOLD 2, stable) | Flip COPD **`GOLD 2 stable` → `GOLD 3`** (or **`GOLD 2 w/ frequent exacerbations`**) | **NOT RECOMMENDED → RECOMMENDED** (`18–64 Very High Risk` tier!). Still **0% OKP (self-pay)**. |
| **Age 58** on **biologic monotherapy** (adalimumab for RA) | Flip age **`58` → `65`** OR flip therapy → **combination IS / steroids `>20 mg/d`** | At 58 on biologic monotherapy → **NOT recommended** under RSV26 (`18–64` requires *intensive* IS!). Flipping to 65 OR to combination IS / high-dose steroids → **RECOMMENDED** (and in `ZH`, note autoimmune/IS exclusion requires physician referral!). |
| **Age 62** w/ **breast cancer on chemo** | Flip diagnosis → **chronic lymphocytic leukemia / myeloma** (or age `62` → `65`) | Solid tumor on active chemo is **65–74 only** (`---` in 18–64 unless intensive IS); hematologic malignancy (leukemia/lymphoma/myeloma) qualifies from **18+**! |

---

## How Our Deterministic Engine Handles It

In [[Deterministic Kleene-K3 Rule Engine Spec]], temporal document supersession is enforced explicitly via `RULE_RSV_3TIER_SEPT2026_T02`:

1. **Source Precedence Tag:** `RSV26 (29.09.2026)` strictly overrides `IP26 pp. 1–2 (Feb 2026)` for all non-pregnant adult RSV rules; engine surfaces an explicit provenance note: *"Superseded Feb 2026 '60–74' note with BAG Bulletin Update 29.09.2026."*
2. **Exact Age-Tier Branching:**
   - `age >= 75` → `RECOMMENDED_SUPPLEMENTARY` (`Ergänzende Impfung`, 1 dose).
   - `65 <= age <= 74` → evaluates `RSV_HIGH_RISK_65_74` predicate set (includes NYHA $\ge$ II, post-MI, HTN $>160$/end-organ, COPD $\ge$ GOLD 2, DM w/ end-organ, active solid cancer, biologics/steroid-sparing, frail/nursing home).
   - `18 <= age <= 64` → evaluates strictly narrower `RSV_VERY_HIGH_RISK_18_64` predicate set (NYHA $\ge$ III, COPD $\ge$ GOLD 3 or frequent exacerbations, hematologic cancer only, intensive IS only; excludes DM, solid cancer, biologic monotherapy, frailty).
   - `age < 18` → `NOT_RECOMMENDED_ADULT_VACCINE` (adult vaccines licensed $\ge 18$y only).
3. **Kleene-K3 Unknown Handling:** If a 50-year-old says *"I have COPD"* or *"I have heart failure"* without specifying GOLD/NYHA stage or exacerbation frequency, the engine returns `UNKNOWN` and prompts the pharmacist with the **exact disambiguating question** (*"COPD GOLD 3 or frequent exacerbations?"* / *"NYHA III–IV?"*).
4. **Citations Returned:**
   - `BAG Bulletin 2026, 1, 36–88 (Update 29.09.2026, pp. 1, 6–9 Tab. 3)`
   - `Schweizerischer Impfplan 2026 (pp. 1–2, superseded on adult age brackets by RSV Update 29.09.2026)`

---

## Related Notes
- **Indexes & Bases:** [[Jury Traps Index]] · [[Jury Killer Traps.base]] · [[8 Mandatory Vaccines.base]]
- **Vaccine:** [[RSV (Respiratory Syncytial Virus)]]
- **Sibling Traps:** [[Trap 01 - RSV Zero Autonomous OKP Paradox]] · [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]] · [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]] · [[Epistemic Provenance & Conflict Handling]]
- **Affected Cantons (Examples):** [[Canton ZH - Zürich]] · [[Canton BE - Bern]] · [[Canton BS - Basel-Stadt]] · [[Canton TI - Ticino]]
- **Booklets:** [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]] · [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] · [[Unseen Booklet B6 - Predictions & Hardening]]
- **Official Sources:** [[Source D05 - BAG Bulletin 2026 RSV Recommendation]] · [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- **Architecture:** [[Deterministic Kleene-K3 Rule Engine Spec]] · [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
