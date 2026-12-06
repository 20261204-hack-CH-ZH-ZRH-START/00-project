---
type: trap
trap_id: "T10"
trap_category: "OKP & Rx Gate"
severity: "Critical"
vaccines_affected:
  - "Herpes Zoster (Shingles)"
source_docs:
  - "IP26"
  - "KLV-Ref27"
  - "KLV-Komm26"
  - "T01"
  - "D04"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Herpes Zoster Tiers, Zostavax, and Rx Gate"
  - "Shingrix 50-64 Self-Pay & Immunschwäche Rx Trap"
  - "Gürtelrose Stufen, Zostavax und Arztverordnung"
  - "Zona paliers, Zostavax et ordonnance médicale"
tags:
  - gsk/trap
  - gsk/trap/t10
  - gsk/vaccine/herpes-zoster
  - gsk/layer/okp
  - gsk/layer/pharmacy
  - gsk/layer/cantonal
---

# Trap 10 — Herpes Zoster Tiers, Zostavax®, and the Rx Gate

> [!danger] Jury Killer Summary
> **Healthy 50–64-year-olds are NOT OKP-reimbursed** (100% self-pay despite Swissmedic licensing ≥ 50y). **Risk-group patients aged ≥ 50 or ≥ 18 ARE OKP-reimbursed**, but because KLV classifies them under *Immunschwäche*, **pharmacists CANNOT administer autonomously under OKP without a doctor's order** (`Art. 4a Abs. 1bis KLV`). Prior **Zostavax®** NEVER replaces **Shingrix®** (give full 2-dose Shingrix® ≥ 2 months later), active shingles must heal first, AND **5 cantons impose hidden blocks** ([[Canton NE - Neuchâtel|NE]] > 65y only, [[Canton VD - Vaud|VD]] Dose 2 only, [[Canton GR - Graubünden|GR]] immunocompetent only, [[Canton FR - Fribourg|FR]]/[[Canton GL - Glarus|GL]]/[[Canton SG - St. Gallen|SG]] disallowed).

---

## Exact Regulatory & Clinical Ground Truth

### 1. Three Clinical & OKP Age/Risk Tiers (Subunit Shingrix® ONLY)

| Tier | Population | Clinical Recommendation | OKP Coverage (`Art. 12a Abs. 1 Bst. q KLV`) | Schedule & Min Interval | Autonomous Pharmacy OKP (from 01.01.2027)? |
|---|---|---|---|---|---|
| **Healthy 50–64y** | Immunocompetent 50–64 years | **Not recommended** (Swissmedic-licensed ≥ 50y, but outside Swiss plan) | **NOT covered (100% self-pay)** | — | **No OKP** (self-pay only if canton permits; blocked in `NE`, `FR`, `GL`, `SG`; Dose 2 only in `VD`) |
| **Ergänzende Impfung ≥ 65y** | All immunocompetent persons **≥ 65 years** | **Recommended** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15\|IP26 p. 15]]) | **Covered** (franchise-exempt; 10% Selbstbehalt applies) ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19\|KLV-Ref27 p. 19]]) | **2 doses: 0 and 2 months** | **YES** in 22 allowed cantons (note: [[Canton VD - Vaud\|VD]] = **Dose 2 only**; [[Canton FR - Fribourg\|FR]], [[Canton GL - Glarus\|GL]], [[Canton SG - St. Gallen\|SG]] = doctor only) |
| **Risk Tier 1 — ≥ 50 years** | Current/future (esp. cellular) immunodeficiency with elevated (not highest) risk: **HIV-positive**, **ESRD/dialysis**, **biologics / azathioprine / low-dose MTX / low-dose steroid maintenance**, OR diseases impairing cellular immunity (**RA, severe asthma/COPD, poorly controlled Type 1 diabetes, other autoimmune diseases**) | **Recommended** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24\|IP26 p. 24]]) | **Covered** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19\|KLV-Ref27 p. 19]]) | **2 doses: 0 and 2 months** | **NO — Doctor's Order (`ärztliche Anordnung`) REQUIRED!** Triggered by `Immunschwäche` under `Art. 4a Abs. 1bis KLV` ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3\|KLV-Komm26 p. 3]]). Also blocked cantonally in `NE` (< 65y), `GR` (immunocompetent only), `AR`/`SG`/`TI`/`ZH` (ID/autoimmune exclusions) |
| **Risk Tier 2 — ≥ 18 years** | **Severe immunodeficiency** or current/imminent **strong IS**: planned/active cytotoxic chemo; HSCT & SOT; IMID (e.g., RA, IBD) on **JAK inhibitors** or intensive IS (IS combinations, high-dose steroids); HIV with **< 200 CD4+/µl or < 15% lymphocytes** | **Recommended** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24\|IP26 p. 24]]) | **Covered** ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19\|KLV-Ref27 p. 19]]) | **2 doses: 0 and (1–)2 months** (**min interval 1 month**; ideally within 6m; if missed, still complete later) | **NO — Doctor's Order REQUIRED!** Ideally ≥ 2 weeks before chemo or ≥ 4 weeks before severe IS ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24\|IP26 p. 24]]) |

