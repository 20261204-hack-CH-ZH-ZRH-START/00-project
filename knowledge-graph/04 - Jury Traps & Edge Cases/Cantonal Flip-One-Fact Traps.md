---
type: trap
trap_id: "C01"
trap_category: "Cantonal Conflict"
severity: "Critical"
vaccines_affected:
  - "All 8 Mandatory Vaccines"
  - "Herpes Zoster (Shingles)"
  - "Pneumococcal (PCV)"
  - "Meningococcal (ACWY & B)"
  - "Diphtheria Tetanus Pertussis (dTpa Polio)"
  - "RSV (Respiratory Syncytial Virus)"
  - "COVID-19"
source_docs:
  - "T01"
  - "D04"
  - "KLV-Komm26"
  - "KLV-Ref27"
engine_status: "Verified in Engine (Vitest)"
aliases:
  - "Cantonal Flip-One-Fact Traps"
  - "Top 10 Kantons-Fallen (Flip-One-Fact)"
  - "Pièges cantonaux (changement d'un seul fait)"
  - "26-Canton Edge Cases Synthesis"
tags:
  - gsk/trap
  - gsk/trap/c01
  - gsk/layer/cantonal
  - gsk/layer/pharmacy
  - gsk/conflict/canton-vs-pharmasuisse
---

# Cantonal Flip-One-Fact Traps (All 10 Live Jury Stress Tests)

> [!danger] Jury Killer Summary
> In the live exam, the jury takes a passing pharmacy scenario and **flips ONE single variable** — canton, age by 1 year, adding Polio (`IPV`), Dose 2 → Dose 1, pregnancy, autoimmune disease, or missing booklet — to test whether our decision engine truly models **all 208 rules (`26 cantons × 8 vaccines`) + `Art. 4a Abs. 1bis KLV`** rather than guessing from a flat summary!
> Remember: **Influenza, COVID-19, and FSME** are allowed in **26/26** cantons (with [[Canton AG - Aargau|AG]] COVID-19 SmPC age nuance), while the **5 variable vaccines** (`RSV` 11/26, `Meningococcal` 18+1F/26, `Pneumococcal` 19+1F/26, `Herpes Zoster` 22+1F/26, `dTpa` 23+2F/26) hide **all 10 cantonal traps below**!

---

## Master Overview — The 10 Cantonal Flip-One-Fact Jury Traps

