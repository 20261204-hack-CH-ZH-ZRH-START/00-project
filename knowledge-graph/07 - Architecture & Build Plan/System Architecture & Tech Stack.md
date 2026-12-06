---
type: architecture
layer: "Full-Stack & Deployment"
status: "Implemented & Verified"
priority: P0 - Critical
aliases:
  - System Architecture
  - Tech Stack
  - Systemarchitektur & Technologie-Stack
  - Architecture Système & Stack Technique
  - Swiss Pharmacy Deployment Architecture
tags:
  - gsk/architecture
  - architecture/system
  - architecture/deployment
  - compliance/ndsg
---

# System Architecture & Tech Stack

> [!info] Architectural North Star
> **Zero LLM in the clinical or legal decision path.** All clinical intervals, 26-canton authorizations, and federal KLV Art. 12a / Art. 4a OKP verdicts execute **100% client-side in pure TypeScript (`<5ms`)** with **`0 B` patient data stored** and full **Airplane-Mode** capability for counter questions. Vision/Language AI is strictly sandboxed to two stateless, ephemeral parsing endpoints (`/api/parse-booklet` and `/api/extract-slots`) whose outputs are always exposed as visible, pharmacist-editable chips or row crops before touching the rule engine.

---

## 1. End-to-End System Architecture

```mermaid
flowchart TD
    subgraph BuildTime["Build-Time Frozen Data ETL (02.12.2026 Snapshot · Local Only)"]
        RAW["Frozen GSK Pack (data/ — .gitignore'd)<br/>D01-D05 PDFs · 02_Cantonal_table.xlsx · 04_Sources_metadata.xlsx"]
        ETL1["scripts/build-cantonal-pack.py<br/>Zod-Validated 208 Rules + 26 CantonPolicy + National_2027"]
        ETL2["scripts/index-pdf-citations.py<br/>PyMuPDF .webp Page Renders + [0..1] Yellow BBoxes + SHA-256"]
        RAW --> ETL1
        RAW --> ETL2
    end

    subgraph Browser["Pharmacist Counter Browser (100% Stateless · RAM Only · 0B Stored)"]
        UI["Layer 1: <30s Counter Cockpit<br/>Glass-Box Question Bar · Editable Fact Chips · Delta Diff Banner"]
        PREP["Client-Side Booklet Prep (<0.5s)<br/>EXIF Fix · Spine Split (0..980 / 940..1920) · Name/Street Mask · Laplacian Blur"]
        HITL["Zoomed Row-Crop HITL Strip<br/>Amber Abstention Lock · 1-Click Pharmacist Confirm/Edit"]
        NORM["Deterministic CH VACD Normalizer (<50ms)<br/>213+ Brands · Kerning Fixer · Passive-Ig & FR-DTP Guards"]
        ENGINE["Pure-TS Kleene-K3 Rule Engine (<5ms · Offline-Ready)<br/>8 Mandatory Vaccines × 26 Cantons × 15 PDF Traps × Two-Canton Model"]
        LINTER["Runtime Neutrality Linter<br/>assertBrandNeutral() — 0/213 Brand & Pharma Leaks"]
        PACKS[("Versioned Frozen JSON Packs<br/>pack-clinical-8.json · pack-cantonal-26.json<br/>pack-klv-2027.json · pack-sources.json · pack-pdf-highlights.json")]
        DRAWERS["Layer 2: Official Yellow-Highlighted PDF Viewer (<50ms)<br/>+ 26-Canton Comparison Pill Grid"]
        PATIENT["Part A: Easy-Read Patient Card (DE/FR/IT/EN)<br/>3-Tier Cost Clarity · Print · Client-Side QR .ics · Zero-PII GP Slip"]
        AUDIT["Layer 3: Live Stage Audit Modal (<200ms)<br/>208 Rules · 15 Traps · B1-B5 Ground Truth · DE=FR Parity"]
    end

    subgraph EphemeralAPI["Stateless Next.js Route Handlers (Zero Persistence · RAM Buffers Discarded)"]
        API_OCR["POST /api/parse-booklet<br/>Pass-1: gemini-4-hydrogen (LOW, HIGH res, box_2d)<br/>Pass-2 (Selective): claude-sonnet-5-5 or gemini-4-neon (ULTRA_HIGH)"]
        API_SLOTS["POST /api/extract-slots<br/>gemini-3.5-flash-lite (MINIMAL) or gemini-4-hydrogen (LOW) (<0.8s)<br/>Offline Regex Fallback Included"]
    end

    ETL1 --> PACKS
    ETL2 --> PACKS
    ETL2 --> DRAWERS

    UI -->|"Free-text DE/FR/EN question"| API_SLOTS
    API_SLOTS -->|"Visible editable Fact Chips"| UI
    UI --> PREP
    PREP -->|"Single split pages (Name/Street masked)"| API_OCR
    API_OCR -->|"Raw verbatim text + box_2d + EXP quarantine"| NORM
    NORM -->|"Only flagged/blurry crops (0-2/booklet)"| API_OCR
    NORM --> HITL
    HITL -->|"Pharmacist-verified structured doses"| ENGINE
    UI -->|"Verified Fact Chips + Two Cantons + Date Toggle"| ENGINE
    PACKS --> ENGINE
    ENGINE --> LINTER
    LINTER --> UI
    LINTER --> DRAWERS
    LINTER --> PATIENT
    PACKS --> AUDIT
    ENGINE --> AUDIT
```

