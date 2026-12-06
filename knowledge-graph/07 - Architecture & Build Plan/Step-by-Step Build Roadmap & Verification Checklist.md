---
type: architecture
layer: "Build & Verification"
status: "Implemented & Verified"
priority: P0 - Critical
aliases:
  - Build Roadmap & Verification Checklist
  - Golden Verification Matrix
  - Schritt-für-Schritt Bauplan & Prüfcheckliste
  - Feuille de Route & Checklist de Vérification
  - Pre-Demo Rehearsal Checklist
tags:
  - gsk/architecture
  - architecture/roadmap
  - testing/vitest
  - demo/rehearsal
---

# Step-by-Step Build Roadmap & Verification Checklist

> [!info] Execution Philosophy (~18.5 Hours Core Build + High-Intensity Red-Team Buffer)
> By ruthlessly cutting 11–14 hours of zero-rubric bloat (`zxing-wasm`, 5h SVG choropleth map, rule-patch JSON editor, full HL7 FHIR serializer, `PerformanceResourceTiming` dashboard, autonomous `codeExecution` loop — see [[Six Unfair Edges & Cut List]]), the team builds all **6 Surgical #1 Edges** cleanly and finishes with ample time to hammer-test all **208 cantonal cells**, all **15 PDF traps**, all **5 booklets (`B1–B5`)**, simulated **Unseen `B6`**, and **10+ live unseen question drills**!

---

## 1. Actionable 6-Step Build Plan (`/Users/lundrimazemi/Desktop/hackathon/hack-start`)

### Step 1 — Scaffold, Hygiene & API Key Sanity Check (~1.5h)
- [x] Initialize Next.js (App Router) + TypeScript + Tailwind CSS + Zod + Vitest inside `/Users/lundrimazemi/Desktop/hackathon/hack-start`.
- [x] Confirm `data/` is listed in `.gitignore` per [[Source P00 - GSK README & Pitch Presentation|00_README.pdf]] (internal hackathon use only!).
- [x] Remove any external web font imports (`next/font/google`) — use local system font stack so Airplane-Mode works with zero external requests.
- [x] Run `client.models.list()` against the team's `GEMINI_API_KEY` to verify active quota on **`gemini-4-hydrogen`**, **`gemini-3.8-flash`**, **`gemini-4-neon`**, and **`gemini-3.5-flash-lite`** (NEVER `gemini-2.5-flash` — shut down Dec 1, 2026!).
- [x] Verify optional `ANTHROPIC_API_KEY` access for **`claude-sonnet-5-5`** (`output_config: { effort: "low" }`); expose `GEMINI_MODEL_PASS1`, `PASS2_MODEL`, and `SLOT_EXTRACTOR_MODEL` in `.env.local`.

### Step 2 — Frozen Data ETL & Yellow-Highlight PDF Indexer (~2.5h)
- [x] Build `scripts/build-cantonal-pack.py` (or TS) to compile `data/02_Cantonal_table.xlsx` into Zod-validated `src/data/packs/pack-cantonal-26.json` containing all **26 typed `CantonPolicy` objects**, all **208 typed `CantonVaccineRule` objects**, and `National_2027` (`171 Allowed · 5 Follow-up · 32 Not in list · 0 mismatches`).
- [x] Compile `data/04_Sources_metadata.xlsx` (`D01–D05` titles/versions/dates/URLs + approved external links `L01–L04`) into `src/data/packs/pack-sources.json` with SHA-256 hashes of all 5 frozen PDFs.
- [x] Build `scripts/index-pdf-citations.py` using `PyMuPDF` (`fitz`) to render all cited pages of `D01–D05` to crisp local `.webp` images (`public/pdf-pages/`) and extract normalized `[0..1]` yellow-highlight bounding boxes into `src/data/packs/pack-pdf-highlights.json`.
- [x] Verify every citation ID maps cleanly to an existing `.webp` page and non-empty highlight rect (`0` broken citations!).