| # | Trap Name | Baseline Case (Allowed) | **Flip ONE Fact** | New Outcome & Exact Reason |
|---|---|---|---|---|
| **1** | **Neuchâtel Shingles Age Cliff (`NE\|HZ`)** | Healthy 66y wants Shingrix® in [[Canton NE - Neuchâtel\|NE]] → **ALLOWED** (no Rx) | Age **`66 → 64`** (or `55`) | **BLOCKED (Doctor only)!** `NE` `Arrêté 05.09.2023` sets **`Min. age = 65`** — **prevails over** [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1\|pharmaSuisse 11.11.2026]] (16+)! |
| **2** | **Neuchâtel vs pharmaSuisse (`NE\|Pneu` & `NE\|Men`)** | Healthy 65y wants Pneumococcal in [[Canton BE - Bern\|BE]] or [[Canton JU - Jura\|JU]] → **ALLOWED** | Switch canton → **[[Canton NE - Neuchâtel\|NE]]** | **BLOCKED (Doctor only)!** pharmaSuisse marks `NE` Green for BOTH Pneu & Men, **but `NE`'s binding arrêté omits both — cantonal law prevails!** |
| **3** | **Polio Combination Trap (`FR`/`VD` `dTpa` → `dTpa-IPV`)** | Healthy 28y wants `dTpa` booster in [[Canton FR - Fribourg\|FR]] (or follow-up `dTpa` in [[Canton VD - Vaud\|VD]]) → **ALLOWED** | Add **Polio (`dTpa-IPV`)** | **BLOCKED (Doctor only)!** Both [[Canton FR - Fribourg\|FR]] and [[Canton VD - Vaud\|VD]] **prohibit `IPV`/Polio in pharmacies** — NO `dTpa-IPV` combo! |
| **4** | **Dose 1 vs Dose 2 (`VD\|HZ`, `GR\|dTpa/Pneu/Men`) + `LU` Repeal** | 68y in [[Canton VD - Vaud\|VD]] got Shingrix® Dose 1 at doctor, wants **Dose 2** at pharmacy → **ALLOWED** | Flip **Dose 2 → Dose 1** (or try Dose 1 Pneu/Men/dTpa in [[Canton GR - Graubünden\|GR]]) | **BLOCKED for Dose 1 (Doctor required)!** Exact 5 follow-up-only cells (`VD`: HZ, dTpa; `GR`: dTpa, Pneu, Men). *Bonus flip to [[Canton LU - Luzern\|LU]]: **ALLOWED** — `LU` repealed its 2020 follow-up rule on `01.05.2025`!* |
| **5** | **Generic Swiss-Plan RSV (`AR/TG/UR` & `ZG` vs `ZH/BE/LU`)** | 76y wants RSV (self-pay) in [[Canton ZH - Zürich\|ZH]], [[Canton BE - Bern\|BE]], or [[Canton LU - Luzern\|LU]] → **ALLOWED** | Switch canton → **[[Canton TG - Thurgau\|TG]]**, **[[Canton UR - Uri\|UR]]**, **[[Canton AR - Appenzell Ausserrhoden\|AR]]**, or **[[Canton ZG - Zug\|ZG]]** | **BLOCKED (Doctor only)!** `AR/TG/UR` have generic Swiss-plan text + pharmaSuisse Red (conservatively excluded); `ZG` froze its Swiss-plan list on **`21.12.2023`** (pre-RSV)! *(And remember: 0% OKP for non-pregnant RSV everywhere!)* |
| **6** | **Pregnancy 3-Way Cantonal + Federal Split** | Healthy non-pregnant 30y wants `dTpa` (or Flu) → **ALLOWED** without Rx + OKP (2027) | Flip **Non-pregnant → Pregnant** | **3-WAY SPLIT**: (a) [[Canton AG - Aargau\|AG]], [[Canton BL - Basel-Landschaft\|BL]], [[Canton SG - St. Gallen\|SG]], [[Canton SO - Solothurn\|SO]], [[Canton TI - Ticino\|TI]] = **Cantonal BAN**; (b) [[Canton AR - Appenzell Ausserrhoden\|AR]], [[Canton ZH - Zürich\|ZH]] = **Rx-only carve-out**; (c) [[Canton BS - Basel-Stadt\|BS]], [[Canton GE - Genève\|GE]], [[Canton TG - Thurgau\|TG]], etc. = **Federal `Art. 4a Abs. 1bis` STILL requires Rx for OKP!** |
| **7** | **Autoimmune / Immunodeficiency (`ZH/AR/SG/TI` & `GR\|HZ`)** | 67y healthy wants Shingrix® in [[Canton GR - Graubünden\|GR]] or [[Canton ZH - Zürich\|ZH]] → **ALLOWED** | Flip to **55y with Rheumatoid Arthritis / Immunodeficiency** (OKP-covered ≥ 50y!) | **TRIPLE BLOCK!** (a) `GR\|HZ` requires **immunocompetent persons**; (b) [[Canton ZH - Zürich\|ZH]], [[Canton AR - Appenzell Ausserrhoden\|AR]], [[Canton SG - St. Gallen\|SG]] exclude **BOTH immunodeficiency AND autoimmune disease** ([[Canton TI - Ticino\|TI]] excludes immunocompromised); (c) Federal `Art. 4a Abs. 1bis` mandates **Rx for immunodeficiency** nationwide! |
| **8** | **Basic Catch-Up vs Booster & Lost Booklet (`National_2027`)** | 30y in [[Canton ZH - Zürich\|ZH]] with complete record wants `dTpa` booster in 2027 → **ALLOWED** + OKP | Flip **Booster → Primary Catch-Up** OR **Lost Booklet (`unbekannter Impfstatus`)** | **OKP BLOCKED WITHOUT RX!** `Art. 4a Abs. 1bis KLV` explicitly mandates a **doctor's order** for BOTH primary `dT/IPV` catch-up AND unknown vaccination status! |
| **9** | **Aargau COVID-19 Age vs Federal OKP Age (`AG\|COVID-19`)** | 16y risk patient wants COVID-19 in [[Canton AG - Aargau\|AG]] (2027) → **ALLOWED** + OKP | Flip age **`16 → 14`** (or flip vaccine **COVID-19 → Flu/FSME** at age 14) | **TWO-AXIS SPLIT!** In [[Canton AG - Aargau\|AG]], COVID-19 uniquely defers minimum age to **product SmPC** (unlike Flu/FSME/HZ/dTpa strictly ≥ 16), **YET Federal `National_2027` strictly enforces `≥ 16 years` for OKP pharmacy coverage!** |
| **10** | **Adjacent-Canton Asymmetries (`GL`, `JU`, `TI`)** | (a) `dTpa` in [[Canton SZ - Schwyz\|SZ]]/[[Canton ZH - Zürich\|ZH]]; (b) Pneumococcal in [[Canton JU - Jura\|JU]]; (c) RSV in [[Canton TI - Ticino\|TI]] | (a) Cross to **[[Canton GL - Glarus\|GL]]**; (b) Flip **Pneu → Men** in **[[Canton JU - Jura\|JU]]**; (c) Audit provenance of **`TI\|RSV`** | (a) **`GL`** is the **ONLY canton in Switzerland where even plain `dTpa` is NOT allowed**! (b) **`JU`** allows Pneumococcal (`pharmaSuisse-only`) but **BLOCKS Meningococcal**! (c) **`TI\|RSV`** is **`pharmaSuisse-only`** (absent from 2024 circular!) + **ONLY `TI` is outside the Swiss FSME risk area!** |

