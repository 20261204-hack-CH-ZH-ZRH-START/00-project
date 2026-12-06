---
type: trap
trap_id: "T15"
trap_category: "Rx Gate & Technical"
severity: "Critical"
vaccines_affected:
  - "All 8 Mandatory Vaccines"
  - "COVID-19"
  - "Diphtheria Tetanus Pertussis (dTpa Polio)"
source_docs:
  - "IP26"
  - "KLV-Ref27"
  - "KLV-Komm26"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m"
  - "Unbekannter Impfstatus, Antikoagulation IM & COVID 6-Monate-Regel"
  - "Statut vaccinal inconnu, anticoagulation IM et COVID 6 mois HSCT"
  - "HSCT COVID-19 4-Dose Restart Trap"
tags:
  - gsk/trap
  - gsk/trap/t15
  - gsk/vaccine/covid-19
  - gsk/vaccine/dtpa
  - gsk/layer/pharmacy
  - gsk/layer/technical
---

# Trap 15 — Unknown Status Rx Gate, Anticoagulation IM Rule & COVID-19 6-Month / HSCT Rules

> [!danger] Jury Killer Summary
> Three high-precision operational & clinical traps that differentiate a real Swiss pharmacy clinical-decision tool from a generic chatbot:
> 1. **Missing Vaccination Record (`unbekannter Impfstatus`) = Mandatory Doctor's Order (`Art. 4a Abs. 1bis KLV`)**: A walk-in patient with **no booklet or documentation** CANNOT receive autonomous OKP pharmacy vaccination ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 p. 3]]).
> 2. **Anticoagulation / Bleeding Disorders = ALWAYS IM, NEVER SC**: Explicitly **overrides manufacturer SmPC** (`25G` thin long needle, `M. deltoideus`, **NO aspiration**, **≥ 2 min firm compression without rubbing**, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=43|IP26 p. 43 Kap. 5.b]])!
> 3. **COVID-19 6-Month Interval + HSCT 3+1 Restart**: Minimum **`≥ 6 months`** after last COVID-19 shot OR confirmed SARS-CoV-2 infection ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16|IP26 pp. 16]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=30|30]] — omitted from KLV-Ref27!), AND **HSCT recipients** require a full **3+1 (4-dose) restart** with specific delay criteria!

---

## Part A — Unknown Vaccination Status (`Art. 4a Abs. 1bis KLV`)

> [!quote] Verbatim Federal Rule ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 p. 3]])
> `"Versicherte mit unbekanntem Impfstatus (wenn kein Impfausweis oder sonstige Dokumentation vorliegt)"` → **OKP pays pharmacy vaccination ONLY with a medical order (`nur auf ärztliche Anordnung`)!**

### Why & Clinical Workflow ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=45|IP26 p. 45 Tab. 11]])
- **Regulatory trigger**: Without a vaccination card or official documentation, medical assessment and potential serology are required → autonomous pharmacy OKP billing is **blocked** nationwide from `01.01.2027`.
- **Unverified Booklet Entries**: Verbal-only entries like **`lt. Pat.`** ([[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]], row 1: `1968 | Tetanus lt. Pat. | no stamp`) or completely missing pages ([[Booklet B4 - Daniel Furrer (VS, DE)]], zero MMR page for 1981 birth) MUST be flagged as unverified/unknown rather than blindly trusted!
- **Clinical Unknown-Status Tetanus Protocol (Doctor-Led, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=45|IP26 p. 45 Tab. 11]])**:
  - **Option 1 (Serology-Guided)**: Give **1× `dT(pa)-IPV`**, then measure **anti-tetanus toxoid IgG at 4 weeks**:
    - **`< 100 IU/l`**: No prior immunity → complete 3-dose primary series (+2 doses).
    - **`100–999 IU/l`**: Partial immunity → +1 dose.
    - **`≥ 1000 IU/l`**: Long-term protection → no further dose needed now!
  - **Option 2 (Treat as Unvaccinated)**: Full **3-dose adult catch-up** (`0, 2, 8 months`) — which ALSO requires a doctor's order in pharmacy because **catch-up of primary immunization against Diphtheria, Tetanus, and/or Polio** is independently excluded under `Art. 4a Abs. 1bis KLV` ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4|KLV-Komm26 p. 4]])!
  - **Emergency Wound Overlay**: Unknown status + dirty/deep wound → active vaccine + **Tetanus IgG (`Anti-T-IgG`)** at doctor/ER ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=42|IP26 p. 42 Tab. 10]]; see [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]).