> [!quote] Verbatim KLV Subunit Limitation ([[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19|KLV-Ref27 p. 19]])
> `"Kostenübernahme nur bei Verwendung des adjuvantierten Subunit-Impfstoffs"`
> — Live zoster vaccine (**Zostavax®**) is **explicitly excluded** from OKP reimbursement and is NOT recommended.

### 2. Clinical Rules Commonly Missed by Naive AI

1. **Prior Zostavax® (Live Zoster Vaccine)**:
   - Shingrix® IS recommended **regardless** of prior varicella, prior herpes zoster episodes, OR prior vaccination with **Zostavax®** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]]).
   - **Minimum interval after Zostavax®**: **≥ 2 months** before Dose 1 of Shingrix® ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]]). Give the **full 2-dose Shingrix® series**.
2. **Active Herpes Zoster Episode**:
   - An acute shingles outbreak **must be completely healed** before starting Shingrix® ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 pp. 15]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24|24]]). Shingrix® is NOT for chickenpox prevention or acute HZ/PHN treatment ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]]).
3. **No Pre-Vaccination Serology**:
   - **No VZV serology** is required before vaccinating with Shingrix® ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]]).
4. **Dose 2 Timing Trap (See [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]])**:
   - Standard ≥ 65y and ≥ 50y schedule: **0 and 2 months**. Do NOT give Dose 2 early (e.g., in `B2`, Dose 1 was `15.10.2026` → on `05.12.2026` only 51 days elapsed, so Dose 2 is **10 days too early** and due starting `15.12.2026`!).
   - Only **≥ 18y severe immunodeficiency/strong IS** allows shortening the interval to a **1-month minimum** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24|IP26 p. 24]]).
