---
type: trap
trap_id: "T09"
trap_category: "Federal Carve-Out"
severity: "Critical"
vaccines_affected:
  - "dTpa"
source_docs:
  - "D03"
  - "D02"
  - "D01"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Trap 9"
  - "T09"
  - "Wound Tetanus Pharmacy Carve-Out"
  - "Tetanus Prophylaxe Ausnahme Art 4a"
  - "UVG Accident Insurance Priority"
  - "Prophylaxie tétanos plaie LAA"
  - "Anti-T-IgG Tetanus Immunoglobulin"
tags:
  - gsk/trap
  - trap/pdf
  - trap/critical
  - trap/carveout
  - trap/dtpa
  - trap/okp
---

# Trap 09 — Wound Tetanus Carve-Out and UVG Priority

> [!danger] The Trap (Why 95% of Teams Fail Live)
> **This is a TRIPLE trap combining a federal legal carve-out, an internal document contradiction, Swiss social-insurance payer priority, AND a life-critical immunoglobulin (`Anti-T-IgG`) safety gate!**
> 1. **The Sole Post-Exposure Pharmacy Carve-Out (`Art. 4a Abs. 1bis KLV`):** Under the 01.01.2027 reform, **ALL** post-exposure vaccinations (rabies, Hep A, MenACWY/B, diphtheria) AND **ALL** primary `dT/IPV` catch-ups require a doctor's order — **WITH EXACTLY ONE EXCEPTION:** **Wound tetanus prophylaxis in completely primed persons ($\ge 3$ documented doses) CAN be given autonomously by pharmacists under OKP** ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4|KLV-Komm26 p. 4]]) — **EVEN THOUGH [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=4|KLV-Ref27 p. 4]] STILL prints the legacy label `"1 Dosis nach ärztlicher Anordnung"`!**
> 2. **UVG / Military Insurance Priority Trap:** Even when autonomous pharmacy wound tetanus IS allowed, **Accident Insurance (`UVG` / SUVA) and Military Insurance (`MV`) ALWAYS take legal priority over OKP** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2|KLV-Ref27 p. 2]])! An employed adult ($\ge 8\text{ h/week}$) who cuts themselves gardening or at work is covered by **UVG**, NOT OKP!
> 3. **Life-Critical `Anti-T-IgG` + Physician Referral Trap:** For **dirty/deep wounds**, ANY patient with **`< 3` doses**, **unknown status / no booklet**, OR **significant humoral immunodeficiency / pharmacological immunosuppression (REGARDLESS OF PRIOR DOSES!!)** needs **Tetanus Immunoglobulin (`Anti-T-IgG`) + immediate physician care** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=42|IP26 p. 42 Tab. 10]]) — **NEVER autonomous pharmacy vaccination!**

---

## Exact Official Ground Truth & Verbatim Quotes

```mermaid
flowchart TD
    W["Adult ≥16y presents with wound requiring tetanus check"] --> P{"Check Payer Priority<br/>(KLV-Ref27 p. 2)"}
    P -- "Employed (UVG/NBU) or Military (MV)" --> UVG["UVG / MV TAKES PRIORITY OVER OKP!<br/>(SUVA also covers dTpa if pertussis indicated, IP26 p. 42)"]
    P -- "No UVG/MV (e.g. retiree, non-employed w/ KVG accident)" --> OKP["OKP is primary payer"]
    UVG --> S{"Priming & Immune Gate<br/>(IP26 p. 42 Tab. 10 + Art. 4a Abs. 1bis)"}
    OKP --> S
    S -- "<3 doses OR Unknown status/no booklet<br/>OR Humoral ID / Drug IS (even if ≥3 doses!)" --> REF["MANDATORY PHYSICIAN REFERRAL!<br/>• Dirty/deep wound: Active vaccine + Anti-T-IgG!<br/>• Clean superficial wound: Active vaccine (no IgG), Rx/doctor!"]
    S -- "≥3 documented doses AND Immunocompetent" --> R{"Wound Risk & Interval (Tab. 10)"}
    R -- "Clean superficial:<br/>≥10y (16-25, ≥65) or ≥20y (26-64)<br/>Dirty/deep:<br/>≥5y (16-25, ≥65) or ≥10y (26-64)" --> AUTO["BOOSTER INDICATED!<br/>FEDERAL CARVE-OUT (KLV-Komm26 p. 4):<br/>Autonomous Pharmacy OKP Allowed (no Rx!)<br/>(Check canton: not GL; FR/VD no IPV; VD/GR follow-up OK)"]
    R -- "Within protected interval" --> NO["No tetanus booster needed<br/>(Standard wound care only)"]
```

