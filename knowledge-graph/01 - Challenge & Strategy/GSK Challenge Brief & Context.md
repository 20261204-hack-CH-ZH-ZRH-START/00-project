---
type: challenge
title: "GSK Challenge Brief & Context"
aliases:
  - "The Trusted Vaccine Navigator"
  - "GSK Case Brief"
  - "START Hack League Zürich 2026"
  - "Impf-Navigator Herausforderung"
  - "Défi GSK Navigateur Vaccinal"
status: verified
updated: 2026-12-04
tags:
  - gsk/challenge
  - event/start-hack-2026
---

# GSK Challenge Brief & Context

> [!info] Lead Question — START Hack League Zürich 2026 (4–6 December 2026)
> *"How can a pharmacist find out, **in under 30 seconds and without any doubt**, whether a person is due for a vaccination, which one, and whether the pharmacy may give it in this canton?"*
>
> **Mission:** Build the AI a Swiss pharmacist can trust to read any vaccination booklet and get every answer right, canton by canton — **safe and independent of GSK branding**.

---

## 1. Event, Partner & Mentor Roster

| Dimension | Ground-Truth Detail (Verified from `05_GSK_PRESENTATION.pptx` & [[00_README.pdf]]) |
| :--- | :--- |
| **Event** | START Hack League Zürich 2026 (**4–6 December 2026**) — cross-chapter season leading to START Hack St. Gallen |
| **Case Partner** | **GSK** (*>65,000 employees across 75 countries · ~140 in GSK Switzerland · targeting 2.5bn people positively impacted by 2030, including 1.3bn via vaccines*) |
| **Case Title** | **The Trusted Vaccine Navigator** |
| **Mentor 1** | **Caroline Köstinger** — Adult Vx Partnership Manager, GSK · `caroline.x.kostinger@gsk.com` |
| **Mentor 2** | **Tobias Sunderer** — Business Unit Director Vaccines, GSK · `tobias.x.sunderer@gsk.com` |
| **Data Freeze Date** | **`02.12.2026`** *(nothing added during the hack; official documents prevail over everything)* |
| **Reference Date ("Today")** | **`05.12.2026`** *(explicitly mandated in [[00_README.pdf#page=2\|00_README.pdf p. 2]] for calculating what is due!)* |
| **Federal Reform Effective Date** | **`01.01.2027`** *(see [[Federal 2027 OKP Reform & Art 4a Exceptions]])* |

---

## 2. Why Now? Swiss Uptake Gaps & the 2027 Pharmacy Turning Point

From **1 January 2027**, qualified pharmacists across Switzerland's ~1,300 *Impfapotheken* can administer prophylactic vaccinations listed in `Art. 12a KLV` to insured adults **aged 16+** and bill both vaccine and service fee directly to basic health insurance (**OKP / AOS**) without a medical order — franchise-free since `01.01.2026` ([[Federal 2027 OKP Reform & Art 4a Exceptions]]).

Yet today, adult vaccination uptake in Switzerland lags dramatically while knowledge at the counter remains scattered across PDFs, 26 cantonal ordinances, and handwritten paper booklets (following the 2021 shutdown and June 2024 data wipe of `meineimpfungen.ch`, with the federal opt-out E-GD not expected until ~2030):

| Public Health Metric | Value | Source & Context ([[Source P00 - GSK README & Pitch Presentation]]) |
| :--- | :---: | :--- |
| **Swiss Flu Vaccination Rate (Aged 65+, Winter 2023/24)** | **37%** | Slide 6 & Hack League Brief — severe under-vaccination in highest-risk cohort |
| **Swiss FSME Vaccination Rate (2020)** | **43%** | Slide 6 — despite 25 of 26 cantons (all except [[Canton TI - Ticino\|Ticino]]) being FSME risk areas |
| **Australia Flu Vaccination Rate (Benchmark)** | **70%** | Slide 6 — proof of what accessible adult vaccination channels can achieve |
| **Shingles (Herpes Zoster) Burden in Europe** | **1.7m / year** | Slide 4 — major preventable adult disease burden |
| **OKP Pharmacy Eligibility Threshold (from 01.01.2027)** | **16+ years** | Slide 5–6 — subject to cantonal permit (`Art. 24 Abs. 3 HMG`) & 7 `Art. 4a Abs. 1bis` medical-order exceptions |

> [!quote] Canonical Counter Use Case (GSK Presentation Slide 10)
> *"Patient, 55 years old, wants flu and shingles vaccines today. Allowed together? Covered? Can I give it in my canton?"*
>
> **Booklet Counter Flow:** *"A patient brings a paper vaccination booklet. The pharmacist scans it, confirms one unclear entry and gets the status: what is up to date, which boosters are due and when."*

---

## 3. Three Mandatory Prototype Parts

Every team MUST deliver all three integrated components in one working prototype ([[Source P00 - GSK README & Pitch Presentation|Slide 9]]):

```mermaid
flowchart LR
    C["1. Counter Assistant (Core)<br/>Age · Canton · Health · History<br/>Adaptive Follow-Ups → <30s Sourced Verdict"]
    A["2. Part A — Patient Explainer<br/>Short, Neutral, Plain-Language Card<br/>DE / FR (+ IT / EN) · Bonus: QR / PDF"]
    B["3. Part B — Booklet Reader<br/>Scan Paper Booklet → Confirm Unclear Rows<br/>Up to Date · Booster Due · Catch-Up · Info Missing<br/>+ Show Calculation"]
    B -->|"Verified structured doses"| C
    C -->|"Language-neutral verdict & citations"| A
```

1. **Counter Assistant (Core):** The pharmacist enters or asks a person's situation (age, canton, health conditions, vaccination history). The tool asks only the follow-up questions that change the outcome, then answers: **due or not**, **which vaccine**, **allowed in this pharmacy or doctor needed**, **OKP coverage**, and **why** — with exact citations and a **"Show calculation"** explanation (required for ≥2 vaccines; we ship it for **all 8**).
2. **Part A — Patient Explainer:** A short, brand-neutral, plain-language explanation the pharmacist can show on screen or hand to the patient (what it protects against, why recommended, common side effects, expected cost). QR code / PDF handout is an explicit bonus.
3. **Part B — Booklet Reader:** The pharmacist photographs or uploads a handwritten paper vaccination booklet. The tool extracts entries, flags unclear/illegible rows for confirmation (never guesses!), and outputs per-vaccine status: **`Up to date`** | **`Booster due`** | **`Catch-up needed`** | **`Information missing`**.

---

## 4. Scope: All 8 Mandatory Vaccines (+ Bonus Booklet Vaccines)

> [!warning] Kick-Off Scope Expansion Caught!
> The pre-event Hack League webpage listed 6 core vaccines (*"final list is confirmed at the kick-off"*). **GSK's frozen [[00_README.pdf#page=1|00_README.pdf p. 1]], [[Source T01 - Frozen 26-Canton Table (02-12-2026)|02_Cantonal_table.xlsx]], and Slide 12 confirm ALL 8 mandatory vaccines** (`26 cantons × 8 vaccines = 208 rules`).

| # | Mandatory Vaccine (Detailed Status, Math & Cantonal Rule) | Vault Note | High-Impact Trap Preview |
| :-: | :--- | :--- | :--- |
| 1 | **Influenza** *(Saisonale Grippe / Grippe saisonnière)* | [[Influenza (Seasonal Flu)]] | High-dose SL limit (`≥75` or `65–74 + risk`), `BMI ≥ 40`, postpartum `≤4w`, cocooning self-pay ([[Trap 13 - High-Dose Flu SL Limit, Postpartum, and Breastfeeding]]) |
| 2 | **COVID-19** *(SARS-CoV-2)* | [[COVID-19]] | `≥6m` interval post-shot/infection, `BMI ≥ 35`, 2nd-trimester pregnancy start, HSCT 3+1 restart ([[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]]) |
| 3 | **Tick-Borne Encephalitis (FSME / TBE)** | [[Tick-Borne Encephalitis (FSME)]] | Swiss **10-year** booster (not 3–5y SmPC!), **only [[Canton TI - Ticino\|TI]]** is non-risk (**[[Canton GE - Genève\|GE]] IS risk since 2024**), hidden 4th ID dose ([[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]) |
| 4 | **Herpes Zoster (Shingles / Gürtelrose / Zona)** | [[Herpes Zoster (Shingles)]] | Healthy `50–64` self-pay; `≥50`/`≥18` risk requires Rx; prior `Zostavax®` still needs 2× RZV; `NE >65` & `VD` follow-up only ([[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]]) |
| 5 | **Diphtheria, Tetanus, Pertussis Booster (± Polio)** | [[Diphtheria Tetanus Pertussis (dTpa Polio)]] | **Age-at-last-shot** rule (`+20y` vs `+10y`), pure `dT` stockout, `FR`/`VD` no-IPV ban, wound-tetanus carve-out ([[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]], [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]) |
| 6 | **Pneumococcal (PCV)** | [[Pneumococcal (PCV)]] | `16–17y` OKP gap, `PCV21` SL rule, `01.01.2023–31.12.2025` Zusatzimpfung window, post-PCV15 = PCV21 only, CKD Stage 3 vs 4 conflict ([[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]], [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]]) |
| 7 | **Meningococcal (ACWY & B)** | [[Meningococcal (ACWY & B)]] | Cutoff `<20` (day before 20th birthday), 2× ACWY for risk, `Bexsero®` off-label `≥25y`, single-case MenB PEP conflict ([[Trap 11 - Meningococcal Quadruple Trap]]) |
| 8 | **RSV (Respiratory Syncytial Virus)** | [[RSV (Respiratory Syncytial Virus)]] | **Zero autonomous OKP shots in 2027**, Sept 2026 3-tier shift (`18–64` / `65–74` / `≥75`), maternal once-in-a-lifetime `32+0–36+0` SSW ([[Trap 01 - RSV Zero Autonomous OKP Paradox]], [[Trap 02 - RSV Sept 2026 Three-Tier Update]], [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]]) |
| + | **Bonus Vaccines** *(MMR, Hep A/B, HPV, Travel)* | [[Bonus Vaccines (MMR, Hep A-B, HPV, Travel)]] | Parsed from booklets (`B1–B5`, e.g., `Infanrix hexa` silently delivering HBV in [[Booklet B5 - Léa Morand (VD, FR)\|B5]]!) |

---

## 5. Frozen GSK Data Pack Inventory (`02.12.2026`)

> [!danger] Strict Hierarchy & Confidentiality Rules ([[00_README.pdf#page=1|00_README.pdf pp. 1–2]])
> 1. **Official Documents Always Win:** *"If anything in this pack, in a model's answer or in your own logic disagrees with them, the official document wins."*
> 2. **Cantonal Law Prevails Over pharmaSuisse:** Where cantonal text and `pharmaSuisse` (11.11.2026) differ, the cantonal text governs (most famously [[Canton NE - Neuchâtel]]).
> 3. **Keep the Pack Internal & Fictional Only:** Never share `data/` outside the team (keep `data/` `.gitignore`d). All patients (`B1–B5`), practices, and lot numbers are fictional — never upload real personal health data!

| Pack ID | File / Folder | Vault Source Note | Purpose in 3-Layer Engine |
| :---: | :--- | :--- | :--- |
| **P00** | [[00_README.pdf]] & `05_GSK_PRESENTATION.pptx` | [[Source P00 - GSK README & Pitch Presentation]] | Rules of engagement, reference date `05.12.2026`, rubric, Slide 14 unseen exam format |
| **D01** | [[BAG_Schweizerischer_Impfplan_2026_DE.pdf]] (50 pp., Feb 2026) | [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] | **Layer 1 (Clinical):** Indications, schedules, catch-up, co-admin, pregnancy, anticoagulation |
| **D02** | [[BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf]] (21 pp., `01.01.2027`) | [[Source D02 - KLV Art 12a Reference Document 2027]] | **Layer 2 (OKP):** Exhaustive legal reimbursement list, SL & age limits, exclusions |
| **D03** | [[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf]] (7 pp., AS 2026 336) | [[Source D03 - BAG Commentary KLV Amendments 2026-2027]] | **Layer 3 (Federal Pharmacy):** `Art. 4a Abs. 1 Bst. e` & all 7 `Abs. 1bis` Rx exceptions + wound-tetanus carve-out |
| **D04** | [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]] (1 p., `11.11.2026`) | [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]] | Secondary cantonal overview cross-checked against cantonal ordinances |
| **D05** | [[BAG_Bulletin_2026_RSV_Impfempfehlung.pdf]] (12 pp., `29.09.2026`) | [[Source D05 - BAG Bulletin 2026 RSV Recommendation]] | **Supersedes Feb 2026 Impfplan** for RSV 3-tier adult indications + confirms 0% non-pregnant OKP |
| **T01** | `02_Cantonal_table.xlsx` (`Overview`, `Rules`, `National_2027`) | [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] | **Layer 3 (Cantonal):** 208 rules (`171 Y · 5 F · 32 N`) frozen `02.12.2026` |
| **B1–B5** | `03_Vaccination_booklets/` (12 spreads, `1920 × 1404`) | [[Booklets Index]] | 5 fictional booklets across `ZH (DE)`, `NE (FR)`, `BE (DE)`, `VS (DE)`, `VD (FR)` |
| **L01–L04** | `04_Sources_metadata.xlsx` Approved Links | [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)]] | `Infovac` (Part A), `Swissmedicinfo` (SmPC), `BAG Impfplan` & `BAG OKP` portals |

---

## Related Notes

- [[Welcome]] · [[Challenge & Pitch Index]] · [[00 - GSK Challenge Master Board.canvas]]
- [[Judging Rubric & Scoring Strategy]] · [[Six Non-Negotiable Guardrails & Legal Compliance]]
- [[Six Unfair Edges & Cut List]] · [[Live Unseen Jury Exam Playbook]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]] · [[Co-Administration, Pregnancy & Technical Rules]]
- [[Vaccines Index]] · [[Cantons Index]] · [[Jury Traps Index]] · [[Booklets Index]] · [[Official Sources Index]]