---

## 2. Core Tech Stack & Rationale

| Layer | Technology Choice | Exact Role & Engineering Rationale |
| :--- | :--- | :--- |
| **Web Framework** | **Next.js (App Router) + React + TypeScript** | Single monorepo hosting the 100% client-side deterministic engine alongside two thin stateless Route Handlers; strict TypeScript eliminates schema drift across 208 cantonal rules. |
| **Styling & UI** | **Tailwind CSS** (local system font stack) | Crisp, high-contrast `<30s` pharmacy counter cockpit with **zero external web fonts** (zero external network leaks, instant cold load, projector-ready contrast). |
| **Schema Validation** | **Zod** | Validates all frozen JSON packs at build/load time, strictly validates VLM JSON outputs from `/api/parse-booklet` and `/api/extract-slots`, and enforces typed `CantonPolicy` / `CantonVaccineRule` invariants. |
| **Testing & Stage Audit** | **Vitest** (+ shared browser audit module) | Runs the exhaustive Golden Verification Suite (208 cantonal cells + 15 PDF traps + `B1–B5` + `DE ≡ FR` parity + `0/213` brand leaks) both in CI/CLI and directly inside the browser `<200ms` Stage Audit Modal. |
| **Vision & Slot SDKs** | **`@google/genai` (v2.32+)** + optional **`@anthropic-ai/sdk`** | Active Dec 2026 models (`gemini-4-hydrogen`, `gemini-3.8-flash`, `gemini-4-neon`, `gemini-3.5-flash-lite`, `claude-sonnet-5-5`) with env-configurable IDs. See [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]. |
| **Build-Time PDF ETL** | **Python + `PyMuPDF` (`fitz`) + `openpyxl`** | Compiles `02_Cantonal_table.xlsx` and `04_Sources_metadata.xlsx` deterministically (zero manual copy-paste across 208 rows) and pre-renders cited PDF pages (`D01–D05`) to crisp local `.webp` + normalized `[0..1]` yellow highlight boxes. |
| **Client-Side QR `.ics`** | Lightweight local QR encoder (zero external API) | Generates scannable Dose-2 calendar reminders (`.ics` / VEVENT payload) entirely in browser RAM — zero PII stored, zero server round-trip. |

> [!warning] Data Pack Hygiene (`00_README.pdf`)
> Per [[Source P00 - GSK README & Pitch Presentation|00_README.pdf]], GSK's frozen `data/` folder is **for internal hackathon use only** and MUST remain listed in `.gitignore`. Only derived, sanitized JSON rule packs and local static renders needed at runtime are served inside the local demo environment; zero real patient data is ever accepted or stored.

---

## 3. Stateless Ephemeral API Contracts

Both server endpoints are strictly **stateless, non-logging, zero-persistence** Next.js Route Handlers. Image buffers and question strings live only for the single HTTP request lifecycle and are immediately garbage-collected.

### 3.1 `POST /api/parse-booklet`
- **Input:** Pre-split single-page RGB JPEGs (already spine-split client-side into Left `0..980` and Right `940..1920`, optionally with Name/Street cover mask applied) + optional `pass2Crops[]` (cropped full-res row strips +12% padding for flagged/blurry rows only).
- **Execution:**
  1. Dispatches Pass-1 single pages in parallel to `GEMINI_MODEL_PASS1` (default `gemini-4-hydrogen`, `thinkingLevel: "LOW"`, `MEDIA_RESOLUTION_HIGH`, `temperature: 0.0`, strict `responseSchema` with `box_2d`).
  2. Returns raw verbatim strings + `box_2d` + quarantined `expiry_date_raw` + `date_column_note` + `entry_provenance` + `legibility` back to the browser (or executes selective blind Pass-2 via `PASS2_MODEL` — `claude-sonnet-5-5` or `gemini-4-neon` `ULTRA_HIGH` — on the 0–2 flagged crops).
- **Offline Fail-Safe:** If no API key is configured or network fails, falls back gracefully to Mode C pre-computed realistic `B1–B5` extraction fixtures (preserving the full Amber HITL blur-verification workflow!).

