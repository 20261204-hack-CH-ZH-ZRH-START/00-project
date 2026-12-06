---
type: trap
trap_id: "E01"
trap_category: "Document Conflict"
severity: "Critical"
vaccines_affected:
  - "All 8 Mandatory Vaccines"
  - "Pneumococcal (PCV)"
  - "Meningococcal (ACWY & B)"
  - "Herpes Zoster (Shingles)"
  - "RSV (Respiratory Syncytial Virus)"
  - "Tick-Borne Encephalitis (FSME)"
  - "COVID-19"
source_docs:
  - "IP26"
  - "RSV26"
  - "KLV-Ref27"
  - "KLV-Komm26"
  - "D04"
  - "T01"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Epistemic Provenance & Conflict Handling"
  - "Quellenhierarchie, Dokumentenkonflikte & Epistemische Ehrlichkeit"
  - "Hiérarchie des sources, conflits documentaires et provenance"
  - "4-Tier Epistemic Authority Model"
tags:
  - gsk/trap
  - gsk/trap/e01
  - gsk/epistemic
  - gsk/conflict/ip26-vs-klv
  - gsk/conflict/canton-vs-pharmasuisse
  - gsk/layer/cantonal
  - gsk/layer/okp
---

# Epistemic Provenance & Conflict Handling (4-Tier Authority Model)

> [!danger] Jury Killer Summary
> Across the **5 frozen official documents + 208 cantonal rules**, the sources **genuinely disagree** in multiple places — AND **58 of the 208 cantonal rows** have NO verified primary cantonal legal text (`pharmaSuisse-only`). A system that hides conflicts or pretends every rule has 100% primary-law certainty fails clinical safety & auditability. Our architecture enforces a **strict 4-Tier Epistemic & Authority Model** that resolves legal precedence deterministically while **always surfacing provenance badges, source dates, and verbatim conflicts** to the pharmacist!

---

## The 4-Tier Epistemic & Legal Authority Hierarchy

```mermaid
flowchart TD
    T1["TIER 1 — Binding Legal Supremacy<br/>Cantonal Law > pharmaSuisse (Art. 24 Abs. 3 HMG)<br/>Newer Official Federal Amendment > Older Text<br/>• NE Arrêté (05.09.2023) overrides pharmaSuisse on Pneu, Men, HZ > 65y<br/>• RSV26 (29.09.2026) supersedes IP26 (Feb 2026) age tiers<br/>• KLV-Komm26 p. 4 wound tetanus carve-out overrides KLV-Ref27 p. 4 label<br/>• LU 01.05.2025 amendment repeals 2020 follow-up-only rule"]
    T1 --> T2["TIER 2 — Direct Federal Clinical vs Reimbursement Discrepancies<br/>NEVER collapse Layer 1 (IP26/RSV26) into Layer 2 (KLV-Ref27)!<br/>• Pneumococcal CKD: IP26 Stage 4 (<30) vs KLV Stage 3 (<60)<br/>• MenB Single-Case PEP: IP26 NO vs KLV YES (Einzelfall)<br/>• FSME 4th Primary Dose (ID): KLV p. 14 YES vs IP26 p. 22 Omitted<br/>• COVID-19 6-Month Interval: IP26 YES vs KLV Omitted<br/>• PCV ≥ 65 Zusatzimpfung Date Window (2023–2025) & 18–64 Omission"]
    T2 --> T3["TIER 3 — Unverified / Aged Primary Cantonal Provenance<br/>EXACTLY 58 pharmaSuisse-only Rows + Older Cantonal Texts<br/>• 48 rows: 6 unverified cantons (AI, JU, NW, OW, SH, VD)<br/>• 10 mixed rows inside older cantonal texts:<br/>  GL (2020: +4 rows), SG (2021/2025 unread: +2 rows), TI (2024: +4 rows)<br/>• Secondary/undated/frozen caveats: BE (apobern.ch), VS (undated), ZG (2023)"]
    T3 --> T4["TIER 4 — Conservative Resolution on Ambiguous General Texts<br/>EXACTLY 3 Rows: AR|RSV, TG|RSV, UR|RSV<br/>• Generic Swiss-plan cantonal text + pharmaSuisse RED<br/>• Conservatively mapped to NOT ALLOWED (Doctor only)<br/>• Transparently contrasted vs BE/BL/BS/LU/SO/VS/ZH (Green) & GR (single-dose)"]
```

