---
type: architecture
layer: "Vision AI & OCR"
status: "Implemented & Verified"
priority: P0 - Critical
aliases:
  - Vision AI Validation Sandwich
  - Booklet OCR Pipeline Dec 2026
  - Impfausweis OCR Pipeline
  - Pipeline Vision IA Carnet de Vaccination
  - Anti-Hallucination Booklet Reader
tags:
  - gsk/architecture
  - architecture/vision
  - ocr/validation-sandwich
  - safety/abstention
---

# Vision AI Validation Sandwich Pipeline (Dec 2026)

> [!danger] CRITICAL LIVE-DEMO LANDMINES (Verified Dec 4, 2026!)
> 1. **`gemini-2.5-flash` WAS SHUT DOWN ON DEC 1, 2026 (`404 Not Found`) — NEVER USE IT!** Also dead/deprecated: `gemini-2.5-pro`, `gemini-3-flash`, `gemini-4-argon` (deprecates Dec 15, 2026), `claude-sonnet-4`, `claude-sonnet-4-5`, `gpt-4.1`, and `gpt-5*` / `o3` / `o3-pro` (shut down Dec 11, 2026).
> 2. **Gemini 4 `thinkingBudget` throws `400 INVALID_ARGUMENT`!** You MUST use `thinkingConfig: { thinkingLevel: "LOW" }` (`MINIMAL | LOW | MEDIUM | HIGH | XHIGH`).
> 3. **`gemini-4-hydrogen` defaults to `thinkingLevel: "HIGH"`!** If omitted on Pass-1, latency blows past `12–15s` (vs `~3.5s` on `"LOW"`).
> 4. **Claude 5.5 Adaptive Thinking is ALWAYS ON!** Disabling thinking or passing a manual budget throws **`400`**. Control latency strictly via `output_config: { effort: "low" }`.
> 5. **Mandatory Setup Check:** Run `client.models.list()` once against your team's actual `GEMINI_API_KEY` and keep all model IDs env-configurable (`GEMINI_MODEL_PASS1`, `PASS2_MODEL`, `SLOT_EXTRACTOR_MODEL`).

---

## 1. Why Single-Call Frontier VLMs Fail Clinical Booklets (2026 Benchmarks)

Recent 2026 benchmarks — **OmniHandwritingOCR** (CIKM Aug 2026, 77.57K images), **WildHandBench** (2026, *Prior-Driven Error* metric), and **socOCRbench** (Feb 2026, messy forms/tables) — converge on one clinical warning: **single-call frontier VLMs are NOT faithful transcribers on blurred or smudged handwriting**. Instead of abstaining, they commit **Prior-Driven Errors (PDE)** — silently hallucinating plausible dates (e.g., turning `?.06.2013 | Dukor.. 2x` in [[Booklet B4 - Daniel Furrer (VS, DE)|B4]] into a confident `"07.06.2013 Dukoral"`!).

**CE-OCR (Consensus Entropy OCR)** proved that **selective cross-family disagreement detection** — routing *only* low-confidence, blurred, or guard-flagged crops to an independent blind verifier — sharply increases hallucination detection without blowing latency (`~6–7.5s` total) or budget (`~$0.025–$0.03/booklet`).

---

## 2. Verified Active Dec 4, 2026 Model Matrix & Provider Modes

### 2.1 Active API Models (Verified Dec 4, 2026)