### Step 3 — Pure-TS Deterministic Kleene-K3 Rule Engine (~4.5h)
- [x] Implement `src/engine/kleene.ts` (`TRUE | FALSE | UNKNOWN | CONFLICT` truth tables with short-circuiting and automatic `missingFacts` extraction).
- [x] Implement all **8 mandatory vaccine evaluators** (`src/engine/vaccines/`): [[Influenza (Seasonal Flu)]], [[COVID-19]], [[Tick-Borne Encephalitis (FSME)]], [[Herpes Zoster (Shingles)]], [[Diphtheria Tetanus Pertussis (dTpa Polio)]], [[Pneumococcal (PCV)]], [[Meningococcal (ACWY & B)]], and [[RSV (Respiratory Syncytial Virus)]].
- [x] Bake in all **15 Forensic PDF Traps** (`Trap 01`–`Trap 15`), all **7 Federal `Art. 4a Abs. 1bis` mandatory-Rx exceptions**, and the **Wound-Tetanus autonomous carve-out** (`KLV-Komm26 p. 4`).
- [x] Implement the **Two-Canton model** (`pharmacyCanton` vs `exposureCanton` — ONLY `TI` is outside the Swiss FSME risk area; `GE` IS a risk area since 2024!).
- [x] Implement the **`05.12.2026 ↔ 01.01.2027`** policy date toggle (default `2026-12-05`).
- [x] Implement **`Show Calculation` `ProofNode` trees** for ALL 8 mandatory vaccines.
- [x] Implement **`<5ms` Live Fact-Flip Delta Diff (`src/engine/diff.ts`)** + **Same-Day Co-Admin Evaluator (`src/engine/coadmin.ts`)** (separate sites ≥2.5 cm, `AS01E` adjuvant counsel, anticoagulation IM 25G/2-min rule).
- [x] Implement `pack-ch-vacd-brands.json` (213+ Swiss brands, kerning alias fixer, Passive-Ig blocker, FR `DTP` guard, subtype ambiguity guard) + runtime **`assertBrandNeutral()`** linter (`src/engine/neutrality.ts`).
- [x] Implement 100% deterministic **DE / FR / IT / EN** template dictionaries driven purely by language-neutral enums and official verbatim passages.
- [x] Implement **`<200ms` Live In-Browser Audit Runner (`src/engine/audit.ts`)**.

### Step 4 — Validation Sandwich Booklet Reader & Glass-Box Question Bar (~4.5h)
- [x] Implement `src/lib/ocr/preprocess.ts`: EXIF rotation fix, **Auto Spine-Split (`Left 0..980`, `Right 940..1920`)**, full RGB preservation, and **Name/Street-only cover mask** (preserving DOB, PLZ/Ort, Sex, `Allergien`, and `Bemerkungen`).
- [x] Implement `src/lib/ocr/blur.ts`: 15-line **Laplacian variance sharpness detector** per `row_box_2d` relative to sibling rows on the same page.
- [x] Implement `POST /api/parse-booklet` (stateless, zero persistence): parallel Pass-1 (`gemini-4-hydrogen`, `thinkingLevel: "LOW"`, `MEDIA_RESOLUTION_HIGH`, `temperature: 0.0`, `box_2d`, `EXP` quarantine, `date_column_note`, `entry_provenance`, `is_crossed_out`) + selective blind Pass-2 (`claude-sonnet-5-5` `effort: "low"` or `gemini-4-neon` `ULTRA_HIGH`) on flagged crops only.
- [x] Implement `src/lib/ocr/guards.ts`: product-overrides-section-header (`B2`/`B3` COVID-in-Flu, `B5` `Infanrix hexa`), chronological ISO sort (`B3`), Swiss date + 2-digit year + Roman numeral month (`19.II.16`), temporal launch-year sanity checks, and `CH VACD` canonicalization.
- [x] Wire **Mode C Offline Fail-Safe** (realistic `B1–B5` fixtures preserving blur/Amber HITL workflow if Wi-Fi drops!).
- [x] Implement `POST /api/extract-slots` (`gemini-3.5-flash-lite` `MINIMAL` or `gemini-4-hydrogen` `LOW`, `<0.8s`) + **`src/lib/ocr/slotFallback.ts`** deterministic offline DE/FR/EN regex parser.

### Step 5 — 3-Layer `<30s` Counter UI, Part A Explainer & Stage Audit Modal (~4h)
- [x] Build **Layer 1 Counter Cockpit**: Sticky header (`Pharmacy Canton`, `Exposure Canton`, `DE|FR|IT|EN`, `05.12.2026 ↔ 01.01.2027`, `0B Stored · 0 Brands`, `[Shred & Next Patient]`), Glass-Box Question Bar + Editable Fact Chips + Live Fact-Flip Delta Banner, Cropped-Row HITL Verification Strip (Amber abstention lock), Adaptive Minimal Triage Pills (`+ Healthy Adult` 1-click), 8 Priority Vaccine Cards (`3-Pill Status` + `Epistemic Provenance` + Side-by-Side Conflict Card + `Show Calculation` + clickable Source Chips), and Same-Day Co-Admin Card.
- [x] Build **Layer 2 Slide-Over Drawers**: Official Yellow-Highlighted PDF Viewer (`<50ms` `.webp` + yellow bbox + `L01–L04` links) + Fast **26-Canton Comparison Pill Grid (`Y/F/N/!`)**.
- [x] Build **Part A Easy-Read Patient Card**: 3-question plain-language layout (DE/FR/IT/EN), **3-Tier Cost Clarity**, `L01` Infovac link, clean `@media print` sheet, **Client-Side QR `.ics` Dose-2 Reminder**, and **1-Click Zero-PII GP Handoff Slip**.
- [x] Build **Layer 3 Live Stage Audit Modal**: 1-click `[Run Live Audit]` displaying live `<200ms` pass results.