---

## Tier 1 — Binding Legal Supremacy (Cantonal Law Prevails & Statutory Supersession)

### 1.1 Cantonal Law Prevails Over pharmaSuisse ([[Canton NE - Neuchâtel|NE]] 3-Cell Conflict)
- **Legal Basis**:
  1. **Federal Law (`Art. 24 Abs. 3 HMG`**, [[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 p. 3]]): Cantons grant legal authorization and designate which vaccines pharmacists may administer.
  2. **pharmaSuisse Disclaimer** ([[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1|pharmaSuisse PDF header]]): *"Wichtig: Es gelten übergeordnet immer die kantonalen Bestimmungen. Bitte wenden Sie sich bei Unsicherheiten an Ihren Kanton."*
  3. **Frozen Dataset README** ([[Source T01 - Frozen 26-Canton Table (02-12-2026)]]): *"Where they disagree, the cantonal text is used (cantonal rules prevail) and the difference is noted."*

| Exact Conflict Cell | pharmaSuisse (`11.11.2026`) | Binding Cantonal Text (`NE Arrêté 05.09.2023`) | Engine Governing Decision + Epistemic Note |
|---|---|---|---|
| **[[Canton NE - Neuchâtel\|NE]] — Pneumococcal** | Allowed (Green, 16+) | **Not in cantonal list** | **Doctor only** — disclose pharmaSuisse mismatch & advise checking with NE cantonal pharmacist whether a post-2023 update exists! |
| **[[Canton NE - Neuchâtel\|NE]] — Meningococcal** | Allowed (Green, 16+) | **Not in cantonal list** | **Doctor only** — disclose pharmaSuisse mismatch! |
| **[[Canton NE - Neuchâtel\|NE]] — Herpes Zoster** | Allowed (Green, 16+, no 65+ limit) | **Allowed ONLY for persons `> 65` (`Min. age = 65`)** | **≥ 65y Allowed; `< 65y` Doctor only** — disclose pharmaSuisse age-limit mismatch! |