---

## Deep-Dive Breakdown of All 10 Flip-One-Fact Traps

### 1. Neuchâtel Shingles Age Cliff (`NE|HZ`)
- **Exact Rule**: [[Canton NE - Neuchâtel]] (`Arrêté fixant la liste des vaccins pouvant être administrés par les pharmaciens`, `05.09.2023`) is the **ONLY row out of all 208 rules** with `Min. age != 16` (`Min. age = 65` — *"Only persons over 65"*).
- **The Trap**: [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1|pharmaSuisse 11.11.2026]] displays a plain green cell at age `16` for `NE|HZ`. A 64-year-old healthy patient (or 55-year-old risk patient) is **BLOCKED** in NE pharmacies without a doctor — cantonal law prevails! (See also [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]] and [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]].)

### 2. Neuchâtel Cantonal Law vs pharmaSuisse Conflict (`NE|Pneu` & `NE|Men`)
- **Exact Rule**: In [[Canton NE - Neuchâtel]], BOTH **Pneumococcal** and **Meningococcal** are **Not in cantonal list (Doctor only)** under the `05.09.2023` arrêté, directly contradicting pharmaSuisse's green cells (`11.11.2026`).
- **Live Demo Impact**: Directly affects **[[Booklet B2 - Pierre-Alain Rochat (NE, FR)]]** (age 67, Neuchâtel): his missing **Pneumococcal (`PCV20`/`PCV21`)** vaccine MUST be referred to Dr. Vuillème, while disclosing the pharmaSuisse mismatch transparently!