### Step 6 — Exhaustive Verification, Red-Teaming & Rehearsal (~1.5h + buffer)
- [x] Execute full Vitest Golden Suite (`npx vitest run`) — require **100% pass, 0 warnings, 0 brand leaks, 0 DE/FR diffs**.
- [x] Run `npm run build` production check (zero TypeScript or Next.js build errors).
- [x] Run end-to-end browser smoke test across all 5 sample booklets (`B1–B5`) + 10+ unseen DE/FR counter questions + Airplane-Mode test.

---

## 2. Golden Vitest Verification Matrix

Every item below MUST have an explicit automated Vitest assertion (and run inside the in-browser `<200ms` Stage Audit):

### 2.1 All 208 Cantonal Rules (`26 × 8`)
- [x] Global counts exact: **171 Allowed · 5 Follow-up only (`GR`: dTpa/Pneu/Men; `VD`: HZ/dTpa) · 32 Not in cantonal list**.
- [x] **`NE` triple conflict (`Cantonal prevails over pharmaSuisse`):** `NE|HZ` age 64 → Blocked (`Min. age = 65`), age 65 → Allowed; `NE|Pneumococcal` → Blocked (Doctor only); `NE|Meningococcal` → Blocked (Doctor only) — all 3 surface side-by-side conflict record!
- [x] **`FR` & `VD` Polio ban:** `dTpa` allowed (`VD` follow-up only), `dTpa-IPV` **BLOCKED**.
- [x] **`GL` sole plain-dTpa ban:** Only `Flu, COVID, FSME` allowed; even plain `dTpa` blocked.
- [x] **`GR|HZ` immunocompetent-only:** 68yo healthy allowed; 55yo or 68yo immunocompromised blocked in `GR`!
- [x] **`AG|COVID-19` SmPC vs OKP split:** Age 14 allowed per cantonal SmPC note, **blocked from 2027 OKP** (requires ≥16!).
- [x] **`AR, TG, UR` RSV conservative exclusion** & **`ZG` frozen 21.12.2023 plan** → RSV blocked.
- [x] **`JU` Pneu vs Men split:** Pneumococcal allowed, Meningococcal blocked.
- [x] **`LU` 01.05.2025 repeal:** All 8/8 allowed including Dose 1 (NOT follow-up only!).
- [x] **Pregnancy 5-way cantonal + Federal 2027 overlay:** `AG/BL/SG/SO/TI` explicitly banned; `AR/ZH` allowed ONLY with Rx; `AI/JU/NW/OW/SH/VD` unverified caveat; `BS/GE/TG` still require Rx for 2027 OKP (`Art. 4a Abs. 1bis`)!
- [x] **Autoimmune (`AR, SG, ZH`)** & **Off-label (`ZH`)** & **Departmental permit (`TG`)** flags verified.
- [x] **58 `pharmaSuisse-only` rows** (`AI/JU/NW/OW/SH/VD` 48 + `GL` 4 + `SG` 2 + `TI` 4 incl. `TI|RSV`) & older texts (`GL 2020`, `SG 2021`, `TI 2024`) emit epistemic caveat badges.