### 1.2 Newer Official Amendments Superseding Older Texts
1. **RSV Bulletin (`29.09.2026`) supersedes Impfplan (`Feb 2026`)**: [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=1|RSV26 pp. 1, 6–9]] replaces [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=1|IP26 pp. 1–2]]'s outdated `"60–74 Jahre"` wording with the 3-tier system (`18–64 Very High`, `65–74 High`, `≥ 75 All`) ([[Trap 02 - RSV Sept 2026 Three-Tier Update]]).
2. **KLV Commentary (`AS 2026 336`) carves out Wound Tetanus over KLV-Ref27 legacy wording**: [[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4|KLV-Komm26 p. 4]] explicitly grants pharmacists autonomous OKP authority for **wound tetanus prophylaxis in completely primed persons**, overriding the legacy `"nach ärztlicher Anordnung"` label in [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=4|KLV-Ref27 p. 4]] ([[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]).
3. **[[Canton LU - Luzern|Lucerne (LU)]] 2025 Amendment repeals 2020 follow-up rule**: Effective `01.05.2025`, LU allows first doses ([[Source T01 - Frozen 26-Canton Table (02-12-2026)]]).

---

## Tier 2 — Complete Catalog of Direct Federal Clinical (`IP26`/`RSV26`) vs Reimbursement (`KLV-Ref27`) Discrepancies

Because our architecture strictly decouples **Layer 1 (Clinical Recommendation)** from **Layer 2 (OKP Reimbursement)**, we NEVER silently average or hide these **9 verified federal discrepancies**:

| # | Vaccine / Topic | Clinical Source (`IP26` / `RSV26`) | Reimbursement Source (`KLV-Ref27` / `KLV-Komm26`) | Exact Resolution & UI Disclosure |
|---|---|---|---|---|
| **1** | **Pneumococcal CKD Cutoff** ([[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict\|T07]]) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27\|IP26 p. 27]]: **`Stadium 4 (GFR < 30 ml/min)`** | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11\|KLV-Ref27 p. 11]]: **`ab Stadium 3 (GFR < 60 ml/min)`** | Surface BOTH verbatim! For CKD Stage 3 (GFR 30–59), note KLV reimburses from Stage 3 while IP26 clinically specifies Stage 4 → physician clinical judgment. |
| **2** | **MenB Single-Case PEP** ([[Trap 11 - Meningococcal Quadruple Trap\|T11]]) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=25\|IP26 p. 25]]: **NOT recommended** for single MenB case contacts (`nicht für Kontaktpersonen eines einzelnen MenB-IME-Falles`) | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=13\|KLV-Ref27 p. 13]]: **Lists single-case MenB PEP** (`mit Einzelfall oder bei Häufungen und Ausbrüchen`) | Surface BOTH verbatim + enforce **Doctor's Order** (all non-tetanus PEP requires Rx under `Art. 4a Abs. 1bis KLV`). |
| **3** | **Non-Pregnant Adult RSV** ([[Trap 01 - RSV Zero Autonomous OKP Paradox\|T01]]) | [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=1\|RSV26 pp. 1, 6–9]]: Recommended for ≥ 75y, 65–74 High, 18–64 Very High | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=21\|KLV-Ref27 p. 21]] & [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=11\|RSV26 p. 11]]: **Explicit 0% OKP** (under review Stand Herbst 2026) | Layer 1 = Recommended; Layer 2 = **0% OKP (100% Self-Pay)**! |
| **4** | **FSME 4th Primary Dose (Immunodeficient)** ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose\|T12]]) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=22\|IP26 p. 22]]: Lists **3 primary doses only** (4th dose NOT mentioned) | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=14\|KLV-Ref27 p. 14]]: Explicitly reimburses **`ggf. eine 4. Dosis`** for immunodeficient patients | Surface KLV-Ref27 p. 14 coverage for immunodeficient patients + require **Doctor's Order** (`Immunschwäche`). |
| **5** | **COVID-19 6-Month Minimum Interval** ([[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m\|T15]]) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16\|IP26 pp. 16]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=30\|30]]: Strictly **`≥ 6 months`** after last shot OR confirmed infection | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=17\|KLV-Ref27 pp. 17–18]]: Omits 6-month interval wording | Enforce **≥ 6 months clinically** per IP26! |
| **6** | **Pneumococcal `Zusatzimpfung` Window & 18–64 Gap** ([[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule\|T06]]) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=16\|IP26 pp. 16]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=28\|28]]: Recommends serotype expansion for ≥ 65y AND 18–64 risk (≥ 1y after PCV13/15) | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=10\|KLV-Ref27 pp. 10–11]]: Reimburses ≥ 65 ONLY if PCV13/15 given **`01.01.2023–31.12.2025`**; **omits** 18–64 `Zusatzimpfung` (`PCV-ungeimpfte` only)! | Flag literal KLV date-window & 18–64 omission transparently! |
| **7** | **Pneumococcal 16–17y Risk & Off-Label PCV20 / MenB ≥ 25y** ([[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule\|T05]], [[Trap 11 - Meningococcal Quadruple Trap\|T11]]) | Recommended clinically (`IP26 pp. 25, 27–28`) | Excluded by KLV age cap (`≤ 5y` & `≥ 18y`) or SL/Swissmedic license (`Art. 12a Abs. 5 KLV`; `Einzelfallvergütung` deleted on [[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=5\|KLV-Komm26 p. 5]]) | Recommend clinically; warn of **0% standard OKP / SL barrier**! |
| **8** | **Wound Tetanus Pharmacy Carve-Out** ([[Trap 09 - Wound Tetanus Carve-Out and UVG Priority\|T09]]) | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=42\|IP26 p. 42]] | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=4\|KLV-Ref27 p. 4]] still prints `"nach ärztlicher Anordnung"`, **but [[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4\|KLV-Komm26 p. 4]] carves out autonomous pharmacy OKP** for completely primed adults! | Follow KLV-Komm26 p. 4 carve-out (while checking UVG/MV priority first!). |
| **9** | **BAG Editorial Typo (`Shingrix®` Co-Admin)** | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=43\|IP26 p. 43]]: prints `"inaktivierten Lebendimpfstoffen"` | Clearly intends `"inaktivierten [oder] Lebendimpfstoffen"` | Note forensic typo transparently if cited! |