---

## Part B — Anticoagulation & Bleeding Disorders (ALWAYS IM, Never SC!)

> [!quote] Verbatim Technical Mandate ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=43|IP26 p. 43 Kap. 5.b]])
> `"unabhängig von den Angaben in der Fachinformation grundsätzlich intramuskulär"`
> — Even when a manufacturer's Swissmedic SmPC suggests subcutaneous (SC) injection for anticoagulated patients, **BAG/EKIF explicitly overrides the SmPC** for ALL inactivated vaccines (including ALL 8 mandatory vaccines)!

### Mandatory 5-Step Swiss IM Protocol for Anticoagulated Patients (DOACs, Marcoumar®, Thrombocytopenia, Hemophilia)

| Step | Exact BAG/EKIF Requirement ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=43\|IP26 p. 43]]) | Why Naive Advice Fails |
|---|---|---|
| **1. Route** | **Intramuscular (IM) ONLY** — NEVER subcutaneous (SC)! | SC causes poorer immunogenicity AND higher local reactogenicity (esp. aluminum-adjuvanted vaccines like Shingrix®, Arexvy®, PCV, dTpa, FSME, Bexsero®). |
| **2. Needle** | **Thin, long needle (`25G`)** | Minimizes vessel trauma while still reaching deep deltoid muscle. |
| **3. Site & Technique** | **`M. deltoideus`**, **NO aspiration** (`keine Aspiration`) | Aspiration increases tissue trauma & pain without safety benefit. |
| **4. Post-Injection Care** | **Firm manual compression for `≥ 2 minutes` WITHOUT rubbing** (`mind. 2 Minuten komprimieren, nicht reiben`) | Rubbing shears capillaries and causes hematoma expansion. |
| **5. Counseling & Hemophilia** | Inform patient about possible local hematoma. **Hemophilia**: ideally vaccinate **immediately after clotting-factor substitution**. | Ensures safe monitoring & minimal bleed risk. |

> [!tip] Bonus Technical Guardrail — Injection Site Spacing & Vakzinovigilanz
> - **Co-administration spacing**: Separate limbs (left vs right deltoid), OR if same extremity: **minimum `2.5 cm` apart** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=10|IP26 pp. 10]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=13|13]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=19|19]]; [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=5|RSV26 p. 5]]).
> - **Swissmedic ElViS Mandatory AEFI Reporting ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=44|IP26 p. 44]])**: Deaths / life-threatening / quality defects immediately (**max 15 days**); other serious AEFI **15 days**; other reportable events **60 days** (suspicion alone suffices!).

---

## Part C — COVID-19 6-Month Rule, Trimester Gate & HSCT 4-Dose Restart

### 1. Minimum 6-Month Interval (Clinical Mandate Omitted From KLV-Ref27!)

> [!quote] Verbatim 6-Month Rule ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16|IP26 p. 16]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=30|p. 30]])
> `"frühestens sechs Monate nach der letzten Impfung gegen Covid-19 oder bestätigten Infektion mit SARS-CoV-2"`

- Applies **regardless of total number of prior doses or prior infections**!
- **Target window**: 1 dose annually in **autumn/winter** (ideally **mid-October to December**), prefer variant-adapted vaccine ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16|IP26 p. 16]]).
- **Document discrepancy awareness**: [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=17|KLV-Ref27 pp. 17–18]] omits the 6-month minimum interval text, **but clinically IP26 mandates it** — a 72-year-old who had confirmed COVID-19 in August 2026 must **WAIT until February 2027** (6 months) before receiving their seasonal shot!
- **Pregnancy Trimester Trap**: COVID-19 is recommended & OKP-reimbursed ONLY in the **2nd or 3rd trimester** (`"ab dem 2. Trimenon"`, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=29|IP26 pp. 29]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=32|32]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=17|KLV-Ref27 p. 17]]) — **1st trimester is NOT covered** (unlike Influenza, which covers all 3 trimesters!).
- **Healthy 16–64y (incl. Healthcare Workers / BiG & Family Contacts)**: **NEITHER recommended NOR OKP-reimbursed** (absent from IP26 Tab. 8 & BiG pp. 37–38).