### 2.2 All 15 Forensic PDF Jury Traps
- [x] [[Trap 01 - RSV Zero Autonomous OKP Paradox]] — 0 autonomous OKP RSV patients nationwide.
- [x] [[Trap 02 - RSV Sept 2026 Three-Tier Update]] — `≥75` all | `65–74` High Risk | `18–64` Very High Risk (no diabetes / solid tumor / biologics mono / nursing home).
- [x] [[Trap 03 - Maternal RSV Once-in-a-Lifetime Rule]] — ≥18y, `32+0–36+0 SSW`, EDD Oct–Mar, once only (2nd pregnancy → newborn mAb!).
- [x] [[Trap 04 - Pertussis and Flu Cocooning OKP Exclusion]] — Clinically recommended, 0% OKP; pertussis catch-up OKP ends day before 26th birthday.
- [x] [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]] — 16–17yo high-risk excluded from OKP; 18–64 OKP requires SL PCV21 (not off-label PCV20).
- [x] [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]] — ≥65 OKP window `01.01.2023–31.12.2025`; post-PCV15 = **PCV21 ONLY**.
- [x] [[Trap 07 - Multi-Vaccine Organ Cutoffs and CKD Conflict]] — CKD Stage 4 (`IP26`) vs Stage 3 (`KLV`) conflict card; BMI ≥35 (COVID) vs ≥40 (Flu); GOLD II vs 3; NYHA II vs III.
- [x] [[Trap 08 - dT Age-at-Last-Shot Rule and Pure dT Stockout]] — Age at last shot decides +10y vs +20y; pure `dT` stockout substitution respects FR/VD IPV ban.
- [x] [[Trap 09 - Wound Tetanus Carve-Out and UVG Priority]] — ≥3 doses wound tetanus autonomous OKP carve-out (`KLV-Komm26 p. 4`); UVG/MV priority; `<3 doses` / humoral ID + dirty wound → TIG + doctor.
- [x] [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]] — Healthy 50–64 self-pay; ≥50 risk & ≥18 ID require doctor's order; prior `Zostavax®` → full 2-dose RZV ≥2m later.
- [x] [[Trap 11 - Meningococcal Quadruple Trap]] — Healthy `<20` cutoff; risk = 2 doses ACWY + q5y; `Bexsero®` off-label ≥25y; MenB single-case PEP `IP26` vs `KLV` conflict.
- [x] [[Trap 12 - FSME Ticino Nuance and Hidden 4th Primary Dose]] — ONLY `TI` non-risk (`GE` IS risk!); TI residents visiting other cantons OKP-covered; 10y Swiss booster; optional 4th primary dose for ID (`KLV-Ref27 p. 14`).
- [x] [[Trap 13 - High-Dose Flu SL Limit, Postpartum, and Breastfeeding]] — High-dose SL only ≥75 or 65–74+risk; postpartum ≤4w OKP & non-pregnant; breastfeeding safe for all 8.
- [x] [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]] — Franchise-exempt since `01.01.2026`, 10% `Selbstbehalt` stays; `01.01.2027` pharmacist reform; `NE` cantonal prevails.
- [x] [[Trap 15 - Unknown Status Rx Gate, Anticoagulation IM, and COVID 6m]] — Missing record → doctor needed; anticoagulation → IM 25G/≥2 min; COVID ≥6m post-dose/infection & HSCT 3+1.

### 2.3 All 5 Frozen Booklets (`B1–B5` on `05.12.2026`) + Simulated Unseen `B6`
- [x] **[[Booklet B1 - Laura Meier (ZH, DE)|B1]] (34f, ZH, DE):** FSME booster OVERDUE (`19.II.16`/`19.11.16` both >10y); dTpa up to date (`2037`); kerning (`Comimaty`, `DTPa-dPV`, `MMR-dd`) normalized; 2-dose adolescent Hep B = COMPLETE; `EXP` dates quarantined.
- [x] **[[Booklet B2 - Pierre-Alain Rochat (NE, FR)|B2]] (67m, NE, FR):** `Spikevax LP.8.1` rescued from Flu table; dTpa OVERDUE (`2004`); Flu & COVID due; **Shingles Dose 2 TOO EARLY by 10 days (due `15.12.2026`)** + QR `.ics` ready; **Pneumococcal ≥65 hits `NE` Conflict → Doctor only!**; FSME missing.
- [x] **[[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3]] (78f, BE, DE):** `Allergien: Penicillin?` extracted; `1968 lt. Pat.` provenance flagged; non-chronological rows sorted; `Comirnaty` rescued from Flu table; `Pneumovax 23` (PPV23) → **PCV20/21 DUE**; Shingles COMPLETE; FSME overdue; Flu ≥75 high-dose & COVID due; **RSV ≥75 due (`BE` allows, 0% OKP Self-Pay!)**; dT `16.03.2010` (age 61 → age-at-last-shot nuance surfaced).
- [x] **[[Booklet B4 - Daniel Furrer (VS, DE)|B4]] (45m, VS, DE):** **`?.06.2013 | Dukor.. 2x` triggers Laplacian blur + Pass-2 → AMBER ABSTENTION LOCK (never hallucinates!)**; dTpa overdue (`14.09.2026`); **FSME incomplete 2/3 → Dose 3 catch-up NOW (no restart!)**; `Twinrix` 3× complete; missing MMR page flagged for 1981-born.
- [x] **[[Booklet B5 - Léa Morand (VD, FR)|B5]] (19f, VD, FR):** **`Infanrix hexa®` (4×) expands to 4 HBV doses** → Hep B COMPLETE; 2-dose HPV `<15y` COMPLETE; dTpa up to date (`2032`); MenACWY up to date; **`12.09.2026 1/2 Bexsero` → MenB Dose 2/2 DUE NOW (age 19 <20) → BLOCKED in `VD` (Doctor only!)**; FSME missing.
- [x] **[[Unseen Booklet B6 - Predictions & Hardening|Simulated Unseen `B6` Suite]]:** Non-empty `Bemerkungen` (33 SSW pregnancy / MTX immunosuppression), Italian booklet headers (`Dati personali`, `MPR`, `Osservazioni`), Canton `TI` non-FSME check, age `15` (`<16` pediatrician referral), `Zostavax®`, `PCV13`/`PCV15`, `Tetagam®` passive Ig excluded, FR raw `DTP` pertussis warning, crossed-out `annuliert` row ignored, and severe egg/PEG anaphylaxis flag.

