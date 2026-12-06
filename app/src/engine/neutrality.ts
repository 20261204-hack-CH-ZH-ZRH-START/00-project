import { CH_VACD_BRANDS_PACK, type BookletRowFixture, type Locale, type VaccineId } from "@/data/schemas";
import type { NormalizedDose } from "./types";

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const FORBIDDEN_TERMS: readonly string[] = Array.from(
  new Set([
    ...CH_VACD_BRANDS_PACK.swissBrandNames213,
    ...CH_VACD_BRANDS_PACK.pharmaManufacturers,
  ])
);

const NEUTRALITY_REGEX = new RegExp(
  `\\b(${FORBIDDEN_TERMS.map(escapeRegex).join("|")})[®™]?\\b`,
  "gi"
);

export interface NeutralityAuditResult {
  passed: boolean;
  leaksFound: string[];
  checkedTermCount: number;
}

/**
 * Runtime Neutrality Linter (HMG Art. 32/55 & Pharma-Kodex Feb 2026).
 * Scans outbound clinician & patient text for any of 213+ Swiss brands & pharma names.
 */
export function assertBrandNeutral(text: string): NeutralityAuditResult {
  const matches = Array.from(new Set((text.match(NEUTRALITY_REGEX) ?? []).map((m) => m.trim())));
  return {
    passed: matches.length === 0,
    leaksFound: matches,
    checkedTermCount: FORBIDDEN_TERMS.length,
  };
}

/** Fix observed B1-B5 kerning & handwriting ligature artifacts deterministically */
export function applyKerningAliases(raw: string): { fixed: string; appliedAlias: string | null } {
  let fixed = raw;
  let appliedAlias: string | null = null;
  const aliases = CH_VACD_BRANDS_PACK.kerningAliases as Record<string, string>;
  for (const [typo, canonical] of Object.entries(aliases)) {
    const re = new RegExp(`\\b${escapeRegex(typo)}\\b`, "gi");
    if (re.test(fixed)) {
      fixed = fixed.replace(re, canonical);
      appliedAlias = `${typo} → ${canonical}`;
    }
  }
  return { fixed, appliedAlias };
}

/** Parse Swiss DD.MM.YY, DD.MM.YYYY, Roman numeral months (19.II.16), or YYYY-only dates */
export function parseSwissDate(
  raw: string | null,
  dobIso?: string | null,
  evalDateIso = "2026-12-05"
): {
  dateIso: string | null;
  precision: "day" | "month" | "year" | "partial_illegible" | "missing";
  warnings: string[];
} {
  if (!raw || !raw.trim()) {
    return { dateIso: null, precision: "missing", warnings: ["Date missing"] };
  }
  const s = raw.trim();
  const warnings: string[] = [];

  if (s.includes("?") || s.includes("[?]")) {
    warnings.push(`Partial/illegible date '${s}' — pharmacist must verify`);
    return { dateIso: null, precision: "partial_illegible", warnings };
  }

  // Year-only: e.g. "1977", "1968", "1996"
  if (/^(19|20)\d{2}$/.test(s)) {
    return { dateIso: `${s}-01-01`, precision: "year", warnings: [`Year-only date (${s})`] };
  }

  // Roman numeral month: e.g. "19.II.16"
  const romanMap: Record<string, number> = {
    I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6,
    VII: 7, VIII: 8, IX: 9, X: 10, XI: 11, XII: 12,
  };
  const romanMatch = s.match(/^(\d{1,2})\.(I{1,3}|IV|VI{0,3}|IX|XI{0,2})\.(\d{2}|\d{4})$/i);
  if (romanMatch) {
    const day = parseInt(romanMatch[1], 10);
    const month = romanMap[romanMatch[2].toUpperCase()];
    const year = expandTwoDigitYear(romanMatch[3], dobIso, evalDateIso);
    warnings.push(`Roman numeral month '${romanMatch[2]}' parsed as month ${String(month).padStart(2, "0")}`);
    return {
      dateIso: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      precision: "day",
      warnings,
    };
  }

  // Standard Swiss DD.MM.YY or DD.MM.YYYY (or slashes)
  const dmy = s.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2}|\d{4})$/);
  if (dmy) {
    const day = parseInt(dmy[1], 10);
    const month = parseInt(dmy[2], 10);
    const year = expandTwoDigitYear(dmy[3], dobIso, evalDateIso);
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return { dateIso: null, precision: "partial_illegible", warnings: [`Invalid calendar date '${s}'`] };
    }
    const iso = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    if (iso > evalDateIso) {
      warnings.push(`Date ${iso} is in the future relative to ${evalDateIso} — check EXP vs administration date`);
    }
    if (dobIso && iso < dobIso) {
      warnings.push(`Date ${iso} precedes DOB ${dobIso} — verify transcription`);
    }
    return { dateIso: iso, precision: "day", warnings };
  }

  // ISO already
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    return { dateIso: s, precision: "day", warnings };
  }

  return { dateIso: null, precision: "partial_illegible", warnings: [`Unrecognized date format '${s}'`] };
}

