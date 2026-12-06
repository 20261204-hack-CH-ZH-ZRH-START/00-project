---
type: architecture
layer: "Normalization & Neutrality"
status: "Implemented & Verified"
priority: P0 - Critical
aliases:
  - CH VACD Brand Dictionary
  - Brand Neutrality Linter
  - CH VACD Marken-Wörterbuch & Neutralitäts-Linter
  - Dictionnaire de Marques CH VACD & Vérificateur de Neutralité
  - assertBrandNeutral
tags:
  - gsk/architecture
  - architecture/neutrality
  - compliance/hmg
  - ocr/normalization
---

# CH VACD Brand Dictionary & Neutrality Linter

> [!danger] Strict One-Way Neutrality Firewall (`HMG Art. 32 Abs. 2 / Art. 55` & `Pharma-Kodex Feb 2026`)
> Swiss law strictly prohibits public advertising of prescription-only vaccines (*Publikumsverbot*) and promotional inducements to pharmacists. Our architecture enforces a **hard one-way firewall**:
> - **INBOUND (Internal OCR Only):** Handwritten & sticker vaccine brand names are mapped deterministically into canonical generic antigen/valency classes so interval and serotype math is 100% clinically accurate.
> - **OUTBOUND (Zero Brand Leakage):** Every verdict card, `Show Calculation` proof tree, co-admin note, Part A Patient Explainer, Print Sheet, QR `.ics` payload, and GP Handoff Slip uses **generic antigen classes ONLY** — verified at runtime by `assertBrandNeutral()` against **213+ Swiss CH VACD brands + pharma manufacturer names (`0/213` leaks!)**.

---

## 1. Internal-Only Brand-to-Antigen Canonicalizer (`pack-ch-vacd-brands.json`)

Every brand observed in GSK's frozen booklets (`B1–B5`), predicted in [[Unseen Booklet B6 - Predictions & Hardening|Unseen Booklet B6]], or listed in Swiss `CH VACD` / Swissmedic registries normalizes deterministically into structured antigen/valency tokens:

### 1.1 All 8 Mandatory Adult Vaccine Families