### 2.4 Cross-Cutting Safety Assertions
- [x] **`DE ≡ FR` Parity Suite:** Every test case run in both `de` and `fr` asserts `0` diffs across clinical statuses, cantonal permissions, OKP tiers, due dates, and citation IDs.
- [x] **Neutrality Linter Suite:** `assertBrandNeutral()` passes with **`0 / 213` leaks** across all clinician verdicts, `Show Calculation` trees, patient explainers, GP slips, and QR `.ics` payloads.

---

## 3. Pre-Demo Stopwatch Rehearsal & Live Stage Checklist

- [x] **Stopwatch Check 1 (Unseen Counter Question):** Free-text question → Fact Chips → 8-vaccine verdict → 1 fact flip (Delta Banner) → `DE → FR` toggle completes in **`<25s`** (hard ceiling `<30s`!).
- [x] **Stopwatch Check 2 (Booklet OCR):** Upload `B2` or `B4` → Pass-1 + Laplacian blur + Selective Pass-2 → Cropped-Row HITL Amber confirm → 8-vaccine dashboard + Yellow PDF drawer in **`<15s`** total.
- [x] **Wi-Fi Fail-Safe Drill:** Turn off Wi-Fi (Airplane Mode) → confirm counter question bar (regex fallback), Kleene-K3 engine (`<5ms`), Yellow PDF viewer (`<50ms`), 26-Canton Grid, Part A QR `.ics`, `<200ms` Stage Audit, and Mode C booklet demo all work with **zero errors**!
- [x] **Projector & Contrast Check:** Test at `1280 × 720` and `1920 × 1080` at 110% browser zoom — verify zero clipping, legible yellow PDF highlights, and crisp 3-pill badges from the back row.
- [x] **4-Minute Live Demo Rehearsal (5× with Stopwatch):**
  - [x] `0:00–0:35` — `01.01.2027` Hook (1 slide max, 37% flu gap, 3-way counter collision).
  - [x] `0:35–1:45` — Live Booklet Upload (`B2` or `B4`) → Cropped-Row HITL catch (`EXP` quarantine / blur Amber lock / misfiled COVID-in-Flu) → `<30s` 8-vaccine dashboard → `Show Calculation` + Yellow PDF highlight → instant `DE → FR` toggle.
  - [x] `1:45–2:30` — Live Glass-Box Question + **1-Fact Flip Delta Banner** (`NE` age `66→64` or `ZH→NE` Pneumo conflict or `Pregnant` toggle) + RSV Zero-Autonomous-OKP Paradox.
  - [x] `2:30–3:05` — Part A Easy-Read Patient Card (3-Tier Cost Clarity) + scannable QR `.ics` Dose-2 reminder + Zero-PII GP Handoff Slip + `[Shred & Next Patient]`.
  - [x] `3:05–3:50` — 1-Click **`[Run Live Audit]`** (`<200ms`: `208/208` rules, `15/15` traps, `0` DE/FR diffs, `0/213` brand leaks) + 3-Phase 2027 Swiss Pharmacy Rollout (`triaPHARM` / `Documedis®` / `ProPharmaX` HIN sidebar).
  - [x] `3:50–4:00` — Punchy closing line (*"Under 30 seconds. Zero brand bias. Zero stored PII. Zero LLM guessing."*).

---

## Related Notes
- [[Architecture & Build Index]]
- [[System Architecture & Tech Stack]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[CH VACD Brand Dictionary & Neutrality Linter]]
- [[Judging Rubric & Scoring Strategy]]
- [[Live Unseen Jury Exam Playbook]]
- [[Six Unfair Edges & Cut List]]
- [[Jury Traps Index]]
- [[Booklets Index]]
- [[Cantons Index]]