function expandTwoDigitYear(yy: string, dobIso?: string | null, evalDateIso = "2026-12-05"): number {
  if (yy.length === 4) return parseInt(yy, 10);
  const n = parseInt(yy, 10);
  const evalYear = parseInt(evalDateIso.slice(0, 4), 10);
  const cand2000 = 2000 + n;
  const cand1900 = 1900 + n;
  const dobYear = dobIso ? parseInt(dobIso.slice(0, 4), 10) : 1900;
  if (cand2000 <= evalYear && cand2000 >= dobYear) return cand2000;
  return cand1900;
}

/**
 * Normalize any raw OCR / booklet row through the CH VACD brand dictionary & 3 safety guards:
 * 1. Product ALWAYS overrides page section header (fixes B2/B3 COVID-in-Flu & B5 Infanrix hexa!)
 * 2. Passive-Ig Blocker (Tetagam, FSME-Bulin, Nirsevimab, etc.)
 * 3. Francophone DTP Guard (FR raw "DTP" = D-T-Polio, ZERO Pertussis!)
 * 4. Subtype Ambiguity Guard (raw "Pneumo" or "Herpes Zoster" without subtype)
 * 5. Temporal Launch-Year Guard + EXP Quarantine
 */
export function normalizeBookletRow(
  row: BookletRowFixture,
  bookletLang: Locale,
  dobIso?: string | null,
  evalDateIso = "2026-12-05"
): NormalizedDose {
  const warnings: string[] = [];

  // 1. Kerning alias fix
  const { fixed, appliedAlias } = applyKerningAliases(row.vaccineTextRaw);
  if (appliedAlias) warnings.push(`Kerning normalized: ${appliedAlias}`);

  const lower = fixed.toLowerCase();
  const headerLower = (row.sectionHeaderRaw ?? "").toLowerCase();

  // 2. Date parsing + EXP quarantine check
  const parsedDate = row.dateIso
    ? { dateIso: row.dateIso, precision: row.datePrecision, warnings: [] as string[] }
    : parseSwissDate(row.administrationDateRaw, dobIso, evalDateIso);
  warnings.push(...parsedDate.warnings);

  if (row.expiryDateRaw && row.administrationDateRaw && row.administrationDateRaw.includes(row.expiryDateRaw)) {
    warnings.push(`Quarantined EXP (${row.expiryDateRaw}) matched date field — verify administration date!`);
  }

  // 3. Guard 1: Passive-Ig Blocker
  const isPassiveIg = CH_VACD_BRANDS_PACK.passiveImmunoglobulins.some((ig) => lower.includes(ig));
  if (isPassiveIg) {
    warnings.push("PASSIVE_IG_NOT_VACCINE: Passive immunoglobulin does NOT count toward active vaccination doses!");
    return {
      id: row.id,
      dateIso: parsedDate.dateIso,
      dateRaw: row.administrationDateRaw,
      datePrecision: parsedDate.precision,
      tokens: ["PASSIVE_IG"],
      vaccineId: "unknown",
      isLive: false,
      rawLabelReadOnly: row.vaccineTextRaw,
      sectionHeaderRaw: row.sectionHeaderRaw,
      entryProvenance: row.entryProvenance,
      legibility: row.legibility,
      isCrossedOut: row.isCrossedOut,
      isPassiveIg: true,
      subtypeAmbiguous: false,
      frDtpPertussisUnknown: false,
      needsPharmacistVerification: true,
      pharmacistConfirmed: false,
      guardWarnings: warnings,
      expiryDateQuarantined: row.expiryDateRaw,
      dateColumnNote: row.dateColumnNote,
      pass2Alternative: row.pass2Alternative,
      spreadIndex: row.spreadIndex,
      rowBox2d: row.rowBox2d,
    };
  }

  // 4. Guard 2: Francophone raw "DTP" without pertussis marker
  const frDtpMatch =
    bookletLang === "fr" &&
    /\bdtp\b/i.test(lower) &&
    !/(pa|ca|coqueluche|pertussis|boostrix|repevax|infanrix|pentavac|tetravac|hexacima)/i.test(lower);

  if (frDtpMatch) {
    warnings.push("FR DTP Guard: Francophone 'DTP' means Diphtérie-Tétanos-Polio (NO Pertussis) — Pertussis status UNKNOWN!");
    return {
      id: row.id,
      dateIso: parsedDate.dateIso,
      dateRaw: row.administrationDateRaw,
      datePrecision: parsedDate.precision,
      tokens: ["D", "T", "IPV"],
      vaccineId: "dtpa",
      isLive: false,
      rawLabelReadOnly: row.vaccineTextRaw,
      sectionHeaderRaw: row.sectionHeaderRaw,
      entryProvenance: row.entryProvenance,
      legibility: row.legibility,
      isCrossedOut: row.isCrossedOut,
      isPassiveIg: false,
      subtypeAmbiguous: false,
      frDtpPertussisUnknown: true,
      needsPharmacistVerification: true,
      pharmacistConfirmed: false,
      guardWarnings: warnings,
      expiryDateQuarantined: row.expiryDateRaw,
      dateColumnNote: row.dateColumnNote,
      pass2Alternative: row.pass2Alternative,
      spreadIndex: row.spreadIndex,
      rowBox2d: row.rowBox2d,
    };
  }

  // 5. Guard 3: Subtype ambiguity (raw "Pneumo" or bare "Prevenar" without valency; "Herpes Zoster"/"Zona" without RZV/ZVL)
  const isAmbiguousPneumo =
    (/(pneumo|pneumokok|pneumocoq)/i.test(lower) &&
      !/(prevenar\s*\d+|prevnar\s*\d+|apexxnar|capvaxive|vaxneuvance|pneumovax|synflorix|(?:pcv|vpc)\s*\d+|ppv\s*23|pneumo\s*23)/i.test(lower)) ||
    (/\b(prevenar|prevnar)\b/i.test(lower) && !/\b(prevenar|prevnar)\s*(7|13|20)\b/i.test(lower));
  const isAmbiguousHz =
    /(herpes\s*zoster|gürtelrose|\bzona\b|fuoco\s*di\s*sant|shingles)/i.test(lower) &&
    !/(shingrix|zostavax|\brzv\b|\bzvl\b|rekombinant|recombinant|ricombinante)/i.test(lower);

  if (isAmbiguousPneumo || isAmbiguousHz) {
    warnings.push(
      isAmbiguousPneumo
        ? "Subtype Ambiguous: 'Pneumo' does not distinguish PPV23 vs PCV13/15/20/21 — cannot mark Up to Date without verification!"
        : "Subtype Ambiguous: Herpes Zoster entry does not distinguish recombinant subunit (RZV) vs legacy live (ZVL) — verify!"
    );
    return {
      id: row.id,
      dateIso: parsedDate.dateIso,
      dateRaw: row.administrationDateRaw,
      datePrecision: parsedDate.precision,
      tokens: [isAmbiguousPneumo ? "PNEUMO_UNKNOWN_SUBTYPE" : "HZ_UNKNOWN_SUBTYPE"],
      vaccineId: isAmbiguousPneumo ? "pneumococcal" : "herpes_zoster",
      isLive: false,
      rawLabelReadOnly: row.vaccineTextRaw,
      sectionHeaderRaw: row.sectionHeaderRaw,
      entryProvenance: row.entryProvenance,
      legibility: row.legibility,
      isCrossedOut: row.isCrossedOut,
      isPassiveIg: false,
      subtypeAmbiguous: true,
      frDtpPertussisUnknown: false,
      needsPharmacistVerification: true,
      pharmacistConfirmed: false,
      guardWarnings: warnings,
      expiryDateQuarantined: row.expiryDateRaw,
      dateColumnNote: row.dateColumnNote,
      pass2Alternative: row.pass2Alternative,
      spreadIndex: row.spreadIndex,
      rowBox2d: row.rowBox2d,
    };
  }

  // 6. Product-first matching (ALWAYS overrides section header!)
  let matched = null as (typeof CH_VACD_BRANDS_PACK.canonicalMappings)[number] | null;
  for (const entry of CH_VACD_BRANDS_PACK.canonicalMappings) {
    if (entry.patterns.some((p) => matchPattern(lower, p))) {
      matched = entry;
      break;
    }
  }

  // Fallback to section header ONLY if product text was generic/unmatched
  if (!matched && headerLower) {
    for (const entry of CH_VACD_BRANDS_PACK.canonicalMappings) {
      if (entry.patterns.some((p) => matchPattern(headerLower, p))) {
        matched = entry;
        warnings.push(`Classified via section header '${row.sectionHeaderRaw}'`);
        break;
      }
    }
  }

  // Detect cross-section misfiling (e.g., Spikevax / Comirnaty inside Grippe!)
  if (
    matched?.vaccineId === "covid19" &&
    /(grippe|influenza)/i.test(headerLower)
  ) {
    warnings.push("Cross-section rescue: COVID-19 entry found inside Influenza table — classified by product!");
  }
  if (matched?.tokens.includes("HBV") && /(dipht|tétanos|tetanus)/i.test(headerLower)) {
    warnings.push("Multi-antigen expansion: Hexavalent dose in DTP table also counts toward Hepatitis B & Hib!");
  }

  // Temporal launch-year sanity check
  if (matched && parsedDate.dateIso) {
    const yr = parseInt(parsedDate.dateIso.slice(0, 4), 10);
    if (yr < matched.launchYearCh) {
      warnings.push(`Launch-year anomaly: date ${parsedDate.dateIso} predates Swiss availability (~${matched.launchYearCh})`);
    }
  }

  if (matched?.tokens.includes("MMR_RUBINI_INVALID_MUMPS")) {
    warnings.push("Legacy Rubini mumps strain ('Triviraten'): ineffective mumps protection — check full 2-dose MMR catch-up!");
  }

  // Detect truncated/partial brand inscriptions like "Dukor.. 2x" or Italian/French marginalia
  const hasTruncatedInscription = /(\.\.|…|\[illegible\]|\?\?)/i.test(row.vaccineTextRaw);
  const detectedCrossedOut =
    row.isCrossedOut || /\b(gestrichen|annulé|barré|annullato|cancellato|crossed\s*out)\b/i.test(lower);
  const detectedProvenance =
    row.entryProvenance !== "verified_stamped"
      ? row.entryProvenance
      : /\b(lt\.?\s*pat\.?|selon\s*pat|rif\.?\s*paz\.?|sec\.?\s*paz\.?)\b/i.test(lower)
        ? "patient_reported_lt_pat"
        : /\b(übertragen|recopié|copiato|trascritto)\b/i.test(lower)
          ? "transcribed_recopie"
          : row.entryProvenance;
  const effectiveLegibility = hasTruncatedInscription && row.legibility === "clear" ? "partial" : row.legibility;

  // Provenance & legibility verification triggers
  const needsVerification =
    effectiveLegibility !== "clear" ||
    hasTruncatedInscription ||
    detectedCrossedOut ||
    parsedDate.precision === "partial_illegible" ||
    parsedDate.precision === "missing" ||
    Boolean(row.uncertaintyReason) ||
    !matched ||
    warnings.some((w) => w.includes("Launch-year") || w.includes("Quarantined") || w.includes("future") || w.includes("Rubini"));

  if (hasTruncatedInscription) {
    warnings.push(`Truncated vaccine inscription ('${row.vaccineTextRaw}') — locked for pharmacist verification`);
  }
  if (detectedProvenance === "patient_reported_lt_pat") {
    warnings.push("Patient-reported ('lt. Pat.' / 'rif. paz.', no stamp/signature) — pharmacist should verify priming history");
  } else if (detectedProvenance === "transcribed_recopie") {
    warnings.push("Transcribed ('recopié' / 'copiato') from earlier record — no original stamp");
  }
  if (detectedCrossedOut) {
    warnings.push("Entry appears crossed out / cancelled — excluded from active dose counts until confirmed");
  }

  return {
    id: row.id,
    dateIso: parsedDate.dateIso,
    dateRaw: row.administrationDateRaw,
    datePrecision: parsedDate.precision,
    tokens: matched ? [...matched.tokens] : ["UNRECOGNIZED"],
    vaccineId: (matched?.vaccineId as VaccineId | "bonus") ?? "unknown",
    isLive: matched?.isLive ?? false,
    adjuvant: matched?.adjuvant,
    rawLabelReadOnly: row.vaccineTextRaw,
    sectionHeaderRaw: row.sectionHeaderRaw,
    entryProvenance: detectedProvenance,
    legibility: effectiveLegibility,
    isCrossedOut: detectedCrossedOut,
    isPassiveIg: false,
    subtypeAmbiguous: false,
    frDtpPertussisUnknown: false,
    needsPharmacistVerification: needsVerification,
    pharmacistConfirmed: !needsVerification,
    guardWarnings: warnings,
    expiryDateQuarantined: row.expiryDateRaw,
    dateColumnNote: row.dateColumnNote,
    pass2Alternative: row.pass2Alternative,
    spreadIndex: row.spreadIndex,
    rowBox2d: row.rowBox2d,
  };
}

function matchPattern(text: string, pattern: string): boolean {
  const p = pattern.toLowerCase();
  // Use word boundaries for single-word alphabetic/alphanumeric tokens (prevents 'storage'/'Frage' matching 'rage'!)
  if (/^[a-z0-9àâäéèêëîïôöùûüç-]+$/i.test(p) && p.length <= 8) {
    return new RegExp(`\\b${escapeRegex(p)}\\b`, "i").test(text);
  }
  return text.includes(p);
}

/** Programmatically sort normalized doses chronologically by ISO date (fixes B3 non-chronological rows!) */
export function sortDosesChronologically(doses: NormalizedDose[]): NormalizedDose[] {
  return [...doses].sort((a, b) => {
    if (!a.dateIso && !b.dateIso) return 0;
    if (!a.dateIso) return 1;
    if (!b.dateIso) return -1;
    return a.dateIso.localeCompare(b.dateIso);
  });
}