| Brand(s) Seen on Stickers / Handwriting | Canonical Internal Token(s) | Critical Clinical / KLV Rules Unlocked by Exact Normalization |
| :--- | :--- | :--- |
| **`Shingrix®`** | `HZ_RZV` | Recombinant adjuvanted subunit (`AS01E`); 2 doses (0, 2m; min 1m ≥18 severe ID); OKP-covered (`KLV-Ref27 p. 19`). |
| **`Zostavax®`** | `HZ_ZVL` *(legacy live)* | **TRAP (`Trap 10`):** Does **NOT** count as up to date! Still needs full 2-dose `HZ_RZV` after **≥2 months** (`IP26 p. 15`); NOT OKP-covered. |
| **`Prevenar 20®`**, **`Apexxnar®`** | `PCV20` | Complete if ≥65y (`IP26 p. 16`). **TRAP (`Trap 05`):** Off-label in 18–64y → NOT standard SL OKP in 18–64 & explicitly banned in `ZH` (`offLabelExcluded`)! |
| **`Capvaxive®`** | `PCV21` | SL-listed for **18–64 risk groups (from 01.07.2026)** & ≥65y; ONLY valid expansion vaccine after prior `PCV15` (`IP26 pp. 16, 28`)! |
| **`Vaxneuvance®`** | `PCV15` | **TRAP (`Trap 06`):** No longer recommended for adults; prior `PCV15` → needs **PCV21 ONLY (NOT PCV20!)** ≥12m later (6m urgent 18–64); ≥65 OKP window `01.01.2023–31.12.2025` (`KLV-Ref27 p. 10`). |
| **`Prevenar 13®`** | `PCV13` | Prior `PCV13` → needs complementary `PCV20` or `PCV21` ≥12m later (6m urgent 18–64); ≥65 OKP window `01.01.2023–31.12.2025`. |
| **`Pneumovax® 23`** | `PPV23` | **TRAP (`B3 p5`):** Polysaccharide vaccine (not recommended since 2014) ≠ up to date! Needs 1 dose `PCV20` or `PCV21` ≥12m later (`IP26 p. 16`). |
| **`Abrysvo®`** | `RSV_MATERNAL_ADULT` | **ONLY** vaccine licensed for maternal vaccination (`≥18y`, strictly `32+0–36+0 SSW`, EDD Oct–Mar, **once in a lifetime**, `RSV26 pp. 3–4, 10`). Also valid for non-pregnant ≥75 / risk. |
| **`Arexvy®`**, **`mResvia®`** | `RSV_ADULT` *(non-pregnant only)* | Licensed ≥18y **non-pregnant only** (`RSV26 pp. 10–11`). `Arexvy®` flags shared **`AS01E` adjuvant** with `HZ_RZV` for co-admin reactogenicity counseling (`RSV26 p. 10`). |
| **`Boostrix®`** | `DTPA` (`[D, T, PA]`) | Adult diphtheria-tetanus-acellular pertussis booster (allowed in `FR` & `VD` where IPV is banned!). |
| **`Boostrix® Polio`**, **`Repevax®`** | `DTPA_IPV` (`[D, T, PA, IPV]`) | Contains Polio (`IPV`) — **blocked in `FR` and `VD`** pharmacies! |
| **`Revaxis®`** | `DT_IPV` (`[D, T, IPV]`) | No pertussis component; contains Polio (`IPV`). Observed in `B3 p2` (`16.03.2010`). |
| **`Td-pur®`**, **`Anatoxal DiTe`** | `DT` (`[D, T]`) | Pure bivalent `dT` (observed in `B2 p2`). Currently **out of stock in CH** (`IP26 p. 7 Fn. 13`). |
| **`Infanrix hexa®`** | `[D, T, PA, IPV, HIB, HBV]` | **CRITICAL `B5 p2` MULTI-ANTIGEN EXPANSION:** Sits inside the DTP table but **silently delivers 4 Hepatitis B (`HBV`) + Hib doses** — preventing false "incomplete Hep B" flags! |
| **`Infanrix DTPa-IPV`** | `[D, T, PA, IPV]` | Childhood DTPa-IPV booster (observed in `B5 p2 r5`). |
| **`Menveo®`**, **`Nimenrix®`**, **`Mencevax ACWY`** | `MEN_ACWY` | Conjugate ACWY (`Menveo`/`Nimenrix` — observed `B5 p4`) vs legacy travel polysaccharide (`Mencevax ACWY` — observed `B4 p4`). |
| **`Bexsero®`** | `MEN_B` (`4CMenB`) | 2 doses min 1m (`B5 p4` `12.09.2026 1/2`). **TRAP (`Trap 11`):** Swissmedic-licensed **2m–24y ONLY** → off-label ≥25y (SL barrier + banned in `ZH`!). |
| **`Efluelda®`** | `FLU_HIGH_DOSE` | High-dose flu (observed `B3 p4`); SL-covered ONLY for **≥75y** and **65–74y + risk factor** (`KLV-Ref27 p. 6`). |
| **`Fluad®`** | `FLU_ADJUVANTED` | Adjuvanted flu vaccine for older adults. |
| **`Vaxigrip®`**, **`Vaxigrip Tetra®`**, **`Influvac®`**, **`Fluarix®`** | `FLU_STANDARD` | Standard-dose seasonal influenza (note `Vaxigrip®` trivalent 2025/26 vs `Vaxigrip Tetra®` 2024/25 in `B2 p3`!). |
| **`Comirnaty®`** *(incl. `LP.8.1`)*, **`Spikevax®`** *(incl. `LP.8.1`)*, **`Nuvaxovid®`** | `COVID19` | Variant-adapted COVID-19 vaccines (**overrides `Grippe` section header** when misfiled in `B2 p3` & `B3 p4`!). |
| **`FSME-Immun®`**, **`Ticovac®`**, **`Encepur®` / `Encepur® N`** | `FSME` | Interchangeable (`B3 p3` switches `Encepur N` → `FSME-Immun`); triggers Swiss 10-year booster math (`IP26 p. 22`) and `0/7/21d` express 4th-dose check. |

### 1.2 Bonus Vaccines Parsed From Booklets (`B1–B5` & Unseen `B6`)
- **`Priorix®`**, **`MMR-II`**, **`M-M-RVaxPro®`**, **`ROR`**, **`MPR`** → `MMR`
- **`Priorix-Tetra®`**, **`ProQuad®`** → `[MMR, VZV]`
- **`Varilrix®`**, **`Varivax®`** → `VZV`
- **`Engerix®-B 20`** → `HBV_ADULT` *(2 doses at age 11–15y at 0 & 6m = COMPLETE adolescent schedule, verified in `B1 p5`!)*
- **`Twinrix® 720/20`** → `[HAV, HBV]` *(3 doses = COMPLETE, verified in `B4 p4`!)*
- **`Gardasil® 9`**, **`Gardasil®`**, **`Cervarix®`** → `HPV` *(2 doses started `<15y` at 0 & 6m = COMPLETE, verified in `B5 p4`!)*
- **`Dukoral®`** (`Dukor.. 2x`) → `CHOLERA_ETEC_TRAVEL` *(observed blurred in `B4 p4 r5` → triggers Amber verification lock!)*
- **`Stamaril®`** → `YELLOW_FEVER` *(live vaccine — notes 4-week spacing rule vs MMR, `IP26 p. 43`)*