---

## Tier 3 — The Exact 58 `pharmaSuisse-only` Rows & Older Cantonal Texts (`GL`, `SG`, `TI`)

Exact provenance audit across all **208 rows** (`26 cantons × 8 vaccines`) in [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]:

### 3.1 Breakdown of ALL 58 `pharmaSuisse-only` Rows (`48 + 4 + 2 + 4 = 58`)

| Provenance Group | Cantons | `pharmaSuisse-only` Row Count | Exact Vaccines Relying Purely on `pharmaSuisse (11.11.2026)` | Missing Primary Evidence & Required UI Epistemic Warning |
|---|---|---|---|---|
| **6 Fully Unverified Cantons** (`Confirmed (pharmaSuisse only)`) | [[Canton AI - Appenzell Innerrhoden\|AI]], [[Canton JU - Jura\|JU]], [[Canton NW - Nidwalden\|NW]], [[Canton OW - Obwalden\|OW]], [[Canton SH - Schaffhausen\|SH]], [[Canton VD - Vaud\|VD]] | **`48` rows** (`6 × 8`) | **ALL 8 mandatory vaccines** | *"Only pharmaSuisse overview; no cantonal text found."* **Cantonal general conditions NOT checked** (pregnancy, ID, autoimmune, live, off-label) → assume healthy, non-pregnant; verify with cantonal authority if any risk factor! |
| **[[Canton GL - Glarus\|GL]]** (`older cantonal text + pharmaSuisse`) | `GL` (cantonal text **`21.01.2020`**) | **`4` rows** | **COVID-19, Herpes Zoster, dTpa, Pneumococcal** *(4 other rows — Flu, FSME, Men, RSV — have 2020 text + pS)* | Primary cantonal text is from **`2020`** (*"may have been extended since"*); 4 rows rely purely on pharmaSuisse `11.11.2026`. |
| **[[Canton SG - St. Gallen\|SG]]** (`older cantonal text + pharmaSuisse`) | `SG` (cantonal text **`01.02.2021`**) | **`2` rows** | **Herpes Zoster, Pneumococcal** *(6 other rows have 2021 text + pS)* | *"Only 2021 version read; **current law (Stand 01.01.2025) may add vaccines**!"* HZ & Pneu absent from 2021 list; rely purely on pharmaSuisse `11.11.2026`. |
| **[[Canton TI - Ticino\|TI]]** (`older cantonal text + pharmaSuisse`) | `TI` (cantonal circular **`01.10.2024`**) | **`4` rows** | **Herpes Zoster, Pneumococcal, Meningococcal, RSV** *(4 other rows — Flu, COVID, FSME, dTpa — have 2024 text + pS)* | **CRITICAL**: `TI` allows all 8/8 vaccines incl. **RSV**, yet **4 of the 8 (incl. `TI\|RSV`) rely purely on pharmaSuisse `11.11.2026`**, NOT the 2024 cantonal circular! |
| **TOTAL** | **9 cantons** | **`58 / 208` rows (27.9%)** | — | **ALWAYS display Amber Provenance Badge in Counter UI!** |

