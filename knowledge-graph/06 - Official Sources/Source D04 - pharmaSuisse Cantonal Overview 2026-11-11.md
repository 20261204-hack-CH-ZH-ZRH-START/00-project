---
type: source
source_id: "D04"
publisher: "pharmaSuisse"
doc_type: "Industry overview (PDF, 1 p.)"
language: "DE"
version_date: "Stand 11.11.2026"
retrieved_on: "02.12.2026"
authority_rank: "2 - Official Industry Cross-Check (Secondary)"
source_url: "https://pharmasuisse.org/system/files/media/documents/2026-11/261111_Erlaubte%20Impfungen%20in%20der%20Apotheke%20nach%20Kantonen.pdf"
aliases:
  - "D04"
  - "pharmaSuisse 11.11.2026"
  - "pharmaSuisse Cantonal Overview"
  - "Erlaubte Impfungen in der Apotheke nach Kantonen"
  - "Vaccinations autorisées en pharmacie par canton"
tags:
  - gsk/source
  - source/official-pdf
  - layer/cantonal
  - provenance/secondary
---

# Source D04 — pharmaSuisse Cantonal Overview (`Stand 11.11.2026`)

> [!info] Forensic Document Metadata (`04_Sources_metadata.xlsx` — Row `D04`)
> - **Attached PDF:** [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf]] (`1 page`, `91,772 bytes`)
> - **SHA-256 Fingerprint:** `7e9f8b65f5fe6223457344f0a9c82de94da3a093f3bd2e6895fccda242a4eeb6`
> - **Publisher / Author:** `pharmaSuisse` (Swiss Pharmacists' Association)
> - **Version / Stand:** `Stand 11.11.2026` | **Frozen / Retrieved On:** `02.12.2026`
> - **Original Official URL:** https://pharmasuisse.org/system/files/media/documents/2026-11/261111_Erlaubte%20Impfungen%20in%20der%20Apotheke%20nach%20Kantonen.pdf
> - **Role in 3-Layer Architecture:** **Secondary Cross-Check for Layer 3 (Cantonal Pharmacy Scope)** — covers all **26 cantons × 16 vaccine columns (`416 cells`)**, paired against primary cantonal legislation inside [[Source T01 - Frozen 26-Canton Table (02-12-2026)|T01]].

---

## Verbatim Legal Precedence Disclaimer (Header of [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1|p. 1]])

> [!danger] Cantonal Law ALWAYS Prevails Over `D04`!
> > *"Wichtig: **Es gelten übergeordnet immer die kantonalen Bestimmungen.** Bitte wenden Sie sich bei Unsicherheiten an Ihren Kanton. Sollte eine Information inkorrekt sein, können Sie uns gerne ein Mail an `impfen@pharmasuisse.org` senden."*
>
> Under `Art. 24 Abs. 3 HMG` (confirmed in [[Source D03 - BAG Commentary KLV Amendments 2026-2027|D03 p. 3]] and [[Source T01 - Frozen 26-Canton Table (02-12-2026)|T01 README]]), **primary cantonal law always overrides `D04` whenever they disagree**!

---

## Exact Matrix Structure (`26 Cantons × 16 Vaccines = 416 Cells`)

- **Age column (`Alter [Jahre]`):** `16` for all 26 cantons.
- **16 Vaccine columns:** `Covid-19`, `Grippe`, `FSME`, `Hep. A`, `Hep. B`, `Hep. AB`, `MMR`, **`dTpa`**, **`IPV`** *(separate column!)*, `HPV`, `Meningokokken`, `Pneumokokken`, `Herpes Zoster`, `Varizellen`, `RSV`, `Tollwut¹` *(pre-exposure only)*.
- **Cell symbols:** Green = `erlaubt` (Allowed) · Red = `nicht erlaubt` (Not allowed) · `*` = `Nur Folgeimpfungen erlaubt` (Follow-up doses only — 1st dose by doctor) · Unique custom text cell: **`VD | HPV = >27 Jahre`**!
- **Forensic Audit Verification (`0 mismatches`):** Cross-checking all `208` GSK-scope cells of [[pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf#page=1|D04]] against the `pharmaSuisse 11.11.2026` column of [[Source T01 - Frozen 26-Canton Table (02-12-2026)|T01]] yields **0/208 discrepancies**.

---

## Where `D04` Disagrees With Primary Cantonal Law — AND Where `D04` Is Our Sole Source!

### 1. Direct Disagreement (EXACTLY 1 Canton — [[Canton NE - Neuchâtel]], 3 Cells!)
| Cell | `D04` (`pharmaSuisse 11.11.2026`) | Binding Cantonal Text (`NE` Arrêté `05.09.2023`) | Governing Rule in Navigator |
| :--- | :--- | :--- | :--- |
| **`NE \| Pneumococcal`** | Green (`Allowed`, `16+`) | **Not on cantonal list** | **Doctor only** — disclose both sources! (Tested LIVE in [[Booklet B2 - Pierre-Alain Rochat (NE, FR)\|B2]]!) |
| **`NE \| Meningococcal`** | Green (`Allowed`, `16+`) | **Not on cantonal list** | **Doctor only** — disclose both sources! |
| **`NE \| Herpes zoster`** | Green (`Allowed`, `16+`, no age cap) | **Allowed ONLY `> 65 years`** (`Min. age = 65`) | **`≥ 65` only** (`<65` → Doctor!) — disclose both sources! |

### 2. Where `D04` Is the SOLE Provenance Source (`58 / 208` Rule Rows!)
Because no primary cantonal legal text was found (or older cantonal text predates recent expansions), **58 of 208 rules** rely on `D04` (`pharmaSuisse only`) and MUST carry an explicit epistemic caveat ([[Epistemic Provenance & Conflict Handling]]):
- **6 Entire Cantons (`48 rows`):** [[Canton AI - Appenzell Innerrhoden|AI]], [[Canton JU - Jura|JU]], [[Canton NW - Nidwalden|NW]], [[Canton OW - Obwalden|OW]], [[Canton SH - Schaffhausen|SH]], [[Canton VD - Vaud|VD]] — *cantonal general conditions (pregnancy, immunodeficiency, autoimmune, off-label) NOT checked; assume healthy, non-pregnant persons!*
- **Mixed-Provenance Rows (`10 rows` across 3 older-text cantons):**
  - [[Canton GL - Glarus|GL]] (`2020 text`, 4 rows): `COVID-19`, `Herpes zoster`, `dTpa`, `Pneumococcal`
  - [[Canton SG - St. Gallen|SG]] (`2021 text`, 2 rows): `Herpes zoster`, `Pneumococcal`
  - [[Canton TI - Ticino|TI]] (`2024 circular`, **4 rows**): **`Herpes zoster`, `Pneumococcal`, `Meningococcal`, `RSV`!**
- **Conservative RSV Exclusion on General Swiss-Plan Text (`3 rows`):** [[Canton AR - Appenzell Ausserrhoden|AR]], [[Canton TG - Thurgau|TG]], [[Canton UR - Uri|UR]] — generic Swiss-plan wording in cantonal text, **Red (`nicht erlaubt`) in `D04`** → conservatively treated as **Not in cantonal list (Doctor only)**!

### 3. Critical `dTpa` vs `IPV` Column Split Revealed by `D04`
- **`FR`:** `dTpa` Green · `IPV` **Red** → **NO `dTpa-IPV`!** ([[Canton FR - Fribourg]])
- **`VD`:** `dTpa` Green `*` (Follow-up) · `IPV` **Red** → **Follow-up `dTpa` ONLY, NO `dTpa-IPV`!** ([[Canton VD - Vaud]])
- **`GL`:** Both `dTpa` and `IPV` **Red** → ONLY canton banning plain `dTpa`! ([[Canton GL - Glarus]])
- **`GR`:** Both `dTpa` and `IPV` Green `*` → Follow-up doses only! ([[Canton GR - Graubünden]])

---

## Related Notes
- [[Official Sources Index]] | [[Official Sources Catalog.base]] | [[Cantons Index]] | [[26 Cantons Matrix.base]]
- [[Source T01 - Frozen 26-Canton Table (02-12-2026)]] | [[Source D03 - BAG Commentary KLV Amendments 2026-2027]]
- [[Trap 14 - Franchise vs Selbstbehalt and Neuchatel Conflict]] | [[Cantonal Flip-One-Fact Traps]] | [[Epistemic Provenance & Conflict Handling]]
- [[Canton NE - Neuchâtel]] | [[Canton VD - Vaud]] | [[Canton TI - Ticino]] | [[Canton GR - Graubünden]]