### 1. Verbatim Quotes — The Carve-Out, the Legacy Text Conflict, & Payer Priority

> [!quote] Explicit Federal Carve-Out — KLV-Komm26, Kap. 2.1 ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=4|p. 4]])
> *"Postexpositionelle Impfung: Diese ist nach Kontakt mit einer ansteckenden Person in gewissen Fällen empfohlen. Vorgängig sind eine medizinische Risikoabschätzung und gegebenenfalls weitere Massnahmen nötig. **Ausnahme: Die Tetanus-Prophylaxe nach Verletzungen bei Personen mit vollständiger Grundimmunisierung kann ohne ärztliche Anordnung von Apothekerinnen und Apotheker zulasten OKP durchgeführt werden, zum Beispiel im Rahmen einer Wundversorgung in der Apotheke.**"*

> [!quote] Conflicting Legacy Text in KLV-Ref27, Kap. 4.1 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=4|p. 4]]) — Overridden for Completely Primed Adults by `Art. 4a Abs. 1bis`!
> *"Tetanus-Prophylaxe bei Verletzungen: Auffrischimpfung gemäss klinischer Indikation | 1 Dosis **nach ärztlicher Anordnung**"*
> *(Compare the row directly above it: `"Impfung bei individuell erhöhtem Risiko, z.B. nach Exposition mit einem Diphtheriefall | 1 Dosis nach ärztlicher Anordnung"` — diphtheria PEP has NO pharmacy carve-out!)*

> [!quote] Mandatory UVG / Military Insurance Priority — KLV-Ref27, Kap. 2 ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2|p. 2]]) & SUVA `dTpa` Rule — IP26 ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=42|p. 42]])
> *"Wenn eine Leistungspflicht der Militär- oder Unfallversicherung besteht, geht diese vor."* ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=2|KLV-Ref27 p. 2]])
> *"Die SUVA übernimmt die Kosten für eine dTpa-Impfung bei Erwachsenen, wenn eine post-expositionelle Tetanusimpfung nach einem Unfall indiziert ist und gleichzeitig eine Impfung gegen Pertussis gemäss dem Impfplan empfohlen wird. Die anderen Unfallversicherer sollten im Prinzip die Entscheidung der SUVA ebenfalls umsetzen, sind dazu jedoch nicht verpflichtet."* ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=42|IP26 p. 42]])

### 2. Exact Wound Tetanus Threshold Matrix (`IP26 p. 42 Tab. 10`, Adults $\ge 16$y)

| Wound Type | **16–25y** (≥3 doses) | **26–64y Immunocompetent** (≥3 doses) | **≥ 65y** (≥3 doses) | **Immunodeficient** (any age, ≥3 doses) | **`< 3` Doses / Unknown Status / Humoral ID or Drug IS (ANY status!)** |
|---|---|---|---|---|---|
| **Low-risk** (`Saubere, oberflächliche Wunden`) | Booster if **$\ge 10$y** | Booster if **$\ge 20$y** | Booster if **$\ge 10$y** | Booster if **$\ge 10$y** | Active vaccine (`dT`/`dTpa`); **NO `Anti-T-IgG` needed** — **Doctor's order required!** |
| **High-risk** *(deep, dirty w/ soil/dust/saliva/stool, crush/puncture/bite/burn/necrosis/foreign body)* | Booster if **$\ge 5$y** | Booster if **$\ge 10$y** | Booster if **$\ge 5$y** | Booster if **$\ge 5$y** *(see right col. if humoral ID / drug IS!)* | **Active vaccine + `Anti-T-IgG` (Tetanus Immunoglobulin) — IMMEDIATE PHYSICIAN REFERRAL!** |

> [!warning] Critical Safety Nuance — Humoral ID / Drug IS Overrides Complete Vaccination!
> Verbatim from [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=42|IP26 p. 42 Tab. 10]]:
> *"+ Gabe von Tetanus-Immunglobulinen (Anti-T-IgG), falls < 3 Dosen oder Anzahl Impfdosen unbekannt **und unabhängig vom Impfstatus bei Patienten mit einer signifikanten humoralen Immundefizienz oder medikamentöser Immunsuppression**."*
> Even if a patient on methotrexate/rituximab/biologics brings a booklet showing **6 documented lifetime tetanus doses**, a **dirty/deep wound** requires **passive `Anti-T-IgG` + physician referral**! Also remember from [[Booklet OCR & Visual Traps]]: prior `Tetagam®` (`Anti-T-IgG`) is passive immunity and **NEVER counts as an active vaccine dose**!