| Provider | Exact Active API Model ID | Pricing (In / Out per 1M) | Role & SDK Parameters (`@google/genai` v2.32+) | Avoid / Dead IDs |
| :--- | :--- | :---: | :--- | :--- |
| **Google Gemini (Recommended Pass-1)** | **`gemini-4-hydrogen`** *(Nov 12, 2026)* | `$1.50 / $7.50` | **#1 Pass-1 OCR workhorse.** Native normalized `box_2d`, `mediaResolution`, 1M context. **MUST set `thinkingConfig: { thinkingLevel: "LOW" }`!** | `gemini-2.5-flash` (**404 Dec 1, 2026**), `gemini-2.5-pro`, `gemini-3-flash`, `gemini-4-argon` |
| **Google Gemini (Budget Pass-1)** | **`gemini-3.8-flash`** *(Sep 2, 2026)* | `$0.75 / $3.75` *(doubles Jan 1, 2027)* | Active fallback Pass-1 workhorse (~302 tok/s; requires `thinkingLevel: "LOW"` for fast TTFT). | — |
| **Google Gemini (Counter-Bar Slot Extractor)** | **`gemini-3.5-flash-lite`** *(Jul 21, 2026)* | Ultra-low | Supports `thinkingLevel: "MINIMAL"`. Ideal for `<0.6s` free-text counter question slot extraction — **NOT** for smudged handwriting. | — |
| **Google Gemini (Single-Key Pass-2)** | **`gemini-4-neon`** *(alt: `gemini-4-carbon`)* | `$3.00 / $15.00` *(Carbon `$4/$20`)* | High-accuracy blind zoomed crop verifier using **`MEDIA_RESOLUTION_ULTRA_HIGH` (2,240 tok)** + `thinkingLevel: "MEDIUM"`. | — |
| **Anthropic Claude (Best Cross-Family Pass-2)** | **`claude-sonnet-5-5`** *(Sep 28, 2026)* | `$2.00 / $10.00` *(cache read `$0.20`)* | **#1 blind crop adjudicator.** Uncorrelated priors vs Gemini; strong abstention fidelity. Use **`output_config: { effort: "low" }`**. *(Also active: `claude-haiku-5-5`, `claude-opus-5-5`.)* | `claude-sonnet-4`, `claude-sonnet-4-5` (**retired**) |
| **OpenAI (Optional Pass-2 Alt)** | **`gpt-6.2-sol`** *(Nov 17, 2026)*, `gpt-6.1-terra`, `gpt-6-luna` | Sol `$2/$10`, Terra `$1/$5` | Responses API only. **Skip for Pass-1** (lacks Gemini's native `box_2d` + per-part `mediaResolution`). | `gpt-4.1`, `gpt-5*`, `o3`, `o3-pro` (**shut down Dec 11, 2026**) |

### 2.2 Gemini 3/4 `mediaResolution` Token Tiers
- `MEDIA_RESOLUTION_LOW` = **280 tok**
- `MEDIA_RESOLUTION_MEDIUM` = **560 tok**
- `MEDIA_RESOLUTION_HIGH` = **1,120 tok** *(default — used on every spine-split single page = **2,240 effective tok per spread**!)*
- `MEDIA_RESOLUTION_ULTRA_HIGH` = **2,240 tok** *(per-part config only — reserved for selective Pass-2 zoomed row crops!)*

### 2.3 Configurable Provider Modes (`src/lib/ocr/providers.ts`)

| Mode | Pass-1 Full Split Pages (`~3.5s`) | Pass-2 Blind Flagged Crops (`~2.5s`) | Latency & Cost | Verdict |
| :--- | :--- | :--- | :---: | :--- |
| **Mode A — Cross-Family Winner** *(Gemini + Anthropic keys)* | `gemini-4-hydrogen` (`LOW`, `HIGH` res, `temp: 0`, `box_2d`) | `claude-sonnet-5-5` (`output_config: { effort: "low" }`) | `~6–7.5s` · `~$0.03` | **#1 Best Overall** (lowest PDE hallucination risk via cross-family consensus) |
| **Mode B — Single-Key Winner** *(Gemini key only)* | `gemini-4-hydrogen` (or `gemini-3.8-flash`) (`LOW`, `HIGH` res) | `gemini-4-neon` (`MEDIUM`, **`ULTRA_HIGH`** 2,240 tok) | `~5.5–7s` · `~$0.025` | **#1 Single-Key** (2× zoomed ultra-high re-read + deterministic Laplacian blur check) |
| **Mode C — Offline Demo Fail-Safe** *(No key / Wi-Fi drop)* | Pre-computed realistic extraction fixtures for `B1–B5` | Preserves Amber HITL blur/disagreement flow | `<0.3s` · `$0` | **Stage Insurance** (live demo never dies if conference Wi-Fi fails) |

---

## 3. End-to-End Validation Sandwich Flowchart

```mermaid
flowchart TD
    IMG["Booklet Photo Upload / Webcam (e.g. 1920x1404 Spread)"] --> PREP["Stage 1: Client-Side Prep (<0.5s)<br/>1. Fix EXIF Rotation & Preserve Full RGB<br/>2. Auto Spine-Split: Left (x: 0..980) + Right (x: 940..1920)<br/>3. Optional Cover Privacy Mask (Name & Street ONLY!)"]
    PREP --> P1["Stage 2: Pass-1 Parallel Single-Page VLM (~3.5s)<br/>gemini-4-hydrogen (thinkingLevel: LOW, MEDIA_RESOLUTION_HIGH, temp: 0)<br/>Strict JSON Schema: Raw Text + box_2d + EXP Quarantine + Provenance"]
    P1 --> GUARDS["Stage 3: Deterministic Guards & Blur Scoring (<50ms)<br/>1. 15-Line Laplacian Variance Sharpness Check per row_box_2d<br/>2. Product Overrides Page Section Header (B2/B3 COVID-in-Flu, B5 Infanrix hexa)<br/>3. CH VACD 213-Brand & Kerning Alias Canonicalizer<br/>4. EXP Quarantine + Passive-Ig Blocker + FR-DTP + Temporal Launch Checks<br/>5. Programmatic Chronological ISO Sort (fixes B3 out-of-order rows)"]
    GUARDS -->|"Clear Row & Zero Guard Flags"| GREEN["Auto-Staged Green Row<br/>(Still displays zoomed row crop beside cells)"]
    GUARDS -->|"Flagged: Blur Anomaly / Partial Legibility / Roman Date / Guard Warning"| CROP["Crop Full-Res Image at row_box_2d<br/>(+12% Padding + Column Header Strip)"]
    CROP --> P2["Stage 4: Selective Blind Pass-2 (~2.5s · 0-2 Rows/Booklet)<br/>claude-sonnet-5-5 (effort: low) OR gemini-4-neon (ULTRA_HIGH)<br/>BLIND Prompt — Never Shows Pass-1 Guess!"]
    P2 --> COMPARE{"Pass-1 === Pass-2<br/>AND Sharpness OK?"}
    COMPARE -->|"Agree & Legible"| GREEN
    COMPARE -->|"Disagree OR Blurry/Partial"| AMBER["AMBER ABSTENTION LOCK (NEEDS_VERIFICATION)<br/>Shows Both Candidate Readings + Zoomed Crop<br/>Blocks Downstream Engine Until Pharmacist Confirms"]
    GREEN --> HITL["Stage 5: Cropped-Row HITL Verification Strip (<10s)<br/>Pharmacist Confirms / Edits / Marks Missing -> Deterministic Kleene-K3 Engine"]
    AMBER --> HITL
```

---

## 4. Stage-by-Stage Engineering Specifications

### Stage 1 — Client-Side Preprocessing (`src/lib/ocr/preprocess.ts`, `<0.5s`)
1. **Auto Spine-Split (Critical for GSK's `1920 × 1404` Spreads):** Split every double-page spread into **Left Page (`x: 0..980`)** and **Right Page (`x: 940..1920`)** (40 px gutter overlap). Sending full spreads downscales tiny dots/slashes — destroying `19.II.16` / `19.11.16` (`B1`), `2.7.1990` (`B3`), `21.10.25` (`B3`), and `1/2` (`B5` → `112`). Splitting doubles effective character resolution AND eliminates cross-gutter row drift!
2. **Preserve Full RGB Color:** **NEVER binarize or grayscale!** Color separates blue/black handwritten ink from purple/red doctor & pharmacy rubber stamps and colored vaccine stickers.
3. **Surgical Name/Street-Only Cover Mask (DO NOT Mask All of Page 1!):**
   - Forensic inspection of [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3 p1]] proved Page 1 contains `Geburtsdatum` (DOB), `PLZ/Ort` (e.g., `3014 Bern` → auto-infers `BE`), **`Allergien` (`Penicillin?`)**, and **`Bemerkungen / Remarques / Osservazioni`** (predicted to carry pregnancy/SSW/immunosuppression in [[Unseen Booklet B6 - Predictions & Hardening|Unseen Booklet B6]]!).
   - Therefore, the optional client-side privacy mask obscures **ONLY Name, Vorname, and Street address**, keeping DOB, PLZ/Ort, Sex (`w/f/m`), Allergien, and Bemerkungen readable in RAM only (zero storage).

### Stage 2 — Pass-1 Strict Separation Schema (`src/app/api/parse-booklet/route.ts`)
Instruct the VLM to **transcribe ONLY visible characters and bounding boxes — never infer diseases, never guess smudges (`[?]` mandatory), and never use `EXP:` as vaccination date**:

```ts
export interface RawBookletRowV1 {
  page_index: number;
  section_header_raw: string;                // e.g. "Grippe (Influenza)"
  row_index: number;
  row_box_2d: [number, number, number, number];  // [ymin, xmin, ymax, xmax] normalized 0..1000
  date_box_2d: [number, number, number, number];
  administration_date_raw: string | null;    // MUST NEVER copy sticker EXP! Use "[?]" for illegible digits
  date_column_note: string | null;           // catches "1re dose" (B2 p4), "1/2" (B5 p4)!
  date_precision: "day" | "month" | "year" | "partial_illegible" | "missing";
  vaccine_text_raw: string;                  // verbatim brand / handwritten text
  lot_number_raw: string | null;
  expiry_date_raw: string | null;            // QUARANTINED sticker EXP: MM.YYYY
  is_sticker: boolean;
  is_crossed_out: boolean;                   // catches cancelled/annuliert rows in unseen B6!
  entry_provenance:
    | "verified_stamped"
    | "signed_no_stamp"
    | "unsigned_unstamped"                   // B3 p5 Comirnaty 2021
    | "transcribed_recopie"                  // B2 p2 "1977 (recopié)"
    | "patient_reported_lt_pat";             // B3 p2 "1968 Tetanus lt. Pat."
  legibility: "clear" | "partial" | "illegible";
  uncertainty_reason: string | null;
}
```

### Stage 3 — Deterministic Laplacian Blur Detector & Swiss Safety Guards (`<50ms`)
1. **15-Line Laplacian Variance Blur Check (`src/lib/ocr/blur.ts`):** Computes grayscale 2D discrete Laplacian variance (`Var(∇²I)`) on every extracted `row_box_2d` text region (excluding the crisp stamp column on the right!) and compares it against the median sharpness of sibling rows on the same page. If a row exhibits an anomalous sharpness drop (like [[Booklet B4 - Daniel Furrer (VS, DE)|B4 p4 r5]]'s Gaussian-blurred `?.06.2013 | Dukor.. 2x`), it **deterministically forces Pass-2 + Amber Abstention Lock** even if Pass-1 tries to hallucinate!
2. **Product Always Overrides Section Header:** Fixes cross-table misfiling verified directly in GSK's photos — [[Booklet B2 - Pierre-Alain Rochat (NE, FR)|B2 p3 r3]] (`Spikevax LP.8.1` inside *Grippe*), [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3 p4 r4]] (`Comirnaty LP.8.1 COVID` inside *Grippe*), and [[Booklet B5 - Léa Morand (VD, FR)|B5 p2 r1–4]] (`Infanrix hexa®` in the DTP table silently delivering 4 doses of Hepatitis B + Hib!). Only fall back to section header when row product text is blank/generic.
3. **Programmatic Chronological Sort:** Never assume the bottom row is the latest dose — [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)|B3 p4]] puts `21.10.25` before `20.10.25`, and `B3 p5` puts `2022` Shingrix before `2021` Comirnaty!
4. **Swiss Date, Roman Numeral & Launch-Year Guards:**
   - Rejects any date matching `expiry_date_raw` or lying in the future (`> evalDate`).
   - Parses 2-digit years disambiguated against patient DOB (`16.6.92` → `1992`, `21.10.25` → `2025`), Roman-numeral months (`19.II.16` vs `19.11.16` in `B1` — flags ambiguity while proving both are >10y overdue on `05.12.2026`!), year-only dates (`1968`, `1977`, `1996`), and ditto marks (`"`, `do.`, `↓`).
   - **Temporal Launch-Year Sanity Check:** Flags impossible extractions (`Shingrix` < 2021 in CH, `Comirnaty`/`Spikevax` < Dec 2020, `Prevenar 20`/`Apexxnar` < 2022, `Capvaxive` < 2025, `Prevenar 13` < 2010, or any dose date < DOB).
   - Hands off product text to [[CH VACD Brand Dictionary & Neutrality Linter]] (213+ brands, kerning fixer `Comimaty`/`DTPa-dPV`/`MMR-dd`/`DiTe Pen`, Passive-Ig `Tetagam` blocker, FR `DTP` trap, subtype ambiguity `"Pneumo"`).