### 3.2 `POST /api/extract-slots`
- **Input:** `{ query: string, locale: "de" | "fr" | "it" | "en", currentFacts?: Partial<PatientFacts> }` — any unseen free-text pharmacist counter question.
- **Execution:** Calls `SLOT_EXTRACTOR_MODEL` (`gemini-3.5-flash-lite` with `thinkingLevel: "MINIMAL"` or `gemini-4-hydrogen` with `thinkingLevel: "LOW"`, `<0.8s`, strict Zod JSON schema) to extract **ONLY structured patient facts** (`age`, `pharmacyCanton`, `exposureCanton`, `pregnancy`, `ssw`, `eddMonth`, `immunodeficiency`, `autoimmune`, `chronicConditions`, `vaccineFocus`, `doseNumber`, `priorVaccines`, `hasRecord`, `woundContext`, `anticoagulation`, etc.).
- **Critical Safety Rule:** `/api/extract-slots` is **architecturally forbidden** from outputting clinical recommendations, cantonal verdicts, or OKP decisions. Every extracted slot renders as a **visible, 1-click editable Fact Chip** feeding the deterministic engine.
- **Offline Fail-Safe:** A deterministic DE/FR/EN regex & keyword parser runs locally in `<2ms` when offline (Airplane Mode) so the counter question bar never stalls on stage!

---

## 4. Repository Structure (`/Users/lundrimazemi/Desktop/hackathon/hack-start`)

```text
hack-start/
├── data/                             # .gitignore'd frozen GSK data pack (02.12.2026)
├── scripts/
│   ├── build-cantonal-pack.py        # 02_Cantonal_table.xlsx + 04_Sources_metadata.xlsx -> JSON
│   └── index-pdf-citations.py        # D01-D05 PDFs -> .webp pages + [0..1] yellow bboxes + SHA-256
├── public/
│   └── pdf-pages/                    # Pre-rendered crisp .webp official PDF pages (<50ms drawer)
├── src/
│   ├── data/packs/                   # Zod-validated frozen JSON packs (versioned + SHA-256 hashed)
│   │   ├── pack-cantonal-26.json     # 26 CantonPolicy + 208 CantonVaccineRule + National_2027
│   │   ├── pack-clinical-8.json      # 8 mandatory vaccines + 15 PDF traps + co-admin matrix
│   │   ├── pack-sources.json         # D01-D05 metadata + verbatim DE/FR quotes + L01-L04 URLs
│   │   ├── pack-pdf-highlights.json  # Citation ID -> PDF page + normalized highlight rect[]
│   │   └── pack-ch-vacd-brands.json  # 213+ Swiss brands, kerning aliases, passive-Ig & pharma blocklist
│   ├── engine/                       # 100% pure TypeScript, zero React/API imports, <5ms
│   │   ├── kleene.ts                 # TRUE | FALSE | UNKNOWN | CONFLICT lattice + short-circuiting
│   │   ├── evaluate.ts               # 3-layer combiner (Clinical × Cantonal × KLV 2027)
│   │   ├── vaccines/                 # 8 dedicated pure evaluators + Show Calculation proof trees
│   │   ├── coadmin.ts                # Same-day co-admin, AS01E note, anticoagulation IM rule
│   │   ├── diff.ts                   # <5ms Live Fact-Flip Delta Diff engine
│   │   ├── neutrality.ts             # Runtime assertBrandNeutral() linter (213 brands + pharma names)
│   │   ├── i18n/                     # Deterministic DE / FR / IT / EN templates (enum-driven)
│   │   └── audit.ts                  # <200ms Live In-Browser Exhaustive Audit runner
│   ├── lib/ocr/                      # Validation Sandwich Vision pipeline + Swiss deterministic guards
│   │   ├── preprocess.ts             # EXIF fix, spine split (0..980 / 940..1920), Name/Street mask
│   │   ├── blur.ts                   # 15-line Laplacian variance sharpness detector
│   │   ├── guards.ts                 # EXP quarantine, product>header, dates, passive-Ig, FR-DTP
│   │   ├── providers.ts              # Env-configurable Gemini 4 / Claude 5.5 / Mode C fail-safe
│   │   └── slotFallback.ts           # Deterministic offline DE/FR/EN counter-question parser
│   ├── app/api/
│   │   ├── parse-booklet/route.ts    # Stateless ephemeral Vision OCR handler
│   │   └── extract-slots/route.ts    # Stateless ephemeral slot extractor handler
│   └── components/                   # 3-Layer <30s Counter UI, Drawers, Part A Explainer, Audit Modal
└── tests/                            # Vitest Golden Suite (208 rules, 15 traps, B1-B5, B6, DE===FR)
```

---

## 5. Privacy-by-Design & Legal Compliance Architecture