5. **Co-Administration & AS01E Adjuvant Note**:
   - Shingrix® can be co-administered with other inactivated (or live) vaccines at separate sites ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=43|IP26 p. 43]] — note official BAG typo `"inaktivierten Lebendimpfstoffen"` meaning `"inaktivierten [oder] Lebendimpfstoffen"`).
   - **Arexvy® (RSV)** uses the **exact same AS01E adjuvant** as Shingrix® ([[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf#page=10|RSV26 p. 10]]); counsel on additive local/systemic reactogenicity or space freely if patient prefers.

---

## 3-Layer Decision Flow (Including Cantonal Traps)

```mermaid
flowchart TD
    A["Adult asks for Herpes Zoster (Shingrix®) in Pharmacy"] --> B{"Active HZ episode<br/>currently unhealed?"}
    B -- "Yes" --> B1["DEFER until completely healed<br/>(IP26 pp. 15, 24)"]
    B -- "No" --> C{"Prior Zostavax®<br/>< 2 months ago?"}
    C -- "Yes" --> C1["WAIT until ≥ 2 months post-Zostavax®<br/>Then give full 2-dose Shingrix®"]
    C -- "No" --> D{"Patient Age & Risk Tier?"}

    D -- "50–64y Healthy" --> D1["NOT recommended by BAG<br/>0% OKP (100% Self-Pay)"]
    D -- "≥ 18y Severe ID/IS<br/>OR ≥ 50y Elevated ID/Autoimmune" --> D2["Clinically RECOMMENDED + OKP Covered<br/>BUT Art. 4a Abs. 1bis KLV = RX REQUIRED<br/>(Check min interval: 1m if ≥18y severe ID, 2m if ≥50y)"]
    D -- "≥ 65y Immunocompetent" --> D3["Clinically RECOMMENDED + OKP Covered<br/>Schedule: 0 and 2 months"]

    D3 --> E{"Canton Check?"}
    E -- "FR, GL, SG" --> E1["BLOCKED: Not in cantonal list<br/>→ Refer to Doctor"]
    E -- "VD" --> E2{"Dose 1 or Dose 2?"}
    E2 -- "Dose 1" --> E2A["BLOCKED: VD = Follow-up doses only<br/>→ Dose 1 by Doctor"]
    E2 -- "Dose 2 (≥ 2m post-D1)" --> E2B["ALLOWED autonomously + OKP (2027)<br/>(Note: VD provenance = pharmaSuisse only)"]
    E -- "NE" --> E3["ALLOWED if age ≥ 65 (NE Arrêté 05.09.2023)<br/>(Note: < 65y strictly BLOCKED in NE!)"]
    E -- "20 other cantons<br/>(incl. GR immunocompetent)" --> E4["ALLOWED autonomously + OKP (2027)<br/>(Franchise-exempt; 10% Selbstbehalt)"]

    D2 --> F{"Cantonal ID / Autoimmune<br/>& Age Gate?"}
    F -- "NE (<65y) / GR (immunocompetent only)<br/>AR, SG, TI, ZH (ID/autoimmune excl.)<br/>FR, GL (not listed)" --> F1["REFER TO DOCTOR / Specialist<br/>(Cannot do autonomous; check if Rx permitted locally)"]
    F -- "Other cantons with Rx" --> F2["Administer ONLY with Doctor's Order<br/>(OKP covered if Rx present)"]
```

---

## Cantonal Overrides on Herpes Zoster (26 Cantons)

| Stance | Count | Cantons | Hidden Cantonal Trap |
|---|---|---|---|
| **Allowed (general)** | **20** | [[Canton AG - Aargau\|AG]] *(added 01.03.2026)*, [[Canton AI - Appenzell Innerrhoden\|AI]]*, [[Canton AR - Appenzell Ausserrhoden\|AR]], [[Canton BE - Bern\|BE]], [[Canton BL - Basel-Landschaft\|BL]], [[Canton BS - Basel-Stadt\|BS]], [[Canton GE - Genève\|GE]], [[Canton JU - Jura\|JU]]*, [[Canton LU - Luzern\|LU]], [[Canton NW - Nidwalden\|NW]]*, [[Canton OW - Obwalden\|OW]]*, [[Canton SH - Schaffhausen\|SH]]*, [[Canton SO - Solothurn\|SO]], [[Canton SZ - Schwyz\|SZ]], [[Canton TG - Thurgau\|TG]], [[Canton TI - Ticino\|TI]]*, [[Canton UR - Uri\|UR]], [[Canton VS - Valais\|VS]], [[Canton ZG - Zug\|ZG]], [[Canton ZH - Zürich\|ZH]] | `AR`, `ZH` exclude **immunodeficiency & autoimmune disease**; `TI` excludes **immunocompromised**; `*` = `pharmaSuisse-only` provenance (`AI, JU, NW, OW, SH, TI`). |
| **Allowed with Vaccine-Specific Restriction** | **2** | [[Canton GR - Graubünden\|GR]], [[Canton NE - Neuchâtel\|NE]] | **`GR`**: explicitly restricted to **immunocompetent persons, non-live vaccine only**! **`NE`**: `Arrêté 05.09.2023` sets **`Min. age = 65`** — overrides [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1\|pharmaSuisse 11.11.2026]] (which shows 16+)! |
| **Follow-up Doses Only** | **1** | [[Canton VD - Vaud\|VD]]* | **Dose 1 MUST be given by a doctor**; pharmacy may give **Dose 2** (2m later) only (`pharmaSuisse-only` provenance). |
| **Not in Cantonal List** | **3** | [[Canton FR - Fribourg\|FR]], [[Canton GL - Glarus\|GL]]*, [[Canton SG - St. Gallen\|SG]]* | **Doctor only** (note `GL` 2020 & `SG` 2021 cantonal texts are older; HZ absent in both & red in pharmaSuisse). |

---

## Deterministic Engine Rule Specification

To enforce `T10` with zero LLM drift inside [[Deterministic Kleene-K3 Rule Engine Spec]]:
1. **`hz_tier`**: Evaluate `age >= 65` → `ELDERLY_COMPLEMENTARY`; `age >= 18 && has_severe_id_or_strong_is` → `RISK_18_SEVERE_ID` (min dose-2 interval = `30 days`); `age >= 50 && has_elevated_id_or_listed_chronic` → `RISK_50_ELEVATED_ID` (min dose-2 interval = `60 days`); `50 <= age <= 64 && immunocompetent` → `SELF_PAY_NOT_RECOMMENDED`.
2. **`product_gate`**: Require `adjuvanted_recombinant_subunit` (Shingrix®). If booklet shows `Zostavax®`, mark `prior_live_zoster = true`, do **NOT** count toward Shingrix® completion, and require `days_since_zostavax >= 60` (`2 months`).
3. **`active_episode_gate`**: If `active_hz_unhealed == TRUE` → `DEFER`; if `UNKNOWN` → ask pharmacist to confirm lesion healing.
4. **`rx_gate`**: If `hz_tier in {RISK_18_SEVERE_ID, RISK_50_ELEVATED_ID}` → `federal_rx_required = TRUE` (`Art. 4a Abs. 1bis KLV: Immunschwäche`).
5. **`canton_gate`**: Check `NE` (`age < 65` → `BLOCKED`), `GR` (`requiresImmunocompetent == true`), `VD` (`dose_number == 1` → `BLOCKED`), `FR/GL/SG` (`BLOCKED`), `AR/SG/TI/ZH` (ID/autoimmune exclusions).

---

## Simulated Unseen Jury Questions

> [!example]- Jury Q1: 54-year-old with Rheumatoid Arthritis (on low-dose MTX) in Graubünden (GR) wants Shingrix® without a prescription
> - **Naive LLM Failure**: *"Yes! Shingrix is recommended and OKP-reimbursed from age 50 for RA/MTX patients, and Graubünden allows Herpes Zoster in pharmacies from age 16."*
> - **Gold-Standard Swiss Answer**: **BLOCKED on TWO independent legal layers — refer to doctor!**
>   1. **Clinical & OKP (Layers 1–2)**: Recommended & OKP-reimbursed (Risk Tier 1 ≥ 50y: RA + low-dose MTX, 2 doses at 0 & 2 months, franchise-exempt, 10% Selbstbehalt — [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24|IP26 p. 24]]; [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19|KLV-Ref27 p. 19]]).
>   2. **Federal 2027 Rx Gate (Layer 3a)**: Because KLV classifies this indication under *Immunschwäche* (low-dose MTX / RA), `Art. 4a Abs. 1bis KLV` mandates a **doctor's prescription** for OKP billing in pharmacy ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 p. 3]]).
>   3. **Cantonal Gate (Layer 3b)**: [[Canton GR - Graubünden]] Art. 9 explicitly restricts pharmacy Herpes Zoster vaccination to **"immunocompetent persons, non-live vaccine only"** ([[Source T01 - Frozen 26-Canton Table (02-12-2026)]]).