### Stage 4 — Selective Blind Pass-2 Adjudicator (`~2.5s`)
- **Trigger Conditions (typically 0–2 rows per booklet):** `legibility !== "clear"`, Laplacian blur anomaly, `administration_date_raw` contains `?` or Roman numerals, launch-year guard failure, unrecognized brand, or `is_crossed_out === true`.
- **Execution:** Crops the **original full-res split page** at `row_box_2d` (+12% vertical/horizontal padding + top column-header strip) and sends it with a **strictly blind prompt** (Pass-1's output is **never** shown to Pass-2, preventing anchoring bias!) to `claude-sonnet-5-5` (`effort: "low"`) or `gemini-4-neon` (`thinkingLevel: "MEDIUM"`, `MEDIA_RESOLUTION_ULTRA_HIGH`).
- **Disagreement Policy:** If Pass-1 and Pass-2 disagree on date or vaccine identity, or either reports partial/illegible text, the row locks in **Amber (`NEEDS_VERIFICATION`)** displaying both readings alongside the zoomed row image crop so the pharmacist decides with 1 click.

---

## 5. Ruthless Vision Cut List (What We Explicitly Did NOT Build)

> [!warning] Proven Cuts — Save 4+ Hours & Eliminate Stage Latency Risk
> 1. **DELETED `zxing-wasm` GS1 DataMatrix / `HC1:` QR Scanner (saves 2–3h):** Forensic inspection of all 12 GSK booklet JPGs (`B1–B5`) proved every single sticker barcode (`4859789349226`, `1691911328080`, etc.) is a **synthetic 1D linear barcode with random digits**, NOT a GS1 DataMatrix! Zero value on `B1–B5` or unseen `B6`.
> 2. **CUT Autonomous Gemini `codeExecution` ("Agentic Vision"):** Although Google's Think → Python PIL crop → Observe loop lifts benchmarks +5–10%, it creates unpredictable multi-turn latency (`12–25s+`) and conflicts with strict single-shot JSON schemas. Our explicit deterministic 2-pass `box_2d` → local crop → Pass-2 loop achieves the **exact same zoom accuracy lift in a predictable `~6–7.5s`**.

---

## Related Notes
- [[Architecture & Build Index]]
- [[System Architecture & Tech Stack]]
- [[CH VACD Brand Dictionary & Neutrality Linter]]
- [[Booklet OCR & Visual Traps]]
- [[Booklets Index]]
- [[Booklet B1 - Laura Meier (ZH, DE)]]
- [[Booklet B2 - Pierre-Alain Rochat (NE, FR)]]
- [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)]]
- [[Booklet B4 - Daniel Furrer (VS, DE)]]
- [[Booklet B5 - Léa Morand (VD, FR)]]
- [[Unseen Booklet B6 - Predictions & Hardening]]
- [[Six Unfair Edges & Cut List]]
