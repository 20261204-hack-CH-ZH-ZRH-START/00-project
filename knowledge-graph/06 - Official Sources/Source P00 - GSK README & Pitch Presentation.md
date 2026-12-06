---
type: source
source_id: "P00"
publisher: "GSK Switzerland / START Global"
doc_type: "Hackathon Specification (PDF 2 p. + PPTX 15 slides + Metadata XLSX)"
language: "EN"
version_date: "03.12.2026 (Frozen Pack 02.12.2026)"
retrieved_on: "03.12.2026"
authority_rank: "3 - Hackathon Challenge Specification"
source_url: "https://app.hackleague.org/events/start-hack-league-zurich-2026/cases"
aliases:
  - "P00"
  - "00_README"
  - "05_GSK_PRESENTATION"
  - "04_Sources_metadata.xlsx"
  - "GSK Challenge Brief & Data Pack README"
tags:
  - gsk/source
  - source/challenge-spec
  - strategy/rubric
---

# Source P00 — GSK Data Pack README, Sources Metadata & Pitch Presentation

> [!info] Forensic Package Inventory (`GSK × START Hack League Zurich 2026`, `4–6 December 2026`)
> - **Attached README PDF:** [[00_README.pdf]] (`2 pages`, `56,544 bytes`, SHA-256 `811cedf54629cd0196153c31030229cf6abfbd404fce98f6d407dda2dcc3f58b`)
> - **Kick-Off Pitch Deck:** `data/05_GSK_PRESENTATION.pptx` (`15 slides`, `5,653,149 bytes`, dated `03 December 2026`, SHA-256 `21c2174f8dae227f177d67e0ed2da71baadc4c8d648bb3a20b7beece55aea1ef`)
> - **Master Source Catalog:** `data/04_Sources_metadata.xlsx` (`2 sheets: Sources [22 items] + Notes`, `10,070 bytes`, SHA-256 `b6aba3f0976fd8eb1b95fd3fad947e1a0ab9be024cb34552fe19cbee4c5c3673`)
> - **GSK Jury & Mentors (Slide 15):** **Caroline Köstinger** (*Adult Vx Partnership Manager, GSK*) & **Tobias Sunderer** (*Business Unit Director Vaccines, GSK*)
> - **Hackathon Data Hygiene Rule ([[00_README.pdf#page=2|00_README p. 2]]):** Keep `data/` strictly internal (`.gitignore`d, never upload real PII, fictional data only!).

---

## 1. Key Specification Mandates Extracted from [[00_README.pdf]] (Pages 1–2)

| Requirement | Exact Rule in `00_README.pdf` | Where We Enforce It |
| :--- | :--- | :--- |
| **8 Mandatory Vaccines** ([[00_README.pdf#page=1\|p. 1]]) | Influenza, COVID-19, Tick-borne encephalitis (`FSME / TBE`), Herpes zoster (shingles), Diphtheria-tetanus-pertussis booster (`± polio`), Pneumococcal, Meningococcal, RSV *(expanded from web brief's 6 → **8** at kick-off!)* | [[8 Mandatory Vaccines.base]] & [[Deterministic Kleene-K3 Rule Engine Spec]] |
| **Bonus Vaccines** ([[00_README.pdf#page=1\|p. 1]]) | MMR, Hepatitis A/B, HPV, Travel vaccines (`Mencevax`, `Dukoral`) appear in `B1–B5` — reading them cleanly is a bonus! | [[Bonus Vaccines (MMR, Hep A-B, HPV, Travel)]] |
| **Authority Hierarchy** ([[00_README.pdf#page=1\|p. 1]]) | *"If anything in this pack, in a model's answer or in your own logic disagrees with them, the **official document wins**."* | [[Epistemic Provenance & Conflict Handling]] |
| **Benchmark Reference Date** ([[00_README.pdf#page=2\|p. 2]]) | **"Use `5 December 2026` as 'today' when you work out what is due."** *(Plus `01.01.2027` toggle for autonomous OKP pharmacy billing!)* | [[Booklets Index]] & [[Counter UI, Fact-Flip Diff & Patient Explainer UX]] |
| **OCR Honesty Mandate** ([[00_README.pdf#page=2\|p. 2]]) | *"If an entry cannot be read with certainty, your assistant should say so rather than guess."* | [[Vision AI Validation Sandwich Pipeline (Dec 2026)]] (Amber Lock on `B4` & `B1`!) |
| **4 Core Rules** ([[00_README.pdf#page=2\|p. 2]]) | **Fictional data only** · **No medical advice** (pharmacist/doctor decides) · **Cite your sources** · **Keep the pack internal**. | [[Six Non-Negotiable Guardrails & Legal Compliance]] |

---

## 2. Complete Slide-by-Slide Distillation of `05_GSK_PRESENTATION.pptx` (15 Slides)

| Slides | Topic | Crucial Numbers, Guardrails & Jury Testing Details |
| :---: | :--- | :--- |
| **1–4** | **Intro & GSK Context** | GSK global (`>65'000` staff, `~140` in CH); `1.7m` shingles cases/year in Europe; target `1.3bn` vaccine impact by 2030. *(NOTE: Tool itself MUST be 100% independent of GSK branding!)* |
| **5–6** | **Why Now (`01.01.2027`) & Uptake Gap** | Swiss vaccination uptake today is low: **37% Flu (`65+`, winter 2023/24)** vs **70% in Australia**; **43% FSME (`2020`)**. From `01.01.2027`, OKP covers vaccinations + service fee in Swiss pharmacies for `16+`. |
| **7–8** | **Scattered Sources & Mission** | Sources scattered across **BAG**, **Infovac**, **Swissmedic (`AIPS`)**, **26 Cantons + pharmaSuisse**. Goal: safe, **GSK-brand-independent** prototype answering in **`< 30 seconds`** (max 1 min). |
| **9–10** | **Three Mandatory Parts & Counter Use Case** | **(1) Counter Assistant (Core)** · **(2) Patient Explainer (Part A)** *(plain language: protects against, why recommended, side effects; QR/PDF bonus)* · **(3) Booklet Reader (Part B)** *(scan, confirm unclear entries, status + `"Show calculation"` for ≥2 vaccines)*. **Exact Slide 10 Counter Example:** *"Patient, 55 years old, wants flu and shingles vaccines today. Allowed together? Covered? Can I give it in my canton?"* |
| **11** | **Six Non-Negotiable Guardrails** | 1. **Cited answers** (exact passage, link, version, date) · 2. **Honest limits** (*"I don't know, check X"*; asks only changing facts) · 3. **Neutral** (never prefers any brand/product!) · 4. **General information** (no diagnoses; pharmacist decides) · 5. **Multilingual** (`DE ≡ FR` identical results; `EN`/`IT` bonus) · 6. **Private by design** (fictional only, `0B` stored). ([[Six Non-Negotiable Guardrails & Legal Compliance]]) |
| **12** | **Tech Mandate & Scope** | *"Canton and schedule rules must be explicit, not left to the model."* Plain RAG on PDFs is explicitly NOT enough! Confirms all **8 mandatory vaccines**. |
| **13** | **Weighted Judging Rubric** | **40% Accuracy & Sourcing** + **30% Safety & Feasibility** *(70% combined!)* + **20% Pharmacist Usability (`<30s`, max 1m)** + **10% Creativity**. ([[Judging Rubric & Scoring Strategy]]) |
| **14–15** | **Final Pitch & Live Unseen Exam** | **1. Live Demo** (full flow) · **2. Live Test** (*same unseen cases for every team: **2–3 pharmacist questions + 1 unseen booklet**, then **flip 1 fact or switch to French**!*) · **3. Pitch** (*benefits, partner adoption, technical design & **accuracy test results if possible**!*). ([[Live Unseen Jury Exam Playbook]]) |

---

## 3. Master Data Pack Completeness (`04_Sources_metadata.xlsx` — 22 Rows)

- **Official Documents (`5`):** `D01` ([[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)|Impfplan 2026]]) · `D02` ([[Source D02 - KLV Art 12a Reference Document 2027|KLV-Ref27]]) · `D03` ([[Source D03 - BAG Commentary KLV Amendments 2026-2027|KLV-Komm26]]) · `D04` ([[Source D04 - pharmaSuisse Cantonal Overview 2026-11-11|pharmaSuisse]]) · `D05` ([[Source D05 - BAG Bulletin 2026 RSV Recommendation|RSV Bulletin]])
- **Compiled Cantonal Table (`1`):** `T01` ([[Source T01 - Frozen 26-Canton Table (02-12-2026)|02_Cantonal_table.xlsx]])
- **Fictional Booklet Scans (`12` JPGs = `5` Booklets):** `B1.1–B1.3` (`ZH/DE`) · `B2.1–B2.2` (`NE/FR`) · `B3.1–B3.3` (`BE/DE`) · `B4.1–B4.2` (`VS/DE`) · `B5.1–B5.2` (`VD/FR`)
- **Approved External Links (`4`):** `L01–L04` ([[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)]])

---

## Related Notes
- [[Official Sources Index]] | [[Official Sources Catalog.base]] | [[Challenge & Pitch Index]]
- [[GSK Challenge Brief & Context]] | [[Judging Rubric & Scoring Strategy]] | [[Six Non-Negotiable Guardrails & Legal Compliance]] | [[Six Unfair Edges & Cut List]] | [[Live Unseen Jury Exam Playbook]]
- [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)]] | [[Source T01 - Frozen 26-Canton Table (02-12-2026)]]