> [!example]- Jury Q2: 67-year-old in Vaud (VD) got Zostavax® 3 years ago and now wants Shingrix® Dose 1 in a Lausanne pharmacy
> - **Naive LLM Failure**: *"Already vaccinated against shingles with Zostavax — no further vaccination needed"* OR *"Give Shingrix Dose 1 today in Lausanne."*
> - **Gold-Standard Swiss Answer**:
>   1. **Clinical (Layer 1)**: **Zostavax® does NOT replace Shingrix®!** BAG/EKIF recommends the **full 2-dose Shingrix® series** (0 & 2 months) ≥ 2 months after prior Zostavax® ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 p. 15]]). No VZV serology required.
>   2. **OKP (Layer 2)**: **Reimbursed** (age ≥ 65, adjuvanted subunit vaccine only, franchise-exempt, 10% Selbstbehalt — [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19|KLV-Ref27 p. 19]]).
>   3. **Cantonal Gate (Layer 3)**: In [[Canton VD - Vaud]], Herpes Zoster is **Follow-up doses only** (`pharmaSuisse-only` provenance). **Dose 1 MUST be administered by a doctor**; the patient may return to the VD pharmacy 2 months later for **Dose 2**!

> [!example]- Jury Q3: Healthy 58-year-old in Zürich (ZH) requests Shingrix® in January 2027 and asks if basic insurance pays
> - **Naive LLM Failure**: *"Yes, Shingrix is approved from age 50 and franchise-free under OKP."*
> - **Gold-Standard Swiss Answer**: **100% Self-Pay (NOT OKP-covered)!** Although Swissmedic approves the recombinant zoster vaccine from age 50, BAG/EKIF only recommends it for **immunocompetent adults ≥ 65y** (or ≥ 50y/≥ 18y with defined immunodeficiency/risk conditions — [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=15|IP26 pp. 15]], [[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=24|24]]). [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf#page=19|KLV-Ref27 p. 19]] strictly mirrors those tiers. In [[Canton ZH - Zürich]], the pharmacy may administer it only as an out-of-pocket service if within SmPC (ZH bans off-label use), with explicit cost disclosure.

---

## Related Notes
- [[Herpes Zoster (Shingles)]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Co-Administration, Pregnancy & Technical Rules]]
- [[Cantonal Flip-One-Fact Traps]]
- [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]]
- [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]]
- [[Unseen Booklet B6 - Predictions & Hardening]]
- [[Canton NE - Neuchâtel]]
- [[Canton GR - Graubünden]]
- [[Canton VD - Vaud]]
- [[Canton FR - Fribourg]]
- [[Canton GL - Glarus]]
- [[Canton SG - St. Gallen]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]]
- [[Source D02 - KLV Art 12a Reference Document 2027]]
- [[Source D03 - BAG Commentary KLV Amendments 2026-2027]]
- [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
