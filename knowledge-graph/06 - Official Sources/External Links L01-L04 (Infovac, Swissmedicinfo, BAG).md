---
type: source
source_id: "L01-L04"
publisher: "Infovac / Swissmedic / BAG"
doc_type: "Approved Official External Portals (4 Live URLs)"
language: "DE / FR / IT"
version_date: "Live (verified 02.12.2026)"
retrieved_on: "02.12.2026"
authority_rank: "2 - Approved Official External Portals"
source_url: "https://www.infovac.ch"
aliases:
  - "L01"
  - "L02"
  - "L03"
  - "L04"
  - "Approved Links L01-L04"
  - "Infovac"
  - "Swissmedicinfo"
  - "AIPS"
tags:
  - gsk/source
  - source/external-links
  - ux/patient-explainer
  - ux/i-dont-know-pointer
---

# External Links `L01–L04` — Approved Official Swiss Portals (`Infovac`, `Swissmedicinfo`, `BAG`)

> [!info] Forensic Link Registry (`04_Sources_metadata.xlsx` — Rows `L01–L04`, Checked `02.12.2026`)
> These **4 live official Swiss portals** are the ONLY non-file external URLs explicitly approved in `04_Sources_metadata.xlsx`. Every `"I don't know — check X"` pointer, Part A Patient Explainer link, and product SmPC lookup in our Trusted Vaccine Navigator MUST link strictly to these approved portals (plus the per-canton official URLs in [[Source T01 - Frozen 26-Canton Table (02-12-2026)|T01]])!

---

## Complete Catalog of Approved External Links (`L01–L04`)

| ID | Official Title | Publisher | Languages | Approved URL | Exact Purpose Inside Our Navigator |
| :-: | :--- | :--- | :---: | :--- | :--- |
| **`L01`** | **Infovac – Swiss vaccination information** | `Infovac (Univ. Geneva)` | `DE / FR / IT` | https://www.infovac.ch | **Part A Patient Explainer:** Plain-language, independent Swiss expert sheets explaining what each vaccine protects against, why it is recommended, and expected side effects. Zero pharma branding! |
| **`L02`** | **Swissmedicinfo – product information (`AIPS`)** | `Swissmedic / HCI` | `DE / FR / IT` | https://www.swissmedicinfo.ch | **Pharmacist SmPC & Safety Lookups:** Official Swissmedic Fachinformation (SmPC) & patient leaflet for checking: (1) **age limits** (e.g., [[Canton AG - Aargau\|AG\|COVID-19]] *"age per product info"*, `Bexsero®` `≤24y` off-label cutoff, `PCV20` off-label `18–64` vs `PCV21` `≥18`), (2) **trace excipient/antibiotic components** (e.g., `Penicillin?` in [[Booklet B3 - Margrit Zbinden-Gerber (BE, DE)\|B3]] or vaccine-component allergy in `B6`), (3) **co-administration precautions** (`RSV26 p. 7`!), (4) **FSME accelerated D1–D2 (`14d`) SmPC check**. |
| **`L03`** | **BAG – Schweizerischer Impfplan (web page)** | `BAG` | `DE / FR / IT` | https://www.bag.admin.ch/de/schweizerischer-impfplan | **Clinical Update & Maintenance Pointer:** Live landing page for the Swiss Vaccination Plan ([[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)\|D01]]) and interim BAG/EKIF Bulletins (such as [[Source D05 - BAG Bulletin 2026 RSV Recommendation\|D05]]). Powers our pitch's *"How to keep the Navigator up to date in real Swiss pharmacies"* slide! |
| **`L04`** | **BAG – Prophylaktische Impfungen (OKP)** | `BAG` | `DE / FR / IT` | https://www.bag.admin.ch/de/prophylaktische-impfungen | **Reimbursement & SL Status Pointer:** Live landing page for KLV `Art. 12a` reimbursement ([[Source D02 - KLV Art 12a Reference Document 2027\|D02]]), including future updates on whether **non-pregnant adult RSV reimbursement** (currently under review as of Autumn 2026!) or `PCV21` SL listings change after `02.12.2026`! |

---

## Where Each Link Fires Automatically in `"I Don't Know, Check X"` Workflows

> [!tip] Guardrail #2 Operationalization ([[Six Non-Negotiable Guardrails & Legal Compliance]])
> A winning navigator NEVER says a generic *"consult a doctor"* or guesses outside the frozen pack — it routes every out-of-scope or live-status question to the **exact right approved portal**:
> - **Patient asks for neutral brochure / side-effect detail** → Link **`L01` (`infovac.ch`)** on the Part A Easy-Read Patient Card & Print Sheet.
> - **Pharmacist asks about exact excipients, latex, neomycin, SmPC off-label bounds, or `AG|COVID-19` product age** → Link **`L02` (`swissmedicinfo.ch`)**!
> - **Pharmacist asks about a post-`02.12.2026` clinical recommendation change or rare disease outside the 8 mandatory vaccines** → Link **`L03` (`bag.admin.ch/de/schweizerischer-impfplan`)**!
> - **Pharmacist asks whether non-pregnant adult RSV has entered OKP/SL since Autumn 2026, or exact current CHF Spezialitätenliste price/limitation** → Link **`L04` (`bag.admin.ch/de/prophylaktische-impfungen`)**!
> - **Pharmacist asks about a post-`02.12.2026` cantonal ordinance change (especially for `NE` conflict, `6` `pharmaSuisse only` cantons, or `GL 2020 / SG 2021 / TI 2024`)** → Link that canton's exact official `Source URL` from [[Source T01 - Frozen 26-Canton Table (02-12-2026)|T01]]!

---

## Related Notes
- [[Official Sources Index]] | [[Official Sources Catalog.base]] | [[Six Non-Negotiable Guardrails & Legal Compliance]]
- [[Source D01 - Swiss Vaccination Plan 2026 (BAG-EKIF)]] | [[Source D02 - KLV Art 12a Reference Document 2027]] | [[Source D05 - BAG Bulletin 2026 RSV Recommendation]] | [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] | [[Source P00 - GSK README & Pitch Presentation]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]] | [[Epistemic Provenance & Conflict Handling]] | [[CH VACD Brand Dictionary & Neutrality Linter]]