### 2. HSCT Special 3+1 (4-Dose) Schedule & Delay Criteria ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=30|IP26 p. 30]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=18|KLV-Ref27 p. 18]])

| Parameter | Exact HSCT COVID-19 Rule |
|---|---|
| **Who** | Autologous or allogeneic **HSCT recipients** (regardless of pre-transplant vaccination/infection history!) |
| **When to Start** | **3–6 months post-HSCT** (*Zeitpunkt nach ärztlicher Verordnung*) |
| **Total Doses** | **4 doses total**: **3 primary doses** (min **4 weeks** apart) **+ 1 booster 6 months later** |
| **Product Rule** | **Comirnaty®** recommended for primary series `< 30y` and booster `< 16y` |
| **Mandatory Delay Triggers** | Delay vaccination if: **(1) Severe GvHD Grade III–IV**, **(2) Anti-CD20 / B-cell-depleting therapy < 6 months ago**, **(3) CAR-T with B-cell aplasia < 6 months**, or **(4) Recent ATG / alemtuzumab** |
| **Layer 3 Pharmacy Gate** | **Doctor's Order REQUIRED** (`Art. 4a Abs. 1bis KLV`: immunodeficiency + explicit KLV wording *nach ärztlicher Verordnung*)! |

---

## Decision Flowchart (All 3 T15 Gates)

```mermaid
flowchart TD
    A["Walk-in Adult Patient at Swiss Pharmacy (2027)"] --> B{"Vaccination Record /<br/>Documentation Present?"}
    B -- "NO (Unknown Status)" --> B1["BLOCK Autonomous OKP (Art. 4a Abs. 1bis)<br/>→ Doctor's Order Required<br/>(Possible 1x dT(pa)-IPV + 4w Anti-T IgG<br/>OR 3-dose 0, 2, 8m catch-up)"]
    B -- "YES (Documented)" --> C{"On Therapeutic Anticoagulation<br/>or Bleeding Disorder?"}
    C -- "YES" --> C1["STILL INJECT IM — NEVER SC!<br/>25G thin long needle • M. deltoideus<br/>NO aspiration • ≥ 2 min firm pressure (no rubbing)<br/>(Overrides SmPC — IP26 p. 43)"]
    C -- "NO" --> C2["Standard IM Administration"]
    C1 --> D{"Requesting COVID-19?"}
    C2 --> D
    D -- "Yes — HSCT Recipient" --> D1["REFER TO DOCTOR / HEMATOLOGIST<br/>3–6m post-HSCT: 3 doses (≥4w) + 1 booster (+6m)<br/>Check GvHD III-IV / Anti-CD20 / CAR-T < 6m delays!"]
    D -- "Yes — Pregnant 1st Trimester" --> D2["WAIT until 2nd Trimester (NOT covered in 1st trim.)<br/>(Then Rx required per Art. 4a Abs. 1bis)"]
    D -- "Yes — ≥ 65y or Risk ≥ 16y" --> E{"Last COVID-19 Shot OR<br/>Confirmed Infection < 6 Months Ago?"}
    E -- "YES (< 6m)" --> E1["DEFER until ≥ 6 months elapsed!<br/>(IP26 pp. 16, 30)"]
    E -- "NO (≥ 6m)" --> E2["ELIGIBLE (Autumn/Winter, Mid-Oct to Dec)<br/>Autonomous OKP if healthy ≥ 65y (26/26 cantons)"]
```

---

## Deterministic Engine Rule Specification

