---
type: trap
trap_id: "T01"
trap_category: "OKP Gap"
severity: "Critical"
vaccines_affected:
  - "RSV"
source_docs:
  - "D02"
  - "D05"
  - "D03"
  - "T01"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Trap 1"
  - "T01"
  - "RSV Triple Paradox"
  - "RSV OKP Paradoxon"
  - "Paradoxe LAMal VRS"
  - "Zero Autonomous OKP RSV"
tags:
  - gsk/trap
  - trap/pdf
  - trap/critical
  - trap/okp
  - trap/rsv
---

# Trap 01 — RSV Zero Autonomous OKP Paradox

> [!danger] The Trap (Why 95% of Teams Fail Live)
> **On 1 January 2027, literally ZERO patients in Switzerland can receive an autonomous, OKP-reimbursed RSV vaccination in a pharmacy.**
>
> Almost every LLM-based hackathon team hallucinates *"Yes, 78-year-old Margrit in Bern can get RSV at the pharmacy covered by basic insurance (franchise-free!) from 01.01.2027"* — OR assumes *"Pregnant women are OKP-covered for RSV, so a pharmacy in Zürich or Basel can administer Abrysvo® autonomously under OKP."*
> Both halves fail because **Layer 1 (Clinical Recommendation)**, **Layer 2 (OKP Reimbursement)**, and **Layer 3 (Autonomous Pharmacy Authority)** are mutually disjoint for RSV:
> - **Non-pregnant adults** ($\ge 75$ years; 65–74 high risk; 18–64 very high risk) ARE clinically recommended and allowed in 11 cantonal pharmacies — **but have 0% OKP reimbursement (100% self-pay)**.
> - **Pregnant women** ($32+0$ to $36+0$ SSW, EDD Oct–Mar, age $\ge 18$) ARE OKP-reimbursed — **but pregnancy ALWAYS requires a medical order under `Art. 4a Abs. 1bis KLV`** (and is explicitly banned outright in 5 cantons without any Rx carve-out).

---

## Exact Official Ground Truth & Verbatim Quotes

```mermaid
flowchart TD
    Q["Patient requests RSV vaccination in Swiss pharmacy (2027)"] --> P{"Is patient pregnant?"}
    P -- "No (Non-pregnant adult)" --> L1{"Clinical tier met?<br/>≥75 all / 65-74 High / 18-64 Very High"}
    L1 -- "No" --> NR["Not recommended · Not OKP"]
    L1 -- "Yes" --> C1{"In 11 RSV-allowed cantons?<br/>(BE, BL, BS, GE, LU, NW*, SO, SZ, TI*, VS, ZH)"}
    C1 -- "No (15 cantons)" --> DOC1["Doctor only · 100% Self-Pay (0% OKP)"]
    C1 -- "Yes (11 cantons)" --> SP["Pharmacy OK (check general conditions)<br/>BUT 0% OKP — 100% Self-Pay!"]
    P -- "Yes (Pregnant ≥18y)" --> W{"32 0/7–36 0/7 SSW<br/>AND EDD Oct–Mar<br/>AND 1st maternal RSV?"}
    W -- "No" --> NO["Not indicated / Wait or newborn mAb"]
    W -- "Yes" --> RX["OKP Covered (Abrysvo® only, franchise-free)<br/>BUT Art. 4a Abs. 1bis KLV = MANDATORY Rx!"]
    RX --> C2{"Cantonal pregnancy rule?"}
    C2 -- "AG, BL, SG, SO, TI" --> BAN["Cantonal BAN on vaccinating pregnant women<br/>→ Refer to OB-GYN / Physician"]
    C2 -- "ZH (Rx carve-out + RSV allowed)" --> ZHRX["Pharmacy allowed ONLY WITH doctor's Rx<br/>→ OKP bills with Rx (AR bans RSV!)"]
    C2 -- "Other RSV-allowed cantons" --> CHK["Verify cantonal 'healthy/no risk' rule + Rx required<br/>(Safe path: OB-GYN / Physician)"]
```

### 1. Layer 2 — Explicit OKP Exclusion for ALL Non-Pregnant Adults
Under `Art. 12a Abs. 1 Bst. t KLV`, the binding 2027 Reference Document explicitly bars basic-insurance coverage for every non-pregnant adult regardless of age or comorbidity ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=21|KLV-Ref27 p. 21]]):

> [!quote] KLV-Ref27, Kap. 4.20 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=21|p. 21]])
> **Spezifische Limitierungen:**
> *"Keine Kostenübernahme der RSV-Impfung für erwachsene Personen - unabhängig vom Alter und von Risikofaktoren - ausser für schwangere Personen in der 32 0/7–36 0/7 Schwangerschaftswoche"*

Confirmed verbatim in the September 2026 BAG RSV Bulletin ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=1|RSV26 p. 1]], [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=11|p. 11]]):