Aligned with [[Six Non-Negotiable Guardrails & Legal Compliance]]:

| Swiss Legal Mandate | Architectural Enforcement |
| :--- | :--- |
| **nDSG Art. 5, 7, 22** (*besonders schützenswerte Personendaten*) & **StGB Art. 321** (pharmacist secrecy) | **Zero database, zero user accounts, zero cookies/localStorage for patient state.** Only workstation defaults (`pharmacyCanton`, UI language) persist locally. Booklet images are masked client-side (Name/Street) and discarded from RAM after extraction. Visible **`0 B Stored · Ephemeral RAM`** badge + 1-click **`[Shred & Next Patient]`** memory wipe. |
| **HMG Art. 32 Abs. 2 / Art. 55 & Pharma-Kodex (Feb 2026)** | Brand names exist **strictly inside the internal OCR canonicalizer** (`pack-ch-vacd-brands.json`). Every single rendered UI string, proof tree, and patient card passes through runtime `assertBrandNeutral()` (**0/213 leaks**). |
| **Swissmedic MepV / EU MDR Rule 11 (`BW630_30_007` v3.0)** | Strictly positioned as a **deterministic regulatory & vaccination-plan reference navigator** (*"The tool informs with verbatim official sources; the licensed pharmacist decides"*). Never diagnoses; outputs only structured rule triggers + `"Doctor needed"`. Deterministic architecture drastically simplifies any future Class IIa (`ISO 13485` / `IEC 62304`) path. |
| **No Plain RAG / Zero LLM Hallucination** | Every rule is explicitly typed in versioned JSON packs compiled from GSK's frozen `02.12.2026` sources; every verdict links directly to a pre-indexed yellow-highlighted PDF page (`<50ms`). |

---

## 6. Real-World Swiss Pharmacy Deployment Path (2027 Rollout)

> [!tip] Answering the Jury's Feasibility Question (30% Weight)
> A 2025 Swiss usability study of **Documedis® Vaccination** showed that pharmacists struggle most with **pre-consultation counter triage** and **re-typing paper booklets** across disconnected systems. We do **not** ask pharmacies to rip and replace their ERP — we meet Switzerland's **~1,300 *Impfapotheken*** where they work on `01.01.2027`.

```mermaid
flowchart LR
    P1["Phase 1: Day-1 Launch (Jan 2027)<br/>Zero-IT HIN Browser Sidebar<br/>alongside triaPHARM · Tactil/Abilis · ProPharmaX"] --> P2["Phase 2: Deep Integration (Q2-Q4 2027)<br/>Documedis® & CDS Hooks Widget<br/>+ HL7 FHIR R4 CH VACD Export"]
    P2 --> P3["Phase 3: National Scale (2028-2030)<br/>EPD / Future Opt-Out E-GD Sync<br/>+ GitOps Signed BAG/Cantonal Rule Packs"]
```

1. **Phase 1 — Zero-IT HIN Browser Sidebar (Day 1, `01.01.2027`):** Launches immediately in a **HIN-secured browser sidebar** next to existing Swiss pharmacy software (**triaPHARM**, **Tactil / Abilis**, **ProPharmaX**). Zero ERP installation, zero patient storage, instant `<30s` counter triage + booklet OCR + printable Patient Card / GP Handoff Slip.
2. **Phase 2 — Documedis® / CDS Hooks & CH VACD Interoperability:** Embeds via **CDS Hooks** inside **Documedis®** / **triaPHARM** / **ProPharmaX** and exports confirmed booklet rows as structured **HL7 FHIR R4 CH VACD** `Immunization` resources *(note: full FHIR bundle serializer is intentionally excluded from the 24h hackathon build per [[Six Unfair Edges & Cut List]], keeping a clean JSON summary preview)*.
3. **Phase 3 — Sustainable Rule-Pack Governance:** Because clinical rules (BAG), federal OKP rules (KLV), and 26 cantonal ordinances live in **three decoupled, versioned JSON packs** with `effectiveFrom` timestamps and SHA-256 document hashes, annual BAG *Impfplan* releases or mid-year cantonal updates (like Aargau's 01.03.2026 Shingles addition or Solothurn's 01.03.2027 12+ pilot) require **updating a single JSON pack + passing the automated Vitest golden suite** — zero engine rewrites!

---

## Related Notes
- [[Architecture & Build Index]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[CH VACD Brand Dictionary & Neutrality Linter]]
- [[Step-by-Step Build Roadmap & Verification Checklist]]
- [[Six Non-Negotiable Guardrails & Legal Compliance]]
- [[Six Unfair Edges & Cut List]]
- [[Federal 2027 OKP Reform & Art 4a Exceptions]]
- [[Source P00 - GSK README & Pitch Presentation]]
