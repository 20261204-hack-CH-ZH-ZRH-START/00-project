# The Trusted Vaccine Navigator 🇨🇭
**GSK × START Hack League Zürich 2026 (4–6 Dec 2026) — Private Team Repository**

15-second, cited, brand-neutral vaccination decision support for Swiss pharmacies ahead of the **1 January 2027 OKP reform (*Art. 12a KLV*)** — uniting **BAG Impfplan 2026 + Sept 2026 RSV Bulletin**, **all 26 cantonal pharmacy ordinances (`208` rules)**, and **2026 vs 2027 insurance coverage** in one deterministic workflow.

> **Internal Hackathon Notice (`data/00_README.pdf`):** Keep this repository **PRIVATE** to the hackathon team and START/GSK organizers. Do not publish the `data/` pack publicly.

---

## 1. Quickstart for Teammates (30 Seconds)

```bash
cd app
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser.

### Optional: Enable Live Camera / Vision OCR for Unseen Jury Booklet (`B6`)
The entire 3-layer Swiss clinical/cantonal/OKP rule engine, `Cmd+K` source search, and demo booklets **B1–B5** work **100% offline** with zero API keys. To enable live Gemini Vision OCR for scanning an unseen paper/photo booklet (`B6`) on stage:

```bash
cp app/.env.example app/.env.local
# Edit app/.env.local and paste: GEMINI_API_KEY=your_key_here
```

Restart `npm run dev` (or `npm run build && npm start`) — the badge inside **Scan Vaccination Booklet** will switch to **`Live Vision Ready`**.

### Run Typecheck, Automated Golden Tests (`22/22`), & Production Build

```bash
cd app
npm run typecheck
npm test
npm run build
```

---

## 2. Pitch Deck & Stage Playbook (`docs/`)

Everything needed to rehearse and present on stage is in [`docs/`](./docs):

| File | Purpose |
| --- | --- |
| [`docs/Trusted_Vaccine_Navigator_Pitch_Deck.pptx`](./docs/Trusted_Vaccine_Navigator_Pitch_Deck.pptx) | **9-slide 16:9 PowerPoint presentation** (verified in both Apple Keynote & Microsoft PowerPoint) with **Presenter View speaker notes** on every slide |
| [`docs/Trusted_Vaccine_Navigator_Pitch_Deck.key`](./docs/Trusted_Vaccine_Navigator_Pitch_Deck.key) | Native **Apple Keynote** version of the 9-slide pitch deck |
| [`docs/Trusted_Vaccine_Navigator_Pitch_Deck.pdf`](./docs/Trusted_Vaccine_Navigator_Pitch_Deck.pdf) | High-resolution **PDF slide deck backup** |
| [`docs/STAGE_PITCH_AND_DEMO_SCRIPT.md`](./docs/STAGE_PITCH_AND_DEMO_SCRIPT.md) | **Minute-by-minute live demo choreography** + cheat-sheet for the unseen jury questions, unseen booklet `B6`, and French / fact-flip tests |

---

## 3. What’s Built (100% Coverage of GSK Slides 9–14)

1. **Part 1 — Counter Assistant (Core):**
   - Clean 2-step counter UX (`Ask a Question` in **DE / FR / IT / EN** + hands-free **Voice Mic `🎙️`**).
   - Evaluates all **8 mandatory Swiss adult vaccines** (*Influenza, COVID-19, FSME/TBE, Herpes Zoster, dTpa ± Polio, Pneumococcal, Meningococcal, RSV*) across **Medical Need**, **Cantonal Pharmacy Law**, and **OKP Coverage (`05.12.2026` vs `01.01.2027`)** in `< 1 ms`.
   - **Minimal Clarifying Questions (Kleene 3-valued logic):** Never guesses missing dates or pregnancy weeks — asks only for missing facts that mathematically flip the verdict.
   - **Instant Official Knowledge Base Search (`Cmd+K`):** Searches all `34` official BAG/KLV PDF passages and `208` cantonal rules with 1-click jump to the **yellow-highlighted official PDF page**, SHA-256 hash, version date, and `bag.admin.ch` URL.
2. **Part 2 — Patient Explainer & Handoff (`Part A`):**
   - Plain-language patient handout in **DE / FR / IT / EN** (what it protects against, why recommended, common side effects, exact cost tier, 15-min post-vaccination observation note).
   - **Always-on Zero-PII QR Code:** Scannable take-home summary QR + `.ics` next-dose calendar reminder QR (zero patient email/phone collected).
   - **1-Click Doctor Referral Note:** Auto-generated clinical handoff slip whenever cantonal law (e.g., Neuchâtel Shingles/Pneumo), pregnancy rules, or *Art. 4a Abs. 1bis KLV* requires a physician.
3. **Part 3 — Vaccination Booklet Reader (`Part B`):**
   - Live webcam (`Use Camera`) or multi-spread photo/PDF upload (`B1–B5` offline + live Vision OCR for `B6`).
   - **Local Browser Privacy Shield:** Masks patient Name & Street on spread `0` in HTML5 Canvas before upload; stamp-aware Laplacian blur detector flags unreadable dates.
   - **Human-in-the-Loop Row Confirmation & Quarantine:** Crops blurry handwritten rows for pharmacist confirmation; ignores crossed-out stickers; blocks passive antibodies (*Beyfortus*, *Tetagam*) from counting as active immunizations; maps `235+` Swiss trade names to generic `CH VACD` clinical tokens.
   - **Booklet Schedule & `Show calculation` Strip:** Displays recorded doses, last dose date, next due date, and exact BAG interval formula.

---

## 4. Repository Layout

```text
.
├── app/                  # Next.js 15 + TypeScript pharmacy web application & Vitest suite (22/22 passing)
│   ├── src/engine/       # Pure deterministic 3-layer Swiss rule engine (<1 ms, 0 LLM calls)
│   ├── src/data/         # Audited JSON rule packs (208 cantonal rules, 34 PDF bbox citations, CH VACD map)
│   ├── src/components/   # Step 1/2 counter UI, PDF proof drawer, Cmd+K search, Booklet scanner, QR handout
│   └── tests/            # Exhaustive golden test suite (tests/golden.test.ts)
├── docs/                 # Pitch deck (.pptx, .key, .pdf) & live stage demo script
├── knowledge-graph/      # 91-note Obsidian regulatory & clinical audit vault
└── data/                 # Frozen GSK hackathon reference pack (02.12.2026 snapshot — internal team only)
```