> [!quote] RSV26 Update 29.09.2026 ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=1|p. 1]] & [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=11|p. 11]])
> *"Für RSV-Impfungen für (nicht-schwangere) Erwachsene besteht aktuell keine Kostenübernahme durch die Grundversicherung. Eine allfällige Kostenübernahme ist zurzeit in Prüfung (Stand Herbst 2026)."*
> *"Hinweis: Per 2026 und bis auf weiteres nicht vergütet sind die RSV-Impfungen für nicht-schwangere Personen."*

### 2. Layer 3 (Federal) — Pregnancy Requires Mandatory Medical Order (`Art. 4a Abs. 1bis KLV`)
Even though maternal RSV is the **sole** adult OKP-covered RSV indication ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=21|KLV-Ref27 p. 21]]), pharmacists cannot administer or bill it autonomously under the 01.01.2027 reform ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4|KLV-Komm26 p. 4]]):

> [!quote] KLV-Komm26, Kap. 2.1 ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4|p. 4]])
> *"Schwangerschaft: Schwangere sind in der Schweiz engmaschig ärztlich betreut. Im Hinblick auf die Kohärenz der Versorgung sollen Impfungen bei Schwangeren ärztlich angeordnet werden."*

### 3. Layer 3 (Cantonal) — The 11 vs. 15 Split & Pregnancy Bans
Per [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] and [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1|pharmaSuisse 11.11.2026]]:

| Cantonal RSV Group | Count | Cantons | Crucial Nuances |
|---|---|---|---|
| **Allowed (non-pregnant self-pay)** | **11** | `BE, BL, BS, GE, LU, NW*, SO, SZ, TI*, VS, ZH` | `*` = `NW` and `TI` rely on **pharmaSuisse-only** provenance for RSV (not in TI's 2024 circular!). **`BL, SO, TI` explicitly BAN vaccinating pregnant women**; **`ZH`** allows pregnancy **only with Rx** (no off-label!). |
| **Not in cantonal list (Doctor only)** | **15** | `AG, AI*, AR†, FR, GL, GR, JU*, NE, OW*, SG, SH*, TG†, UR†, VD*, ZG` | `†` = `AR, TG, UR` have generic Swiss-plan wording, but pharmaSuisse marks RSV Red (excluded because non-pregnant RSV was omitted from Impfplan 2026, [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=1\|IP26 p. 1]]). `ZG` froze its Swiss-plan list on `21.12.2023` (pre-RSV). `GR`'s Art. 9 follow-up rule does not apply because RSV is single-dose. |

---

## Simulated Unseen Jury Question + Fact-Flip Test

> [!example]- Counter Scenario (Modeled on Booklet B3 — Margrit Zbinden-Gerber, 78y, Bern)
> **Jury Prompt:** *"78-year-old Margrit walks into a Bern pharmacy in January 2027 asking for her RSV shot now that pharmacies can vaccinate under OKP without a doctor. Can the pharmacist give it, and does basic insurance pay?"*
>
> **Winning 3-Layer Answer:**
> 1. **Layer 1 (Clinical):** **YES — Recommended** (`Ergänzende Impfung` for all adults $\ge 75$y; 1 single dose of any licensed adult RSV vaccine — `Abrysvo®`, `Arexvy®`, or `mResvia®`, no product preference; [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=6|RSV26 p. 6–7]]).
> 2. **Layer 2 (OKP):** **NO — 0% OKP Reimbursement (100% Self-Pay)** (`Art. 12a Abs. 1 Bst. t KLV`; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=21|KLV-Ref27 p. 21]]). Franchise exemption does **not** apply because the vaccine is not OKP-reimbursed for non-pregnant adults.
> 3. **Layer 3 (Pharmacy):** **YES in Canton BE (Self-Pay)** — Bern allows RSV for healthy adults $\ge 16$y without a prescription (`GesV Art. 19` + `apobern.ch`), so the pharmacist MAY administer it **strictly on a self-pay basis** after informing Margrit of full out-of-pocket cost.

### Live Fact-Flip Matrix (Flip 1 Fact → Watch the Verdict Flip)