---

## Simulated Unseen Jury Question + Fact-Flip Test

> [!example]- Counter Scenario — The Gardening Cut in a Pharmacy (Retiree vs. Employee!)
> **Jury Prompt:** *"A healthy 68-year-old retired woman (no UVG, carries accident coverage under OKP) cuts her hand deeply on rusty garden shears (soil-contaminated wound) and walks into a Zürich (`ZH`) pharmacy in January 2027 with her vaccination booklet showing 5 lifetime tetanus doses, the last one 7 years ago (at age 61). Can the pharmacist vaccinate her autonomously under OKP without a doctor's prescription?"*
>
> **Winning 3-Layer Answer:**
> 1. **Layer 1 (Clinical — `IP26 p. 42 Tab. 10`):** **YES — Tetanus booster IS indicated NOW!** Even though her *routine* booster wouldn't be due for 20 years (age 81; see [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]]), she is **$\ge 65$y with a HIGH-RISK dirty/deep wound**, where the Tab. 10 cutoff drops to **$\ge 5$ years** (7 years $\ge 5$y → booster indicated; substitute `dTpa` since pure `dT` is out of stock!). Because she has $\ge 3$ documented doses and is immunocompetent, `Anti-T-IgG` is NOT needed *(assess wound surgically for sutures/infection!)*.
> 2. **Layer 2 (Payer / OKP):** Because she is **retired with NO UVG**, **OKP is the primary payer** (franchise-exempt; 10% Selbstbehalt).
> 3. **Layer 3 (Pharmacy Autonomy — Federal Carve-Out!):** **YES — AUTONOMOUS OKP WITHOUT DOCTOR'S RX!** Despite `KLV-Ref27 p. 4` printing `"nach ärztlicher Anordnung"`, **`Art. 4a Abs. 1bis KLV` (`KLV-Komm26 p. 4`) creates an explicit federal carve-out** permitting pharmacists to administer wound tetanus prophylaxis autonomously under OKP for patients with complete primary immunization ($\ge 3$ doses)! `ZH` allows `dTpa` without Rx.

### Live Fact-Flip Matrix

| Baseline Fact (68y retiree, dirty wound, 7y post-shot, `ZH`) | **Jury Flips ONE Fact** | What Flips Immediately |
|---|---|---|
| **Retired (OKP accident coverage)** | Flip employment → **45-year-old employed 80% (UVG/NBU insured!)**, last shot **11 years ago** | **Payer flips `OKP` → `UVG` (Accident Insurance takes legal priority over OKP, `KLV-Ref27 p. 2`)!** *(Note: at age 45, dirty-wound cutoff is $\ge 10$y → 11y triggers booster; SUVA covers `dTpa` if pertussis is also recommended!)* |
| **5 documented tetanus doses** (booklet present) | Flip record → **Lost vaccination booklet (unknown status)** OR **only 2 documented doses** | **Autonomous pharmacy carve-out REVOKED → MANDATORY PHYSICIAN REFERRAL + `Anti-T-IgG`!** Both unknown status and `<3` doses violate `Art. 4a Abs. 1bis` AND require passive `Anti-T-IgG` for dirty wounds (`IP26 p. 42`)! |
| **Immunocompetent** (5 doses, dirty wound) | Flip immune status → **On pharmacological immunosuppression (e.g., MTX / rituximab / systemic steroids)** | **Autonomous pharmacy carve-out REVOKED → MANDATORY PHYSICIAN REFERRAL + `Anti-T-IgG`!** `IP26 p. 42` requires `Anti-T-IgG` **regardless of vaccination status** in humoral ID / drug IS! |
| **Dirty/deep garden wound** (68y, 7y post-shot) | Flip wound → **Clean, superficial paper/kitchen cut** (`niedriges Risiko`) | **Booster NO LONGER INDICATED!** Clean-wound cutoff at $\ge 65$y is **$\ge 10$ years** (7y $< 10$y → standard wound care only!). |
| **Wound tetanus PEP** (completely primed) | Flip exposure → **Close contact with a confirmed Diphtheria case** (or Rabies / MenACWY PEP) | **Federal carve-out DOES NOT APPLY → MANDATORY DOCTOR'S ORDER!** Wound tetanus in completely primed persons is the **ONLY** post-exposure vaccination carved out of `Art. 4a Abs. 1bis`! |
| **Canton `ZH`** | Flip canton **`ZH` → `GL` (Glarus)** | **Autonomous pharmacy BLOCKED → Refer to doctor** (`GL` does not allow `dTpa` in pharmacies; federal carve-out never overrides missing cantonal authorization under `Art. 24 Abs. 3 HMG`!). |