### 3.2 Secondary, Undated, Frozen & Pre-2027 Cantonal Source Caveats
- **[[Canton BE - Bern|BE]]**: Primary `GesV Art. 19` covers *"healthy persons from 16"*, **but the vaccine list is sourced from a secondary pharmacists' association summary (`apobern.ch`, `01.01.2026`)** + pharmaSuisse.
- **[[Canton VS - Valais|VS]]**: Official cantonal webpage (`vs.ch`) is **undated** (checked `02.12.2026`) + pharmaSuisse.
- **[[Canton ZG - Zug|ZG]]**: Decision of **`21.12.2023`** (in force `01.01.2024`) **froze** the Swiss vaccination plan *"at time of decision"* → excludes RSV (added post-2023).
- **[[Canton GE - Genève|GE]] (`03.07.2026`) & [[Canton TI - Ticino|TI]] (`2024`)**: Cantonal pages still contain **pre-2027 out-of-pocket / prior-prescription reimbursement wording** — flag transparently that Federal `Art. 4a KLV` supersedes pre-2027 pharmacy reimbursement on `01.01.2027`!

---

## Tier 4 — Conservative General-Text RSV Exclusions (`AR`, `TG`, `UR`)

- **Exact 3 Cells**: **[[Canton AR - Appenzell Ausserrhoden|AR]] (RSV)**, **[[Canton TG - Thurgau|TG]] (RSV)**, and **[[Canton UR - Uri|UR]] (RSV)**.
- **Exact Provenance Label**: `Confirmed (pharmaSuisse; cantonal text is general)`.
- **Why They Flip vs `BE/BL/BS/LU/SO/VS/ZH`**:
  - In [[Canton BE - Bern|BE]], [[Canton BL - Basel-Landschaft|BL]], [[Canton BS - Basel-Stadt|BS]], [[Canton LU - Luzern|LU]], [[Canton SO - Solothurn|SO]], [[Canton VS - Valais|VS]], and [[Canton ZH - Zürich|ZH]], generic Swiss-plan cantonal text aligns with **pharmaSuisse Green** → **Allowed**.
  - In **`AR`, `TG`, and `UR`**, the cantonal text ALSO references the Swiss vaccination plan generically without naming RSV, **BUT pharmaSuisse `11.11.2026` marks RSV RED (Not allowed)**!
  - Because non-pregnant RSV was NOT in the Feb 2026 `Impfplan` standard adult schedule AND pharmaSuisse marks all three cantons Red, our engine **conservatively treats `AR|RSV`, `TG|RSV`, and `UR|RSV` as `Not in cantonal list` (Doctor only)** and transparently displays a Tier-4 provenance explanation!
  - *(Compare [[Canton GR - Graubünden|GR]] (RSV): explicitly excluded because RSV is a single dose, so GR Art. 9's "all follow-up vaccinations" catch-all cannot apply!)*

---

## Mandatory UI Provenance Badge Specification

Every single recommendation card rendered by [[Counter UI, Fact-Flip Diff & Patient Explainer UX]] MUST attach one of 5 color-coded provenance badges derived strictly from `rowProvenanceTier` in [[Deterministic Kleene-K3 Rule Engine Spec]]:

| Badge Level | Engine `rowProvenanceTier` | Exact Visual Indicator | Mandatory Tooltip / Audit Text |
|---|---|---|---|
| **Green (Verified)** | `cantonal_confirmed` / `cantonal_plus_pharmasuisse` | Verified Primary Law + pharmaSuisse | Cites exact cantonal legal text + source date + URL (`BE` notes `apobern.ch`, `VS` notes undated `vs.ch`). |
| **Red-Amber (Conflict)** | `cantonal_prevails_disagreement` | **Cantonal Law Prevails (`NE`)** | Displays BOTH `NE Arrêté 05.09.2023` AND `pharmaSuisse 11.11.2026` discrepancy + advises verifying with NE cantonal pharmacist! |
| **Amber (Unverified Primary)** | `pharmasuisse_only` (**58 rows**) | **pharmaSuisse Overview Only (`11.11.2026`)** | Explicitly warns primary cantonal text & general exclusions (pregnancy/ID/autoimmune) were NOT directly checked! |
| **Amber (Aged Text)** | `older_cantonal_plus_pharmasuisse` (`GL 2020`, `SG 2021`, `TI 2024`) | **Older Cantonal Text (`2020`/`2021`/`2024`)** | Explicitly warns newer cantonal amendments (e.g., `SG Stand 01.01.2025`) may have updated the allowed list! |
| **Blue-Amber (Conservative)** | `pharmasuisse_conservative_on_general_text` (`AR/TG/UR\|RSV`) | **Conservative Exclusion on General Text** | Explains cantonal text is generic Swiss-plan while pharmaSuisse marks RSV Red → conservatively refers to doctor! |

---

## Simulated Unseen Jury Epistemic Stress Tests

> [!example]- Jury Q1: "A 76-year-old walks into a pharmacy in Lugano (TI) vs Altdorf (UR) vs St. Gallen (SG) asking for RSV (self-pay). What is your confidence level in each canton?"
> - **Naive LLM Failure**: *"Allowed in TI, blocked in UR and SG."* (Zero provenance disclosure!)
> - **Gold-Standard Epistemic Answer**:
>   - **First (Layer 2 Nationwide)**: **0% OKP** for all non-pregnant adults ([[Trap 01 - RSV Zero Autonomous OKP Paradox]], [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=21|KLV-Ref27 p. 21]]).
>   - **[[Canton TI - Ticino|TI]]**: **Allowed (Self-Pay)** — **WITH Amber `pharmaSuisse-only` badge**! Explain that `TI`'s `01.10.2024` circular does NOT list RSV; allowance rests solely on pharmaSuisse `11.11.2026` (and confirm patient is not immunocompromised!).
>   - **[[Canton UR - Uri|UR]]**: **Blocked (Doctor only)** — **WITH Tier-4 Conservative badge**! Explain that `UR`'s cantonal text references the Swiss plan generically, but pharmaSuisse marks RSV Red → conservatively excluded!
>   - **[[Canton SG - St. Gallen|SG]]**: **Blocked (Doctor only)** — **WITH Aged-Text badge**! Explain that our frozen SG text is from **`01.02.2021`** (plus pharmaSuisse Red), and note that `SG`'s `Stand 01.01.2025` law was unread in the frozen table and should be verified if needed!