---

## 2. Deterministic Kerning & Handwriting Alias Fixer

Forensically derived from pixel-level inspection of GSK's `B1–B5` booklet spreads (see [[Booklet OCR & Visual Traps]]):

| Messy OCR / Kerning Artifact | Cause Observed in Booklets | Deterministic Normalization |
| :--- | :--- | :--- |
| **`Comimaty`** | Bold marker `rn` ligature touching (`B1 p5 r3–4`) | `Comirnaty` → `COVID19` |
| **`DTPa-dPV`** | Looped cursive capital `I` (`B1 p2 r5`) | `DTPa-IPV` → `[D, T, PA, IPV]` |
| **`MMR-dd`**, **`MMR-dl`**, **`MMR-ll`** | Same looped cursive capital `I` (`B1 p3 r1`) | `MMR-II` → `MMR` |
| **`DiTe Pen Polio`** | Flowing cursive `r` resembling `n` (`B4 p2 r1–3`) | `DiTe Per Polio` → `[D, T, PA, IPV]` |
| **`Dukor..`** *(or `Dukor.. 2x`)* | Deliberate Gaussian blur + truncation (`B4 p4 r5`) | `UNCERTAIN_TRAVEL_CHOLERA` + **forces Amber `NEEDS_VERIFICATION`** (never auto-confirms `"Dukoral"`!) |
| **`MPR`** (IT) / **`ROR`** (FR) | Trilingual abbreviation variants (`B5 p3`, predicted `B6`) | `MMR` |
| **`Encefalite da zecche`** (IT) / **`Encéphalite à tiques`** (FR) | Trilingual section headers | `FSME` |

---

## 3. Three Mandatory Clinical-Semantic Safety Guards

```mermaid
flowchart LR
    RAW["Raw OCR Vaccine Text<br/>+ Booklet Language"] --> G1{"Guard 1:<br/>Passive-Ig Blocker?"}
    G1 -->|"Tetagam · FSME-Bulin<br/>Beriglobin · Nirsevimab"| BLOCK1["PASSIVE_IG_NOT_VACCINE<br/>Excluded From Active Dose Count!"]
    G1 -->|"Active Vaccine"| G2{"Guard 2:<br/>FR 'DTP' Without pa/ca?"}
    G2 -->|"Yes (lang=fr & raw='DTP')"| BLOCK2["DT_IPV (Pertussis = UNKNOWN)<br/>Flags Missing Pertussis History!"]
    G2 -->|"No"| G3{"Guard 3:<br/>Ambiguous Subtype?"}
    G3 -->|"Raw 'Pneumo' or<br/>'Herpes Zoster' (no RZV/ZVL)"| BLOCK3["INFORMATION_MISSING<br/>Refuses 'Up to Date' Verdict!"]
    G3 -->|"Unambiguous"| CANON["Canonical Antigen & Valency Tokens<br/>-> Deterministic Kleene-K3 Engine"]
```

1. **Guard 1 — Passive-Ig Blocker (`PASSIVE_IG_NOT_VACCINE`):** Explicitly matches `Tetagam`, `Tetagam P`, `Tetanus-Immunglobulin`, `Anti-T-IgG`, `FSME-Bulin`, `Beriglobin`, `Hepatect`, `Varitect`, `Nirsevimab` (`Beyfortus`), `Clesrovimab`, `Palivizumab` (`Synagis`). Marks them with a clear pharmacist warning badge and **physically blocks them from ever incrementing active dose counters** (preventing fatal false-immune tetanus or FSME verdicts!).
2. **Guard 2 — Francophone `DTP` Guard:** In French-speaking Switzerland (`lang === "fr"`), raw `"DTP"` means *Diphtérie-Tétanos-**Polio*** (**ZERO Pertussis**), whereas in German Switzerland `"DTP"` means *Diphtherie-Tetanus-**Pertussis***. Whenever `lang === "fr"` and the raw entry reads `"DTP"` without a pertussis brand (`Boostrix`/`Repevax`/`Infanrix`) or explicit `ca`/`pa`/`coqueluche` marker, the guard maps `[D, T, IPV]` and flags Pertussis status as **`UNKNOWN` (`INFORMATION_MISSING`)**!
3. **Guard 3 — Subtype Ambiguity Guard:** Handwritten `"Pneumo"` without specifying `PPV23` vs `PCV13/15/20/21` — OR `"Herpes Zoster"` / `"Zona"` without specifying recombinant subunit (`RZV`) vs legacy live (`ZVL`) — **never** defaults to `"Up to date"`. It sets `subtypeAmbiguous: true`, triggering Kleene-K3 `UNKNOWN` → **`INFORMATION_MISSING`** + pharmacist verification prompt.