### 3. Polio (`IPV`) Combination Vaccine Ban (`FR` & `VD` vs `GL` vs `GR`)
- **Exact Partition Across All 26 Cantons**:
  - **[[Canton FR - Fribourg|FR]]**: `dTpa` **Allowed**, **Polio (`IPV`) NOT allowed** → **NO `dTpa-IPV` (`Boostrix® Polio`, `Revaxis®`)!**
  - **[[Canton VD - Vaud|VD]]**: `dTpa` **Follow-up doses only**, **Polio (`IPV`) NOT allowed** → Double trap (follow-up only AND strictly `dTpa` without `IPV`)!
  - **[[Canton GL - Glarus|GL]]**: **NEITHER `dTpa` NOR `IPV`** allowed (only canton where even plain `dTpa` is red!).
  - **[[Canton GR - Graubünden|GR]]**: Both `dTpa` and `IPV` **Follow-up doses only** (`*`).
  - **Other 22 cantons**: Both `dTpa` and `dTpa-IPV` Allowed (subject to general conditions & federal 2027 Rx rules).
- **Why It Matters**: Because **pure bivalent `dT` is out of stock in Switzerland** ([[BAG_Schweizerischer_Impfplan_2026_DE.pdf#page=7|IP26 p. 7 Fn. 13]]; see [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]]), pharmacists routinely substitute `dTpa-IPV` or `dT-IPV` — which is **ILLEGAL in [[Canton FR - Fribourg|FR]] and [[Canton VD - Vaud|VD]] pharmacies**!

### 4. Follow-Up Doses Only (Exact 5 Cells) & The Lucerne (`LU`) Historical Repeal
- **Exact 5 Follow-Up-Only Cells (First Dose MUST Be by Doctor)**:
  1. [[Canton GR - Graubünden|GR]] — `dTpa` (± Polio)
  2. [[Canton GR - Graubünden|GR]] — `Pneumococcal` *(Clinical twist: adult PCV20/21 is a **single dose**, so first-time adult recipients practically MUST see a doctor!)*
  3. [[Canton GR - Graubünden|GR]] — `Meningococcal` *(Dose 1 Doctor; Dose 2 MenB allowed in pharmacy!)*
  4. [[Canton VD - Vaud|VD]] — `Herpes Zoster (Shingles)` *(Shingrix® Dose 1 Doctor; Dose 2 at 2 months allowed in pharmacy!)*
  5. [[Canton VD - Vaud|VD]] — `dTpa` *(Follow-up only AND NO `IPV`!)*
- **Stale Training-Data Killer — [[Canton LU - Luzern|Lucerne (LU)]]**: [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] explicitly warns that **`LU`'s old 2020 "follow-up only" clause was REPEALED effective `01.05.2025`**! Dose 1 IS allowed in `LU`!
- *(Bonus outside GSK-8 from pharmaSuisse PDF: `UR`/`GL`/`VD` have `Hep A/B/AB = *`; `JU` has `MMR = *`; `TI` has `Varizellen = *`; `VD` has **`HPV = >27 Jahre`** — the only custom text cell in the entire 26×16 PDF!)*

### 5. Generic Swiss-Plan RSV Split (`AR/TG/UR` & `ZG` vs `BE/BL/BS/LU/SO/VS/ZH`)
- **The 11 RSV-Allowed Cantons**: [[Canton BE - Bern|BE]], [[Canton BL - Basel-Landschaft|BL]], [[Canton BS - Basel-Stadt|BS]], [[Canton GE - Genève|GE]], [[Canton LU - Luzern|LU]], [[Canton NW - Nidwalden|NW]]*, [[Canton SO - Solothurn|SO]], [[Canton SZ - Schwyz|SZ]], [[Canton TI - Ticino|TI]]*, [[Canton VS - Valais|VS]], [[Canton ZH - Zürich|ZH]].
- **The Hidden Traps Among the 15 RSV-Blocked Cantons**:
  - **[[Canton AR - Appenzell Ausserrhoden|AR]], [[Canton TG - Thurgau|TG]], [[Canton UR - Uri|UR]]**: Cantonal text refers generically to the Swiss vaccination plan without naming RSV, **but pharmaSuisse marks RSV Red** → conservatively **Not in cantonal list (Doctor only)**! (See [[Epistemic Provenance & Conflict Handling]].)
  - **[[Canton ZG - Zug|ZG]]**: Decision of **`21.12.2023`** (in force `01.01.2024`) covers all vaccinations recommended in the Swiss plan **at the time of the decision** — freezing out RSV!
  - **[[Canton GR - Graubünden|GR]]**: Art. 9 follow-up catch-all cannot cover RSV because **RSV is a single-dose vaccine**!
  - **Layered Federal Reminder**: Even in the 11 RSV-allowed cantons, **OKP pays 0% for non-pregnant adults** ([[Trap 01 - RSV Zero Autonomous OKP Paradox]])!

### 6. Exhaustive 5-Way Cantonal Pregnancy Partition + Federal `Art. 4a Abs. 1bis` Overlay

| Pregnancy Category | Count | Cantons | Exact Legal Effect |
|---|---|---|---|
| **A. Explicitly Banned (No Rx Carve-Out)** | **5** | [[Canton AG - Aargau\|AG]], [[Canton BL - Basel-Landschaft\|BL]], [[Canton SG - St. Gallen\|SG]], [[Canton SO - Solothurn\|SO]], [[Canton TI - Ticino\|TI]] | **NOT allowed in pharmacy** → Refer to doctor / OB-GYN! |
| **B. Excluded UNLESS Prescribed (Rx Carve-Out)** | **2** | [[Canton AR - Appenzell Ausserrhoden\|AR]], [[Canton ZH - Zürich\|ZH]] | **Allowed in pharmacy ONLY WITH Doctor's Prescription** (and note `AR` bans RSV anyway!). With Rx, `ZH` pharmacy can vaccinate & bill OKP (2027). |
| **C. Cantonal General Conditions Not Checked (`pharmaSuisse-only`)** | **6** | [[Canton AI - Appenzell Innerrhoden\|AI]], [[Canton JU - Jura\|JU]], [[Canton NW - Nidwalden\|NW]], [[Canton OW - Obwalden\|OW]], [[Canton SH - Schaffhausen\|SH]], [[Canton VD - Vaud\|VD]] | Assume healthy, non-pregnant → verify cantonal rule & require Rx / doctor referral! |
| **D. Require "Healthy" / "Without Particular Risk"** | **10** | [[Canton BE - Bern\|BE]], [[Canton FR - Fribourg\|FR]], [[Canton GL - Glarus\|GL]], [[Canton GR - Graubünden\|GR]], [[Canton LU - Luzern\|LU]], [[Canton NE - Neuchâtel\|NE]], [[Canton SZ - Schwyz\|SZ]], [[Canton UR - Uri\|UR]], [[Canton VS - Valais\|VS]], [[Canton ZG - Zug\|ZG]] | Pregnancy treated as special risk → require doctor's Rx / refer to doctor! |
| **E. No Pregnancy Exclusion in Cantonal Summary** | **3** | [[Canton BS - Basel-Stadt\|BS]], [[Canton GE - Genève\|GE]], [[Canton TG - Thurgau\|TG]] | **Federal `Art. 4a Abs. 1bis KLV` STILL mandates a medical order for OKP coverage in pregnancy nationwide!** |

### 7. Immunodeficiency, Autoimmune Disease, Live Vaccines & Off-Label Bans
- **Immunodeficiency explicitly excluded (4 cantons + 1 vaccine cell)**: [[Canton AR - Appenzell Ausserrhoden|AR]], [[Canton SG - St. Gallen|SG]], [[Canton TI - Ticino|TI]], [[Canton ZH - Zürich|ZH]], PLUS **[[Canton GR - Graubünden|GR]] (Herpes Zoster)** (*"Immunocompetent persons, non-live vaccine only"*)!
- **Autoimmune disease explicitly excluded (3 cantons)**: **[[Canton AR - Appenzell Ausserrhoden|AR]], [[Canton SG - St. Gallen|SG]], [[Canton ZH - Zürich|ZH]]**! *(A patient with rheumatoid arthritis, MS, or IBD — even WITHOUT strong immunosuppressants — is excluded from autonomous pharmacy vaccination in `AR`, `SG`, `ZH`!)*
- **Off-label use explicitly excluded (1 canton)**: **[[Canton ZH - Zürich|ZH]]** — bans off-label `PCV20` in 18–64y and off-label `Bexsero®` in ≥ 25y!
- **Live vaccines explicitly excluded (2 cantons + 1 cell)**: [[Canton AR - Appenzell Ausserrhoden|AR]], [[Canton ZH - Zürich|ZH]], and [[Canton GR - Graubünden|GR]] (Herpes Zoster). (In pharmaSuisse PDF, `AG, AI, AR, GL, SG, ZH` ban BOTH `MMR` and `Varizellen`!)
- **Departmental Permit (1 canton)**: [[Canton TG - Thurgau|TG]] explicitly requires a cantonal departmental permit (`with departmental permit`).

### 8. Basic Catch-Up vs Booster & Missing Vaccination Booklet (`National_2027`)
- Even in the most permissive cantons ([[Canton ZH - Zürich|ZH]], [[Canton BE - Bern|BE]], [[Canton BS - Basel-Stadt|BS]], [[Canton GE - Genève|GE]]), **federal `Art. 4a Abs. 1bis KLV`** ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 pp. 3–4]]) blocks autonomous OKP billing for:
  - **Catch-up of primary immunization against Diphtheria, Tetanus, and/or Polio** (`Nachholimpfungen der Grundimmunisierung`);
  - **Unknown vaccination status without a booklet/documentation** (`unbekannter Impfstatus`);
  - **All post-exposure shots EXCEPT wound tetanus in completely primed adults** ([[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]]).