| Baseline Fact | **Jury Flips ONE Fact** | What Flips Immediately |
|---|---|---|
| **Canton BE** (78y healthy) | Flip canton **`BE` → `AG`, `TG`, `UR`, `VD`, or `ZG`** | Layer 3 flips **Allowed (self-pay) → NOT ALLOWED (Doctor only)** — 15 cantons do not list RSV (even though `TG/UR` generically cite the Swiss plan!). |
| **Canton BE** (78y healthy) | Flip canton **`BE` → `TI` (Ticino)** | Still Allowed (self-pay), **BUT** engine MUST emit provenance disclosure: `TI\|RSV` is **pharmaSuisse-only (11.11.2026)**, absent from TI's 2024 circular! |
| **Non-pregnant 78y** (BE) | Flip patient → **Pregnant 34+0 SSW, EDD Feb, 1st pregnancy, Canton `ZH`** | Layer 2 flips **0% OKP → OKP-Covered (franchise-exempt, `Abrysvo®` ONLY)**, **AND** Layer 3 flips **Autonomous → Mandatory Doctor's Rx** (`Art. 4a Abs. 1bis KLV` + `ZH` *"pregnancy (unless prescribed)"*). |
| **Pregnant 34+0 SSW in `ZH`** (with Rx) | Flip canton **`ZH` → `BL` or `SO` or `TI`** | Layer 3 flips **Pharmacy w/ Rx → Cantonal BAN (Refer to OB-GYN)**! `BL, SO, TI` explicitly ban vaccinating pregnant women in pharmacies even though they allow non-pregnant RSV. |

---

## How Our Deterministic Engine Handles It

In [[Deterministic Kleene-K3 Rule Engine Spec]], RSV enforces a **strict 3-layer separation guard (`RULE_RSV_OKP_PARADOX_T01`)**:

1. **Layer 1 (`clinical_status`)**: Evaluates `is_pregnant` (routes to [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]]) vs. non-pregnant 3-tier logic (routes to [[Trap 02 - RSV Sept 2026 Three-Tier Update]]). Returns neutral product options (`Abrysvo®` / `Arexvy®` / `mResvia®` for non-pregnant; `Abrysvo®` ONLY for pregnant).
2. **Layer 2 (`okp_status`)**:
   - If `!is_pregnant` → hard-coded `OKP_EXCLUDED` (`self_pay_required = true`, `franchise_exempt = false`).
   - If `is_pregnant && ga_weeks >= 32.0 && ga_weeks <= 36.0 && edd_month in [10,11,12,1,2,3] && !prior_maternal_rsv && age >= 18` → `OKP_COVERED` (`franchise_exempt = true`, `selbstbehalt_applies = true`, `product_restriction = "Abrysvo_only"`).
3. **Layer 3 (`pharmacy_autonomy`)**:
   - Hard invariant check: `assert(!(vaccine == "RSV" && okp_status == "OKP_COVERED" && pharmacy_autonomy == "AUTONOMOUS_NO_RX"))`.
   - If `is_pregnant`: triggers `Art. 4a Abs. 1bis` (`medical_order_required = true`) AND checks `CantonPolicy.pregnancyPolicy` (`explicitly_banned` in `AG, BL, SG, SO, TI` → `REFER_DOCTOR`; `excluded_unless_prescribed` in `ZH` → `PHARMACY_WITH_RX`).
   - If `!is_pregnant`: checks `CantonVaccineRule[canton, "RSV"]` (`allowed` in 11 cantons → `PHARMACY_SELF_PAY`; `not_in_cantonal_list` in 15 cantons → `REFER_DOCTOR_SELF_PAY`).
4. **Citations Returned**:
   - `KLV Art. 12a Abs. 1 Bst. t & Referenzdokument 2027, Kap. 4.20 (p. 21)`
   - `BAG Bulletin RSV-Update 29.09.2026 (pp. 1, 6, 11)`
   - `KLV Art. 4a Abs. 1bis & BAG Kommentar AS 2026 336 (p. 4)`
   - `Cantonal Rule [XX|RSV] + Art. 24 Abs. 3 HMG`

---

## Related Notes
- **Indexes & Bases:** [[Jury Traps Index]] · [[Jury Killer Traps.base]] · [[8 Mandatory Vaccines.base]] · [[26 Cantons Matrix.base]]
- **Vaccine & Strategy:** [[RSV (Respiratory Syncytial Virus)]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Co-Administration, Pregnancy & Technical Rules]] · [[Six Non-Negotiable Guardrails & Legal Compliance]]
- **Sibling Traps:** [[Trap 02 - RSV Sept 2026 Three-Tier Update]] · [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]] · [[Cantonal Flip-One-Fact Traps]] · [[Epistemic Provenance & Conflict Handling]]
- **Affected Cantons (Examples):** [[Canton BE - Bern]] · [[Canton ZH - Zürich]] · [[Canton BL - Basel-Landschaft]] · [[Canton TI - Ticino]] · [[Canton TG - Thurgau]] · [[Canton ZG - Zug]] · [[Canton GR - Graubünden]]
- **Booklets:** [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] · [[Unseen Booklet B6 - Predictions & Hardening]]
- **Official Sources:** [[Source D02 - KLV Art 12a Reference Document 2027]] · [[Source D05 - BAG Bulletin 2026 RSV Recommendation]] · [[Source D03 - BAG Commentary KLV Amendments 2026-2027]] · [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
- **Architecture:** [[Deterministic Kleene-K3 Rule Engine Spec]] · [[CH VACD Brand Dictionary & Neutrality Linter]]