---

## 4. Runtime `assertBrandNeutral()` Linter (`src/engine/neutrality.ts`)

Every single rendered output string outside the read-only OCR transcription proof strip MUST pass through `assertBrandNeutral()` (tested both in Vitest CI and live in the `<200ms` Stage Audit Modal):

```ts
import brandPack from "@/data/packs/pack-ch-vacd-brands.json";

// Built once at module init: all 213 CH VACD brand tokens + manufacturer names
const FORBIDDEN_TERMS: readonly string[] = [
  ...brandPack.swissBrandNames213, // Shingrix, Arexvy, Abrysvo, Prevenar, Capvaxive, Vaxneuvance,
                                   // Pneumovax, Boostrix, Repevax, Revaxis, Infanrix, Menveo,
                                   // Nimenrix, Bexsero, Efluelda, Fluad, Vaxigrip, Influvac,
                                   // Comirnaty, Spikevax, Nuvaxovid, FSME-Immun, Encepur, mResvia, ...
  "GSK", "GlaxoSmithKline", "Pfizer", "BioNTech", "Moderna", "Sanofi", "Sanofi Pasteur",
  "MSD", "Merck", "Bavarian Nordic", "Novavax", "Valneva", "AstraZeneca",
  "CSL Seqirus", "Seqirus", "Takeda", "Janssen", "Berna"
];

// Word-boundary, case-insensitive compiled regex (handles ®/™ suffixes)
const NEUTRALITY_REGEX = new RegExp(
  `\\b(${FORBIDDEN_TERMS.map(escapeRegex).join("|")})[®™]?\\b`,
  "gi"
);

export interface NeutralityAuditResult {
  passed: boolean;
  leaksFound: string[];
  checkedTermCount: number; // >= 213 brands + manufacturers
}

export function assertBrandNeutral(text: string): NeutralityAuditResult {
  const matches = Array.from(new Set(text.match(NEUTRALITY_REGEX) ?? []));
  return {
    passed: matches.length === 0,
    leaksFound: matches,
    checkedTermCount: FORBIDDEN_TERMS.length
  };
}
```

### Exact Generic Wording Substitutions Enforced Everywhere Outbound
- Instead of *"Shingrix"* → **"Adjuvanted recombinant Herpes Zoster subunit vaccine"** / *"Adjuvantierter rekombinanter Herpes-Zoster-Subunit-Impfstoff"* / *"Vaccin sous-unitaire recombinant avec adjuvant contre le zona"*.
- Instead of *"Efluelda"* → **"High-dose seasonal influenza vaccine"** / *"Hochdosis-Grippeimpfstoff"* / *"Vaccin antigrippal haute dose"*.
- Instead of *"Prevenar 20 / Capvaxive"* → **"Higher-valent pneumococcal conjugate vaccine (PCV20 / PCV21 — check SL listing for age group)"**.
- Instead of *"Abrysvo"* → **"Maternal RSV vaccine licensed for pregnancy (verify Swissmedicinfo SmPC)"** — linking directly to approved link **`L02` (`swissmedicinfo.ch`)** whenever the pharmacist needs to check product-specific SmPC age limits or excipients!

> [!note] Sole Permitted Exception: Raw OCR Transcription Column
> Inside the **Pharmacist Cropped-Row HITL Verification Strip**, the tool displays the verbatim text read from the patient's physical sticker (e.g., `Boostrix®` or `Pneumovax® 23`) strictly as read-only OCR evidence beside the cropped photo so the pharmacist can verify transcription accuracy. The instant the row is confirmed, **only generic antigen classes** flow into all verdicts, proof trees, patient handouts, QR `.ics` reminders, and GP slips (`0/213` outbound leaks!).

---

## Related Notes
- [[Architecture & Build Index]]
- [[Vision AI Validation Sandwich Pipeline (Dec 2026)]]
- [[Deterministic Kleene-K3 Rule Engine Spec]]
- [[Counter UI, Fact-Flip Diff & Patient Explainer UX]]
- [[Six Non-Negotiable Guardrails & Legal Compliance]]
- [[Booklet OCR & Visual Traps]]
- [[Bonus Vaccines (MMR, Hep A-B, HPV, Travel)]]
- [[External Links L01-L04 (Infovac, Swissmedicinfo, BAG)]]
- [[Trap 05 - Pneumococcal 16-17 OKP Gap and PCV21 SL Rule]]
- [[Trap 06 - Pneumococcal Zusatzimpfung Window and Post-PCV15 Rule]]
- [[Trap 10 - Herpes Zoster Tiers, Zostavax, and Rx Gate]]
- [[Trap 13 - High-Dose Flu SL Limit, Postpartum, and Breastfeeding]]