### 9. Aargau COVID-19 SmPC Age vs Federal 2027 OKP Minimum Age (`AG|COVID-19`)
- In [[Canton AG - Aargau|AG]], `Flu`, `FSME`, `HZ`, and `dTpa` strictly require **completed 16th year (`≥ 16`)**, whereas **`AG|COVID-19`** uniquely says **"Age per product information" (SmPC)** (e.g., 12+ for adolescent/adult mRNA formulations).
- **The Layer Split**: Cantonal permission in AG follows SmPC, **BUT Federal `National_2027` strictly sets `16 years` as minimum age for autonomous OKP pharmacy reimbursement** ([[BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf#page=3|KLV-Komm26 p. 3]])! Never conflate Layer 3a (Federal OKP age) with Layer 3b (Cantonal HMG age)!

### 10. Adjacent-Canton Hyper-Specific Asymmetries (`GL`, `JU`, `TI`)
- **[[Canton GL - Glarus|Glarus (GL)]]**: The **ONLY canton of 26** allowing just 3/8 GSK vaccines (`Flu`, `COVID-19`, `FSME`) and **disallowing even plain `dTpa`**! *(Plus older `2020` cantonal text caveat!)*
- **[[Canton JU - Jura|Jura (JU)]]**: **Allows Pneumococcal** (`6/8` allowed) **but BLOCKS Meningococcal** (and RSV) — the ONLY canton with `Pneumococcal = Allowed` and `Meningococcal = Not in cantonal list`! *(Plus `pharmaSuisse-only` provenance!)*
- **[[Canton TI - Ticino|Ticino (TI)]]**: Allows **8/8** GSK vaccines (incl. RSV!), **BUT**:
  1. `HZ`, `Pneumococcal`, `Meningococcal`, and **`RSV` rely purely on `pharmaSuisse-only`** (absent from 2024 circular)!
  2. Explicitly excludes **pregnant women** and **immunocompromised patients**!
  3. **ONLY [[Canton TI - Ticino|Ticino]] is outside the Swiss FSME risk area** (remember: [[Canton GE - Genève|Geneva (GE)]] IS an FSME risk area since 2024 — [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]])!

---

## Dual-Gate Evaluation Architecture (Layer 3a Federal × Layer 3b Cantonal)

```mermaid
flowchart TD
    A["Patient + Vaccine + Canton + Date"] --> B["Layer 3b: Cantonal HMG Gate<br/>(26 Cantons × 8 Vaccines = 208 Typed Rules)"]
    B --> B1{"Status in Canton?"}
    B1 -- "Not in cantonal list (32 cells)<br/>incl. NE Pneu/Men, GL dTpa, JU Men, AR/TG/UR/ZG RSV" --> X1["BLOCKED Cantonally → Doctor Only<br/>(Attach NE Conflict or AR/TG/UR Badge)"]
    B1 -- "Follow-up doses only (5 cells)<br/>GR: dTpa/Pneu/Men | VD: HZ/dTpa" --> B2{"Dose 1 or Follow-up?"}
    B2 -- "Dose 1" --> X1
    B2 -- "Follow-up (and check VD/FR no-IPV!)" --> C
    B1 -- "Allowed (171 cells)" --> B3{"Cantonal Overrides Met?<br/>• NE|HZ ≥ 65y • AG|COVID SmPC<br/>• FR/VD no IPV • GR|HZ immunocompetent<br/>• Pregnancy / ID / Autoimmune / Off-label"}
    B3 -- "Failed" --> X2["BLOCKED or Rx-Only per Canton<br/>(e.g., ZH/AR pregnancy w/ Rx)"]
    B3 -- "Passed" --> C["Layer 3a: Federal 2027 OKP Gate<br/>(Art. 4a Abs. 1 Bst. e & Abs. 1bis KLV)"]
    C --> C1{"Age ≥ 16 AND<br/>ZERO of the 7 Federal Rx Triggers?<br/>(ID, Unknown Status, Pregnancy, Live,<br/>Non-Tetanus PEP, dT/IPV Catch-up, Mpox)"}
    C1 -- "No" --> X3["OKP Requires Doctor's Order<br/>(Cannot Bill Autonomous OKP)"]
    C1 -- "Yes + OKP-Eligible Vaccine" --> OK["AUTONOMOUS OKP PHARMACY ELIGIBLE (01.01.2027)<br/>Franchise-Exempt • 10% Selbstbehalt<br/>+ Attach Provenance Badge (e.g., pharmaSuisse-only)"]
```

---

## Simulated Live Jury Flip-One-Fact Drills

> [!example]- Live Drill A: "Change Canton Bern (BE) → Canton Neuchâtel (NE) → Canton Graubünden (GR) → Canton Luzern (LU) for a healthy 66-year-old needing PCV20!"
> - **[[Canton BE - Bern|BE]]**: **Allowed autonomously + OKP (2027)** *(note secondary `apobern.ch` list provenance)*.
> - **[[Canton NE - Neuchâtel|NE]]**: **BLOCKED (Doctor only)** — NE arrêté `05.09.2023` omits Pneumococcal, **prevailing over pharmaSuisse Green**!
> - **[[Canton GR - Graubünden|GR]]**: **BLOCKED for Dose 1 (Doctor only)** — `GR|Pneumococcal` is **Follow-up doses only**, and adult PCV20 is a single-dose schedule!
> - **[[Canton LU - Luzern|LU]]**: **Allowed autonomously + OKP (2027)** — `LU` **repealed** its old 2020 follow-up-only rule on `01.05.2025`!

> [!example]- Live Drill B: "Healthy 25-year-old in Fribourg (FR) wants routine dTpa booster — now flip to `dTpa-IPV` — now move them across the border to Glarus (GL)!"
> - **[[Canton FR - Fribourg|FR]] + `dTpa`**: **Allowed autonomously + OKP (2027)** (`Boostrix®`).
> - **[[Canton FR - Fribourg|FR]] + `dTpa-IPV`**: **BLOCKED** — `FR` bans `IPV` (Polio) in pharmacies!
> - **[[Canton GL - Glarus|GL]] + plain `dTpa`**: **BLOCKED** — `GL` is the **only canton in Switzerland** where even plain `dTpa` is not in the cantonal list!

---

## Related Notes
- [[Cantons Index]]
- [[Epistemic Provenance & Conflict Handling]]
- [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]]
- [[Trap 11 - Meningococcal Quadruple Trap]]
- [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]]
- [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]]
- [[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Live Unseen Jury Exam Playbook]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11]]
- [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
- [[26 Cantons Matrix.base]]