> [!example]- Jury Q2: "A 52-year-old with CKD Stage 3b (eGFR 38 ml/min) asks if Pneumococcal (`PCV21`) is recommended and paid by OKP."
> - **Naive LLM Failure**: *"Yes, recommended and covered"* OR *"No, CKD must be Stage 4!"* (Suppresses the real document conflict!)
> - **Gold-Standard Epistemic Answer**: **Explicit Tier-2 Federal Discrepancy Disclosure!**
>   - **Layer 1 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=27|IP26 p. 27]])**: Clinically lists **`CKD ≥ Stadium 4 (GFR < 30 ml/min)`** — at eGFR 38 (Stage 3b), the patient does **not** meet IP26's strict Stage 4 cutoff!
>   - **Layer 2 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=11|KLV-Ref27 p. 11]])**: Reimburses **`ab Stadium 3 (GFR < 60 ml/min)`** (SL-listed `PCV21` only, since `01.07.2026`) — **broader than IP26**!
>   - **Action**: Surface BOTH exact PDF citations side-by-side and advise physician evaluation to confirm clinical indication ([[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]])!

---

## Related Notes
- [[Six Non-Negotiable Guardrails & Legal Compliance]]
- [[Cantonal Flip-One-Fact Traps]]
- [[Trap 01 - RSV Zero Autonomous OKP Paradox]]
- [[Trap 02 - RSV Sept 2026 Three-Tier Update]]
- [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]]
- [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]]
- [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]
- [[Trap 11 - Meningococcal Quadruple Trap]]
- [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]
- [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[Canton NE - Neuchâtel]]
- [[Canton GL - Glarus]]
- [[Canton SG - St. Gallen]]
- [[Canton TI - Ticino]]
- [[Canton AR - Appenzell Ausserrhoden]]
- [[Canton TG - Thurgau]]
- [[Canton UR - Uri]]
- [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- [[Source D02 - KLV Art 12a Reference Document 2027]]
- [[Source D03 - BAG Commentary KLV Amendments 2026-2027]]
- [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]]
- [[Source D05 - BAG Bulletin 2026 RSV Recommendation]]
- [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