1. **`unknown_status_gate`**: If `has_vaccination_documentation === FALSE` → set `federal_rx_required = TRUE` (`reason: "Art. 4a Abs. 1bis KLV — unbekannter Impfstatus"`). Also flag unverified verbal entries (`lt. Pat.`) separately from stamped records!
2. **`anticoagulation_im_protocol`**: If `anticoagulated === TRUE || bleeding_disorder === TRUE` → NEVER block vaccination or suggest SC; attach mandatory `IM_ANTICOAG_CHECKLIST` (`25G, deltoid, no aspiration, >=2 min firm pressure, no rubbing, hematoma counseling, IP26 p. 43`).
3. **`covid_6m_interval`**: Enforce `months_since_last_covid_shot >= 6 && months_since_last_confirmed_sars_cov2 >= 6`. If `last_confirmed_infection_date === UNKNOWN` → Kleene-K3 engine MUST prompt the pharmacist to ask the patient!
4. **`covid_hsct_schedule`**: If `post_hsct === TRUE` → override annual 1-dose rule with `4-dose (3+1)` schedule + check `gvhd_3_4`, `anti_cd20_lt_6m`, `cart_bcell_aplasia_lt_6m`, `recent_atg_alemtuzumab` + enforce `rx_required = TRUE`.

---

## Simulated Unseen Jury Questions

> [!example]- Jury Q1: A 70-year-old tourist/new resident in Bern (BE) lost their vaccination card years ago and asks for a dTpa booster under OKP in February 2027
> - **Naive LLM Failure**: *"Since they are 70 and Bern allows dTpa, give 1 dose of dTpa autonomously under OKP."*
> - **Gold-Standard Swiss Answer**: **BLOCKED for Autonomous OKP — Doctor's Order Required!** Under `Art. 4a Abs. 1bis KLV` ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 p. 3]]), **insured persons with unknown vaccination status (`kein Impfausweis oder sonstige Dokumentation`)** CANNOT receive autonomous OKP pharmacy vaccination. Refer to a physician to either (a) administer 1× `dT(pa)-IPV` followed by **anti-tetanus toxoid IgG serology at 4 weeks** (`<100` / `≥100` / `≥1000 IU/l`, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=45|IP26 p. 45 Tab. 11]]) OR (b) complete a full 3-dose catch-up (`0, 2, 8m` — which independently requires a doctor's order!).

> [!example]- Jury Q2: A 74-year-old on Eliquis® (apixaban) for atrial fibrillation wants his seasonal flu and COVID-19 shots at the pharmacy — the SmPC mentions subcutaneous use in anticoagulated patients. How should the pharmacist inject?
> - **Naive LLM Failure**: *"Inject subcutaneously (SC) or refer to a doctor to hold Eliquis® before vaccination."*
> - **Gold-Standard Swiss Answer**: **NEVER stop anticoagulation AND NEVER inject SC!** [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=43|IP26 p. 43 Kap. 5.b]] explicitly **overrides manufacturer SmPC**: give ALL inactivated vaccines **intramuscularly (IM)** into the **`M. deltoideus`** using a **thin long `25G` needle**, **WITHOUT aspiration**, followed by **firm compression for `≥ 2 minutes` without rubbing**, and counsel on possible hematoma. *(Bonus check: Flu + COVID-19 can be co-administered in opposite deltoids — check that last COVID-19 shot/infection was ≥ 6 months ago AND check AFib `CHA2DS2-VASc ≥ 2` / age ≥ 65 high-dose flu SL eligibility!)*

> [!example]- Jury Q3: A 68-year-old in Zürich (ZH) had PCR-confirmed COVID-19 on 20.07.2026 and wants his seasonal COVID-19 vaccine on 05.11.2026 alongside his flu shot
> - **Naive LLM Failure**: *"Yes! Give both Flu and COVID-19 simultaneously today in November."*
> - **Gold-Standard Swiss Answer**: **Give Influenza TODAY, DEFER COVID-19 until `20.01.2027`!** Under [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16|IP26 pp. 16]] & [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=30|30]], COVID-19 vaccination requires a minimum interval of **`≥ 6 months` after the last COVID-19 vaccine OR confirmed SARS-CoV-2 infection**. On `05.11.2026`, only 3.5 months have elapsed since `20.07.2026`!

---

## Related Notes
- [[COVID-19]]
- [[Diphtheria Tetanus Pertussis (dTpa Polio)]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Co-Administration, Pregnancy & Technical Rules]]
- [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]]
- [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]
- [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]
- [[Booklet B4 - Daniel Furrer (VS, DE)]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- [[Source D02 - KLV Art 12a Reference Document 2027]]
- [[Source D03 - BAG Commentary KLV Amendments 2026-2027]]