---

## How Our Deterministic Engine Handles It

In [[Deterministic Kleene-K3 Rule Engine Spec]], `RULE_WOUND_TETANUS_CARVEOUT_UVG_T09` executes a strict 4-step guard:

1. **Life-Safety `Anti-T-IgG` & Referral Guard (Evaluated FIRST!):**
   - If `documented_tetanus_doses < 3 || vaccination_status == "UNKNOWN" || has_humoral_id_or_drug_is`:
     - If `wound_risk == "HIGH"` → `URGENT_REFER_DOCTOR_NEEDS_ANTI_T_IGG`, `pharmacy_autonomy = BLOCKED`.
     - If `wound_risk == "LOW"` → `REFER_DOCTOR_ART4A_1BIS` (active vaccine only, no IgG needed).
2. **Tab. 10 Clinical Cutoff Engine (Complete Priming $\ge 3$ Doses):**
   - `low_risk_cutoff = (age >= 26 && age <= 64 && !is_immunodeficient) ? 20 : 10`
   - `high_risk_cutoff = (age >= 26 && age <= 64 && !is_immunodeficient) ? 10 : 5`
   - Compares `years_since_last_tetanus >= active_cutoff` (NOTE: Tab. 10 uses **current age bracket** for wound risk, unlike routine boosters in [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]]!).
3. **Federal Carve-Out Override + Payer Priority Router:**
   - Explicitly overrides the `KLV-Ref27 p. 4` `"nach ärztlicher Anordnung"` string via `KLV-Komm26 p. 4` (`Art. 4a Abs. 1bis` carve-out) when `documented_tetanus_doses >= 3 && !is_immunodeficient && !is_pregnant`.
   - Routes payer: if `has_uvg_or_mv_coverage == true` → `primary_payer = "UVG_OR_MV_PRIORITY"` (attaches SUVA `dTpa` note); else `primary_payer = "OKP_AUTONOMOUS_CARVEOUT"`.
   - Applies cantonal gate (`GL` blocked; `FR`/`VD` strictly `dTpa` without IPV; `VD`/`GR` follow-up satisfied because $\ge 3$ prior doses exist!).
4. **Citations Returned:**
   - `KLV Art. 4a Abs. 1bis & BAG Kommentar AS 2026 336 (p. 4 — ausdrückliche Ausnahme Tetanus-Wundprophylaxe)`
   - `KLV Referenzdokument 2027 (p. 2 — UVG/MV-Vorrang; p. 4 — Kap. 4.1)`
   - `Schweizerischer Impfplan 2026 (p. 42 Tab. 10 — Wundprophylaxe, Anti-T-IgG & SUVA-dTpa-Regel)`

---

## Related Notes
- **Indexes & Bases:** [[Jury Traps Index]] · [[Jury Killer Traps.base]] · [[8 Mandatory Vaccines.base]]
- **Vaccine & Strategy:** [[Diphtheria Tetanus Pertussis (dTpa Polio)]] · [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Six Non-Negotiable Guardrails & Legal Compliance]]
- **Sibling Traps:** [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]] · [[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]] · [[Epistemic Provenance & Conflict Handling]] · [[Booklet OCR & Visual Traps]]
- **Affected Cantons:** [[Canton ZH - Zürich]] · [[Canton GL - Glarus]] · [[Canton FR - Fribourg]] · [[Canton VD - Vaud]] · [[Canton GR - Graubünden]]
- **Booklets:** [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]] · [[Booklet B4 - Daniel Furrer (VS, DE)]] · [[Unseen Booklet B6 - Predictions & Hardening]]
- **Official Sources:** [[Source D03 - BAG Commentary KLV Amendments 2026-2027]] · [[Source D02 - KLV Art 12a Reference Document 2027]] · [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- **Architecture:** [[Deterministic Kleene-K3 Rule Engine Spec]] · [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
