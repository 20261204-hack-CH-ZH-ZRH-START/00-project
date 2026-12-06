import { MANDATORY_VACCINE_IDS, CANTONAL_PACK, type CantonCode, type Locale, type VaccineId } from "@/data/schemas";
import { addDaysIso, addMonthsIso, ageAtDate } from "@/engine/vaccines";
import type { NormalizedDose, PatientFacts } from "@/engine/types";

export interface SlotExtractionResponse {
  mode: "live_gemini" | "offline_regex";
  patch: Partial<PatientFacts>;
  extractedLabels: string[];
  detectedLocale?: Locale;
  modelUsed?: string;
}

export interface SampleCounterPrompt {
  id: string;
  label: string;
  locale: Locale;
  query: string;
  tag: string;
  localizedQueries: Record<Locale, string>;
}

export const SAMPLE_COUNTER_PROMPTS: SampleCounterPrompt[] = [
  {
    id: "gsk-55-zh",
    label: "55y Healthy · Zürich · Flu + Shingles",
    locale: "de",
    query: "55-jähriger gesunder Patient in Zürich (ZH): Können Grippe und Gürtelrose heute in der Apotheke geimpft werden und was bezahlt die OKP?",
    tag: "Self-Pay Check",
    localizedQueries: {
      en: "55-year-old healthy adult in Zurich (ZH): Can I get flu and shingles vaccines today in the pharmacy, and what does basic insurance pay?",
      de: "55-jähriger gesunder Patient in Zürich (ZH): Können Grippe und Gürtelrose heute in der Apotheke geimpft werden und was bezahlt die OKP?",
      fr: "Adulte de 55 ans en bonne santé à Zurich (ZH) : puis-je recevoir la grippe et le zona aujourd'hui en pharmacie, et que paie l'assurance de base ?",
      it: "Adulto sano di 55 anni a Zurigo (ZH): posso fare influenza e fuoco di Sant'Antonio oggi in farmacia e cosa paga la cassa malati?",
    },
  },
  {
    id: "ne-conflict",
    label: "66y Neuchâtel · Shingles + Pneumo",
    locale: "fr",
    query: "Patient 66 ans à Neuchâtel (NE), en bonne santé, souhaite zona et pneumocoques aujourd'hui (2027).",
    tag: "Canton Law Conflict",
    localizedQueries: {
      en: "66-year-old healthy adult in Neuchatel (NE), asking for shingles and pneumococcal vaccines today in 2027.",
      de: "66-jähriger gesunder Patient in Neuenburg (NE), möchte heute Gürtelrose und Pneumokokken impfen (2027).",
      fr: "Patient 66 ans à Neuchâtel (NE), en bonne santé, souhaite zona et pneumocoques aujourd'hui (2027).",
      it: "Paziente sano di 66 anni a Neuchâtel (NE), chiede vaccino herpes zoster e pneumococco oggi (2027).",
    },
  },
  {
    id: "rsv-2027-trap",
    label: "78y Zürich · Adult RSV in 2027",
    locale: "de",
    query: "78-jähriger gesunder Patient in Zürich (ZH) ab 01.01.2027: Bezahlt die Krankenkasse RSV in der Apotheke?",
    tag: "2027 Coverage",
    localizedQueries: {
      en: "78-year-old healthy adult in Zurich (ZH) from 01.01.2027: Does basic insurance cover the RSV vaccine in the pharmacy?",
      de: "78-jähriger gesunder Patient in Zürich (ZH) ab 01.01.2027: Bezahlt die Krankenkasse RSV in der Apotheke?",
      fr: "Patient de 78 ans en bonne santé à Zurich (ZH) dès le 01.01.2027 : l'assurance de base rembourse-t-elle le VRS en pharmacie ?",
      it: "Paziente sano di 78 anni a Zurigo (ZH) dal 01.01.2027: la cassa malati rimborsa l'RSV in farmacia?",
    },
  },
  {
    id: "maternal-rsv",
    label: "Pregnant 34w · RSV + Flu (ZH)",
    locale: "de",
    query: "Schwangere 31 Jahre in ZH, 34 SSW, Geburtstermin Januar, erste Schwangerschaft — RSV und Grippe?",
    tag: "Pregnancy",
    localizedQueries: {
      en: "Pregnant 31-year-old in Zurich (ZH), 34 weeks pregnant, due date January, first pregnancy — RSV and flu today?",
      de: "Schwangere 31 Jahre in ZH, 34 SSW, Geburtstermin Januar, erste Schwangerschaft — RSV und Grippe?",
      fr: "Femme enceinte de 31 ans à Zurich (ZH), 34 SA, terme en janvier, première grossesse — VRS et grippe ?",
      it: "Donna incinta di 31 anni a Zurigo (ZH), 34 settimane, parto a gennaio, prima gravidanza — RSV e influenza?",
    },
  },
  {
    id: "ti-gr-fsme",
    label: "Ticino Resident · Hiking Graubünden",
    locale: "it",
    query: "Paziente 42 anni residente in Ticino (TI) che fa escursioni nei Grigioni (GR), vaccinazione TBE / FSME?",
    tag: "Tick Travel",
    localizedQueries: {
      en: "42-year-old living in Ticino (TI) who goes hiking in Graubuenden (GR), asking about tick-borne encephalitis (FSME) vaccine.",
      de: "42-jähriger Patient aus dem Tessin (TI), wandert in Graubünden (GR), Frage zur FSME-Zeckenimpfung.",
      fr: "Patient de 42 ans résidant au Tessin (TI) faisant de la randonnée aux Grisons (GR), vaccination MEVE / FSME ?",
      it: "Paziente 42 anni residente in Ticino (TI) che fa escursioni nei Grigioni (GR), vaccinazione TBE / FSME?",
    },
  },
  {
    id: "fr-polio-ban",
    label: "38y Fribourg · Tetanus + Polio",
    locale: "fr",
    query: "Adulte 38 ans à Fribourg (FR), demande un rappel dTpa-IPV avec polio en pharmacie.",
    tag: "Polio Rule",
    localizedQueries: {
      en: "38-year-old adult in Fribourg (FR), asking for a combined dTpa-IPV tetanus + polio booster in the pharmacy.",
      de: "38-jähriger Erwachsener in Freiburg (FR), wünscht eine kombinierte dTpa-IPV-Auffrischung mit Polio in der Apotheke.",
      fr: "Adulte 38 ans à Fribourg (FR), demande un rappel dTpa-IPV avec polio en pharmacie.",
      it: "Adulto di 38 anni a Friburgo (FR), chiede un richiamo combinato dTpa-IPV con polio in farmacia.",
    },
  },
  {
    id: "ckd-conflict",
    label: "52y Kidney Stage 3 · Pneumo",
    locale: "en",
    query: "52yo patient in Zurich (ZH) with CKD stage 3 asking about pneumococcal vaccination in 2027.",
    tag: "Guideline Conflict",
    localizedQueries: {
      en: "52yo patient in Zurich (ZH) with CKD stage 3 asking about pneumococcal vaccination in 2027.",
      de: "52-jähriger Patient in Zürich (ZH) mit Niereninsuffizienz Stadium 3 (CKD 3) fragt nach Pneumokokken-Impfung 2027.",
      fr: "Patient de 52 ans à Zurich (ZH) avec insuffisance rénale stade 3 (IRC 3) demande le vaccin pneumococcique en 2027.",
      it: "Paziente di 52 anni a Zurigo (ZH) con insufficienza renale stadio 3 (CKD 3) chiede il vaccino pneumococcico nel 2027.",
    },
  },
];

const CANTON_ALIASES: Record<string, CantonCode> = {
  aargau: "AG", argovie: "AG", argovia: "AG", aarau: "AG", baden: "AG",
  "appenzell innerrhoden": "AI", "appenzell rhodes-intérieures": "AI",
  "appenzell ausserrhoden": "AR", "appenzell rhodes-extérieures": "AR", herisau: "AR",
  bern: "BE", berne: "BE", berna: "BE", biel: "BE", bienne: "BE", thun: "BE",
  "basel-landschaft": "BL", "basel-land": "BL", "bâle-campagne": "BL", liestal: "BL",
  "basel-stadt": "BS", "bâle-ville": "BS", basel: "BS", bâle: "BS", basilea: "BS",
  freiburg: "FR", fribourg: "FR", friburgo: "FR",
  genf: "GE", genève: "GE", geneve: "GE", geneva: "GE", ginevra: "GE",
  glarus: "GL", glaris: "GL", glarona: "GL",
  graubünden: "GR", graubuenden: "GR", grisons: "GR", grigioni: "GR", chur: "GR", davos: "GR",
  jura: "JU", giura: "JU", delémont: "JU", delemont: "JU",
  luzern: "LU", lucerne: "LU", lucerna: "LU",
  neuenburg: "NE", neuchâtel: "NE", neuchatel: "NE",
  nidwalden: "NW", nidwald: "NW", stans: "NW",
  obwalden: "OW", obwald: "OW", sarnen: "OW",
  "st. gallen": "SG", "st gallen": "SG", "saint-gall": "SG", "san gallo": "SG",
  schaffhausen: "SH", schaffhouse: "SH", sciaffusa: "SH",
  solothurn: "SO", soleure: "SO", soletta: "SO", olten: "SO",
  schwyz: "SZ", schwytz: "SZ", svitto: "SZ",
  thurgau: "TG", thurgovie: "TG", turgovia: "TG", frauenfeld: "TG", kreuzlingen: "TG",
  tessin: "TI", ticino: "TI", lugano: "TI", bellinzona: "TI", locarno: "TI", mendrisio: "TI",
  uri: "UR", altdorf: "UR",
  waadt: "VD", vaud: "VD", lausanne: "VD", montreux: "VD", nyon: "VD", yverdon: "VD",
  wallis: "VS", valais: "VS", vallese: "VS", sion: "VS", sitten: "VS", brig: "VS", zermatt: "VS",
  zug: "ZG", zoug: "ZG", zugo: "ZG",
  zürich: "ZH", zuerich: "ZH", zurich: "ZH", zurigo: "ZH", winterthur: "ZH", uster: "ZH",
};

const VALID_CANTON_CODES = new Set<string>(CANTONAL_PACK.cantons.map((c) => c.cantonCode));

const MONTH_MAP: Record<string, number> = {
  januar: 1, janvier: 1, gennaio: 1, january: 1, jan: 1,
  februar: 2, février: 2, fevrier: 2, febbraio: 2, february: 2, feb: 2,
  märz: 3, maerz: 3, mars: 3, marzo: 3, march: 3,
  april: 4, avril: 4, aprile: 4,
  mai: 5, maggio: 5, may: 5,
  juni: 6, juin: 6, giugno: 6, june: 6,
  juli: 7, juillet: 7, luglio: 7, july: 7,
  august: 8, août: 8, aout: 8, agosto: 8,
  september: 9, septembre: 9, settembre: 9,
  oktober: 10, octobre: 10, ottobre: 10, october: 10, oct: 10, okt: 10,
  november: 11, novembre: 11, nov: 11,
  dezember: 12, décembre: 12, decembre: 12, dicembre: 12, december: 12, dec: 12, dez: 12,
};

/**
 * Maps a Swiss Cover Page 'PLZ / Ort' string (e.g. '8004 Zürich', '1205 Genève', '6900 Lugano')
 * to its 2-letter CantonCode without leaking street or personal identifiers.
 */
export function inferCantonFromPostalCity(rawText: string | null | undefined): CantonCode | null {
  if (!rawText) return null;
  const lower = rawText.toLowerCase();
  for (const [alias, code] of Object.entries(CANTON_ALIASES)) {
    if (new RegExp(`\\b${alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i").test(lower)) {
      return code;
    }
  }
  const plzMatch = rawText.match(/\b([1-9]\d{3})\b/);
  if (plzMatch) {
    const plz = parseInt(plzMatch[1], 10);
    if (plz >= 1000 && plz <= 1199) return "VD";
    if (plz >= 1200 && plz <= 1299) return "GE";
    if (plz >= 1300 && plz <= 1499) return "VD";
    if (plz >= 1500 && plz <= 1699) return "FR";
    if (plz >= 1700 && plz <= 1799) return "FR";
    if (plz >= 1800 && plz <= 1899) return "VD";
    if (plz >= 1900 && plz <= 1999) return "VS";
    if (plz >= 2000 && plz <= 2199) return "NE";
    if (plz >= 2300 && plz <= 2399) return "NE";
    if (plz >= 2500 && plz <= 2599) return "BE";
    if (plz >= 2800 && plz <= 2999) return "JU";
    if (plz >= 3000 && plz <= 3899) return "BE";
    if (plz >= 3900 && plz <= 3999) return "VS";
    if (plz >= 4000 && plz <= 4099) return "BS";
    if (plz >= 4100 && plz <= 4499) return "BL";
    if (plz >= 4500 && plz <= 4799) return "SO";
    if (plz >= 4800 && plz <= 5799) return "AG";
    if (plz >= 6000 && plz <= 6299) return "LU";
    if (plz >= 6300 && plz <= 6349) return "ZG";
    if (plz >= 6370 && plz <= 6399) return "NW";
    if (plz >= 6400 && plz <= 6459) return "SZ";
    if (plz >= 6460 && plz <= 6499) return "UR";
    if (plz >= 6500 && plz <= 6999) return "TI";
    if (plz >= 7000 && plz <= 7999) return "GR";
    if (plz >= 8000 && plz <= 8199) return "ZH";
    if (plz >= 8200 && plz <= 8259) return "SH";
    if (plz >= 8260 && plz <= 8299) return "TG";
    if (plz >= 8300 && plz <= 8499) return "ZH";
    if (plz >= 8500 && plz <= 8599) return "TG";
    if (plz >= 8600 && plz <= 8799) return "ZH";
    if (plz >= 8800 && plz <= 8859) return "SZ";
    if (plz >= 8860 && plz <= 8879) return "GL";
    if (plz >= 9000 && plz <= 9049) return "SG";
    if (plz >= 9050 && plz <= 9069) return "AI";
    if (plz >= 9100 && plz <= 9199) return "AR";
    if (plz >= 9200 && plz <= 9699) return "SG";
  }
  return null;
}

/**
 * Deterministic parser for Booklet Cover 'Bemerkungen' & 'Allergien' fields.
 * Ensures live booklet uploads automatically set anticoagulation, transplant/immunosuppression, etc.
 */
export function parseRemarksToFactsPatch(
  remarksText?: string | null,
  allergiesText?: string | null
): Partial<PatientFacts> {
  const combined = `${remarksText ?? ""} ${allergiesText ?? ""}`.trim();
  if (!combined) return {};
  const sub = extractSlotsOffline(combined);
  const out: Partial<PatientFacts> = {};
  if (sub.patch.anticoagulation) out.anticoagulation = true;
  if (sub.patch.immunodeficiency) out.immunodeficiency = true;
  if (sub.patch.severeImmunodeficiency) out.severeImmunodeficiency = true;
  if (sub.patch.rsvVeryHighRisk18to64) out.rsvVeryHighRisk18to64 = true;
  if (sub.patch.autoimmuneDisease) out.autoimmuneDisease = true;
  if (sub.patch.chronicRiskFactor) out.chronicRiskFactor = true;
  if (sub.patch.ckdStage) out.ckdStage = sub.patch.ckdStage;
  if (sub.patch.aspleniaOrComplementDeficiency) out.aspleniaOrComplementDeficiency = true;
  if (sub.patch.pregnant) out.pregnant = true;
  if (sub.patch.pregnancyWeeks !== undefined) out.pregnancyWeeks = sub.patch.pregnancyWeeks;
  return out;
}

const REF_EVAL_ISO = "2026-12-05";

function makeCounterSyntheticDose(params: {
  id: string;
  tokens: string[];
  vaccineId: VaccineId;
  dateIso: string | null;
  isLive?: boolean;
  adjuvant?: string;
  subtypeAmbiguous?: boolean;
  frDtpPertussisUnknown?: boolean;
  rawLabel: string;
}): NormalizedDose {
  const needsVerify = Boolean(params.subtypeAmbiguous || params.frDtpPertussisUnknown);
  return {
    id: params.id,
    dateIso: params.dateIso,
    dateRaw: params.dateIso,
    datePrecision: params.dateIso ? "day" : "missing",
    tokens: params.tokens,
    vaccineId: params.vaccineId,
    isLive: Boolean(params.isLive),
    adjuvant: params.adjuvant,
    rawLabelReadOnly: params.rawLabel,
    entryProvenance: "patient_reported_lt_pat",
    legibility: "clear",
    isCrossedOut: false,
    isPassiveIg: false,
    subtypeAmbiguous: Boolean(params.subtypeAmbiguous),
    frDtpPertussisUnknown: Boolean(params.frDtpPertussisUnknown),
    needsPharmacistVerification: needsVerify,
    pharmacistConfirmed: !needsVerify,
    guardWarnings: [],
  };
}

/**
 * Extracts a vaccination or infection ISO date mentioned in a counter question,
 * ignoring policy reference dates ('05.12.2026', '01.01.2027') and DOB strings.
 */
function extractHistoryIsoDate(rawQuery: string, excludeDobSpan?: string): string | null {
  const cleaned = excludeDobSpan ? rawQuery.replace(excludeDobSpan, " ") : rawQuery;
  const lower = cleaned.toLowerCase();

  // 1. Explicit DD.MM.YYYY or DD/MM/YYYY
  const dmyRegex = /\b(\d{1,2})[./](\d{1,2})[./](19[4-9]\d|20[0-2]\d)\b/g;
  let dm: RegExpExecArray | null;
  while ((dm = dmyRegex.exec(cleaned)) !== null) {
    const day = parseInt(dm[1], 10);
    const mon = parseInt(dm[2], 10);
    const yr = parseInt(dm[3], 10);
    const iso = `${yr}-${String(mon).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    if (iso === "2026-12-05" || iso === "2027-01-01") continue;
    if (mon >= 1 && mon <= 12 && day >= 1 && day <= 31 && iso <= REF_EVAL_ISO) {
      return iso;
    }
  }

  // 2. Explicit ISO YYYY-MM-DD
  const isoRegex = /\b(19[4-9]\d|20[0-2]\d)-(\d{2})-(\d{2})\b/g;
  while ((dm = isoRegex.exec(cleaned)) !== null) {
    const iso = dm[0];
    if (iso === "2026-12-05" || iso === "2027-01-01") continue;
    if (iso <= REF_EVAL_ISO) return iso;
  }

  // 3. Month Name + Year (e.g. 'Oktober 2026', 'September 2025', 'mars 2024', 'June 2021')
  for (const [mWord, mNum] of Object.entries(MONTH_MAP)) {
    const mMatch = new RegExp(`\\b${mWord}\\.?\\s+(19[5-9]\\d|20[0-2]\\d)\\b`, "i").exec(lower);
    if (mMatch) {
      const yr = parseInt(mMatch[1], 10);
      const day = yr === 2026 && mNum === 12 ? "01" : "15";
      const iso = `${yr}-${String(mNum).padStart(2, "0")}-${day}`;
      if (iso <= REF_EVAL_ISO) return iso;
    }
  }

  // 4. Relative 'vor N Jahren / Monaten / Wochen' | 'N years / months / weeks ago' | 'il y a N ans / mois / semaines' | 'N anni / mesi / settimane fa'
  const relYears =
    lower.match(/(?:vor|il\s+y\s+a)\s+(\d{1,2})\s*(?:jahren?|ans?)\b/i) ??
    lower.match(/\b(\d{1,2})\s*(?:years?\s+ago|anni\s+fa)\b/i);
  if (relYears) {
    const yrs = parseInt(relYears[1], 10);
    if (yrs >= 1 && yrs <= 80) {
      return `${2026 - yrs}-12-05`;
    }
  }

  const relMonths =
    lower.match(/(?:vor|il\s+y\s+a)\s+(\d{1,2})\s*(?:monaten?|mois)\b/i) ??
    lower.match(/\b(\d{1,2})\s*(?:months?\s+ago|mesi\s+fa)\b/i);
  if (relMonths) {
    const mos = parseInt(relMonths[1], 10);
    if (mos >= 1 && mos <= 120) {
      return addMonthsIso(REF_EVAL_ISO, -mos);
    }
  }

  const relWeeks =
    lower.match(/(?:vor|il\s+y\s+a)\s+(\d{1,2})\s*(?:wochen?|semaines?)\b/i) ??
    lower.match(/\b(\d{1,2})\s*(?:weeks?\s+ago|settimane\s+fa)\b/i);
  if (relWeeks) {
    const wks = parseInt(relWeeks[1], 10);
    if (wks >= 1 && wks <= 52) {
      return addDaysIso(REF_EVAL_ISO, -wks * 7);
    }
  }

  // 5. Historical 4-digit year (1950..2025) tied to history prepositions or vaccine names
  const histYear =
    lower.match(
      /(?:in|im\s+jahr|en|nel|aus|seit|since|von|am|anno)\s+(19[5-9]\d|20[01]\d|202[0-5])\b/i
    ) ??
    lower.match(
      /(?:tetanus|tétanos|tetano|dtpa|boostrix|revaxis|zostavax|shingrix|pneumovax|prevenar|vaxneuvance|apexxnar|capvaxive|fsme|rappel|booster|richiamo|impfung|dosis|dose)\s*(?:in|en|nel|im|aus|von|\()?\s*(19[5-9]\d|20[01]\d|202[0-5])\b/i
    ) ??
    lower.match(/\((19[5-9]\d|20[01]\d|202[0-5])\)/);
  if (histYear) {
    return `${histYear[1]}-06-01`;
  }

  return null;
}

/**
 * Deterministic <2ms Offline DE/FR/IT/EN Counter-Question Parser.
 * Works with ZERO API keys (and acts as immediate fallback if Gemini is unreachable).
 */
export function extractSlotsOffline(query: string): SlotExtractionResponse {
  const q = query.trim();
  const lower = q.toLowerCase();
  const patch: Partial<PatientFacts> = {};
  const labels: string[] = [];

  // 1. Detect language heuristically
  let detectedLocale: Locale | undefined;
  if (/(souhaite|grossesse|pharmacie|ans\b|ordonnance|carnet|coqueluche|pneumocoques|2e dose)/i.test(lower)) {
    detectedLocale = "fr";
  } else if (/(paziente|anni|gravidanza|farmacia|escursioni|ticino|grigioni|vaccinazione|seconda dose)/i.test(lower)) {
    detectedLocale = "it";
  } else if (/(jährig|jahre|apotheke|impfung|krankenkasse|schwangere|ssw|gürtelrose|zecken|folgedosis)/i.test(lower)) {
    detectedLocale = "de";
  } else if (/(patient|pharmacy|shingles|pregnant|hiking|years old|\d+yo\b|second dose)/i.test(lower)) {
    detectedLocale = "en";
  }

  // 2. Explicit Date of Birth OR Age extraction
  let matchedDobSpan: string | undefined;
  const dobDmy = q.match(
    /(?:geb\.?|geboren(?:\s+am)?|born(?:\s+on)?|né(?:e)?\s+le|nato(?:\/a)?\s+il|\bdob\b\s*[:=]?)\s*(\d{1,2})[./](\d{1,2})[./](19\d{2}|20[0-2]\d)\b/i
  );
  const dobIsoMatch = q.match(
    /(?:geb\.?|geboren(?:\s+am)?|born(?:\s+on)?|né(?:e)?\s+le|nato(?:\/a)?\s+il|\bdob\b\s*[:=]?)\s*(19\d{2}|20[0-2]\d)-(\d{2})-(\d{2})\b/i
  );
  const birthYearMatch = q.match(
    /(?:jahrgang|born\s+in|né(?:e)?\s+en|nato(?:\/a)?\s+nel)\s*(19\d{2}|20[0-2]\d)\b/i
  );

  if (dobDmy) {
    matchedDobSpan = dobDmy[0];
    const iso = `${dobDmy[3]}-${dobDmy[2].padStart(2, "0")}-${dobDmy[1].padStart(2, "0")}`;
    patch.dobIso = iso;
    patch.age = ageAtDate(iso, REF_EVAL_ISO);
    labels.push(`DOB: ${iso} (Age ${patch.age})`);
  } else if (dobIsoMatch) {
    matchedDobSpan = dobIsoMatch[0];
    const iso = `${dobIsoMatch[1]}-${dobIsoMatch[2]}-${dobIsoMatch[3]}`;
    patch.dobIso = iso;
    patch.age = ageAtDate(iso, REF_EVAL_ISO);
    labels.push(`DOB: ${iso} (Age ${patch.age})`);
  } else {
    const ageMatch =
      q.match(
        /\b(\d{1,3})\s*(?:-?\s*jährig\w*|jahre\w*|j\.|ans\b|anni\b|yo\b|y\/o\b|[-\s]*years?[-\s]*old|\s*[fm]\b)/i
      ) ?? q.match(/(?:alter|age|âge|età)\s*[:=]?\s*(\d{1,3})\b/i);
    if (ageMatch) {
      const parsedAge = parseInt(ageMatch[1], 10);
      if (parsedAge >= 0 && parsedAge <= 115) {
        patch.age = parsedAge;
        patch.dobIso = null;
        labels.push(`Age: ${parsedAge}`);
      }
    } else if (birthYearMatch) {
      const by = parseInt(birthYearMatch[1], 10);
      if (by >= 1915 && by <= 2026) {
        patch.age = 2026 - by;
        patch.dobIso = null;
        labels.push(`Age: ~${patch.age} (${by})`);
      }
    }
  }

  // 3. Cantons (distinguish pharmacy canton vs exposure/travel canton with strict word boundaries!)
  const foundCantonsInOrder: { code: CantonCode; pos: number }[] = [];
  for (const [name, code] of Object.entries(CANTON_ALIASES)) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const aliasMatch = new RegExp(`(?:^|[^\\p{L}])(${escaped})(?=$|[^\\p{L}])`, "iu").exec(lower);
    if (aliasMatch) {
      foundCantonsInOrder.push({ code, pos: aliasMatch.index });
    }
  }
  const codeRegex = /\b(AG|AI|AR|BE|BL|BS|FR|GE|GL|GR|JU|LU|NE|NW|OW|SG|SH|SO|SZ|TG|TI|UR|VD|VS|ZG|ZH)\b/g;
  let m: RegExpExecArray | null;
  while ((m = codeRegex.exec(q)) !== null) {
    const code = m[1] as CantonCode;
    if (code === "NE" && m[0] !== "NE") continue;
    if (VALID_CANTON_CODES.has(code)) {
      foundCantonsInOrder.push({ code, pos: m.index });
    }
  }
  foundCantonsInOrder.sort((a, b) => a.pos - b.pos);
  const uniqueCantons = Array.from(new Set(foundCantonsInOrder.map((c) => c.code)));

  if (uniqueCantons.length >= 1) {
    patch.pharmacyCanton = uniqueCantons[0];
    patch.exposureCantons = uniqueCantons;
    labels.push(`Pharmacy Canton: ${uniqueCantons[0]}`);
    if (uniqueCantons.length > 1) {
      labels.push(`FSME Exposure: ${uniqueCantons.join(" + ")}`);
    }
  }

  // 4. Policy Effective Date (2026 vs 2027)
  if (/(2027|01\.01\.2027|okp-reform|réforme aos|riforma aoms|franchise-free|ohne franchise)/i.test(lower)) {
    patch.policyEffectiveDate = "2027-01-01";
    labels.push("Policy: 01.01.2027 (OKP Reform)");
  } else if (/(05\.12\.2026|2026)/i.test(lower)) {
    patch.policyEffectiveDate = "2026-12-05";
    labels.push("Policy: 05.12.2026");
  }

  // 5. Healthy shortcut
  if (/(gesund\w*|en bonne santé|healthy|sano|ohne vorerkrankung|no chronic)/i.test(lower)) {
    patch.pregnant = false;
    patch.immunodeficiency = false;
    patch.autoimmuneDisease = false;
    patch.chronicRiskFactor = false;
    labels.push("Healthy baseline");
  }

  // 6. Pregnancy, fractional SSW (e.g. '36+3 SSW' -> 36.43!), EDD month, prior maternal RSV
  if (/(schwanger\w*|pregnant|enceinte|grossesse|gravidanza|ssw\b|\d+\s*sa\b)/i.test(lower)) {
    patch.pregnant = true;
    labels.push("Pregnant: Yes");
    const fracSsw = lower.match(
      /(\d{1,2})\s*(?:\+\s*(\d)|[\s]+(\d)\s*\/\s*7)\s*(?:ssw|sa\b|weeks?\b|woche|semaine|settiman)?/i
    );
    const plainSsw = lower.match(/(\d{1,2})\s*(?:\.\s*)?(?:ssw|sa\b|weeks?\b|woche|semaine|settiman)/i);
    if (fracSsw) {
      const w = parseInt(fracSsw[1], 10);
      const d = parseInt(fracSsw[2] ?? fracSsw[3] ?? "0", 10);
      patch.pregnancyWeeks = Math.round((w + d / 7) * 100) / 100;
      labels.push(`Gestation: ${w}+${d} SSW`);
    } else if (plainSsw) {
      patch.pregnancyWeeks = parseInt(plainSsw[1], 10);
      labels.push(`Gestation: ${patch.pregnancyWeeks} SSW`);
    }
    for (const [mWord, mNum] of Object.entries(MONTH_MAP)) {
      if (new RegExp(`\\b${mWord}\\b`, "i").test(lower)) {
        patch.eddMonth = mNum;
        labels.push(`EDD Month: ${mNum}`);
        break;
      }
    }
    if (/(zweite schwangerschaft|prior pregnancy|früheren schwangerschaft|already had rsv|déjà eu.*vrs|second pregnancy)/i.test(lower)) {
      patch.priorMaternalRsv = true;
      labels.push("Prior Maternal RSV: Yes");
    } else if (/(erste schwangerschaft|first pregnancy|première grossesse|prima gravidanza)/i.test(lower)) {
      patch.priorMaternalRsv = false;
    }
  }

  // 6b. Postpartum check (strictly <= 4 weeks for pertussis/influenza postpartum catch-up)
  if (/(postpartum|post-partum|wochenbett|nach der geburt|dopo il parto)/i.test(lower)) {
    const ppWeeks = lower.match(/(\d{1,2})\s*(?:wochen?|weeks?|semaines?|settimane?)\s*(?:postpartum|post-partum|nach der geburt|dopo il parto)/i) ??
      lower.match(/(?:postpartum|post-partum|wochenbett)\s*(?:seit\s*)?(\d{1,2})\s*(?:wochen?|weeks?|semaines?|settimane?)/i);
    if (ppWeeks) {
      const w = parseInt(ppWeeks[1], 10);
      patch.postpartumWithin4Weeks = w <= 4;
      labels.push(`Postpartum: ${w}w (${w <= 4 ? "≤4w" : ">4w"})`);
    } else {
      patch.postpartumWithin4Weeks = true;
      labels.push("Postpartum (≤4w)");
    }
  }

  // 7. Immunodeficiency / Immunosuppressants / Oncology / Autoimmune / Chronic / CKD / Dialysis
  if (
    /(immunsuppr\w*|immunschwäche|immunodefic\w*|immunodéfic\w*|chemotherap\w*|transplant\w*|leukämi\w*|leukemi\w*|lymphom\w*|myelom\w*|hiv\b|hsct\b|methotrexat\w*|\bmtx\b|rituximab|ocrelizumab|biologik\w*|anti-tnf|adalimumab|infliximab|prednison\w*|azathioprin\w*|ciclosporin\w*|tacrolimus|mycophenolat\w*|jak-inhibitor)/i.test(
      lower
    )
  ) {
    patch.immunodeficiency = true;
    patch.chronicRiskFactor = true;
    labels.push("Immunodeficiency / Immunosuppression");
    if (/(schwer\w*|severe|hsct|transplant\w*|leukämi\w*|leukemi\w*|lymphom\w*|rituximab)/i.test(lower)) {
      patch.severeImmunodeficiency = true;
      patch.rsvVeryHighRisk18to64 = true;
    }
  }
  if (/(autoimmun\w*|rheumat\w*|lupus|crohn|colitis|multiple sclerosis|psoriasis-arthritis|\bms\b)/i.test(lower)) {
    patch.autoimmuneDisease = true;
    patch.chronicRiskFactor = true;
    labels.push("Autoimmune: Yes");
  }
  if (/(dialys\w*|hämodialys\w*|hemodialys\w*|dialisi)/i.test(lower)) {
    patch.chronicRiskFactor = true;
    patch.ckdStage = "dialysis";
    labels.push("Dialysis (KLV HZ ≥50 + High-Dose Flu)");
  } else if (/(ckd|niereninsuffizienz|insuffisance rénale|insufficienza renale|kidney)/i.test(lower)) {
    patch.chronicRiskFactor = true;
    if (/(stage\s*3|stadium\s*3|stade\s*3|stadio\s*3|g3|ckd\s*3)/i.test(lower)) {
      patch.ckdStage = "stage_3";
      labels.push("CKD Stage 3 (IP26 vs KLV)");
    } else if (/(stage\s*[45]|stadium\s*[45]|stade\s*[45]|stadio\s*[45]|g[45])/i.test(lower)) {
      patch.ckdStage = "stage_4_5";
      labels.push("CKD Stage 4–5");
    }
  }
  if (/(copd|asthma|diabet\w*|herzinsuffizienz|heart failure|chronisch|chronic|cardiac|pulmonary|cardiopat\w*)/i.test(lower)) {
    patch.chronicRiskFactor = true;
    labels.push("Chronic Risk Factor: Yes");
  }
  if (/(aspleni\w*|milzlos|splenektom\w*|complement)/i.test(lower)) {
    patch.aspleniaOrComplementDeficiency = true;
    patch.chronicRiskFactor = true;
    labels.push("Asplenia / Complement Def.");
  }
  if (/(pflegeheim|altersheim|ems\b|nursing home|casa per anziani)/i.test(lower)) {
    patch.careHomeResident = true;
    labels.push("Care Home Resident");
  }

  // 8. Special clinical traps
  if (/(akute gürtelrose|active shingles|zona actif|fuoco di sant'antonio acuto)/i.test(lower)) {
    patch.activeShinglesRash = true;
    labels.push("Active Shingles Episode");
  }
  if (/(cocoon\w*|neugeboren\w*|säugling|nouveau-né|newborn|baby|enkelkind|neonato)/i.test(lower)) {
    patch.cocooningInfantContact = true;
    labels.push("Cocooning (Infant Contact)");
  }
  if (
    /(wunde|verletzung|plaie|wound|cut|injury|unfall|accident|ferita|rust\w*|rost\w*|nagel|\bnail\b|clou|chiodo|puncture|stichverletzung)/i.test(
      lower
    )
  ) {
    patch.woundInjury = true;
    labels.push("Wound Injury (UVG)");
    if (/(schmutzig|dirty|rust\w*|rost\w*|erde|soil|salie|sporca|\bnail\b|nagel|clou|chiodo)/i.test(lower)) {
      patch.dirtyWound = true;
      labels.push("Dirty Wound");
    }
  }
  if (/(blutverdünn\w*|antikoagul\w*|anticoagul\w*|blood thinner|eliquis|xarelto|marcoumar|apixaban|rivaroxaban|sintrom)/i.test(lower)) {
    patch.anticoagulation = true;
    labels.push("Anticoagulation (IM 25G/2m)");
  }
  if (/(polio|ipv\b|dtpa-ipv|boostrix polio|revaxis)/i.test(lower)) {
    patch.wantsPolioCombination = true;
    labels.push("Polio (IPV) Combo Requested");
  }
  if (/(hochdosis|high-dose|high dose|haute dose|alta dose|efluelda)/i.test(lower)) {
    patch.wantsHighDoseFlu = true;
    labels.push("High-Dose Influenza");
  }
  if (/(menb|meningokokken b|meningitis.*fall|pep\b|post-exposure|postexposition)/i.test(lower)) {
    patch.menBSingleCasePep = true;
    labels.push("MenB Single-Case PEP");
  }
  if (/(kein impfausweis|verloren|no record|lost booklet|sans carnet|senza libretto|perdu)/i.test(lower)) {
    patch.hasVaccinationRecord = false;
    labels.push("No Vaccination Record");
  }
  if (/(fieber|fever|fièvre|febbre|akut krank)/i.test(lower)) {
    patch.acuteFeverOrContraindication = true;
    labels.push("Acute Fever / Contraindication");
  }

  // 9. Detect explicit vaccine focus
  const focus: VaccineId[] = [];
  if (/(grippe|influenza|flu\b)/i.test(lower)) focus.push("influenza");
  if (/(covid|corona|sars-cov)/i.test(lower)) focus.push("covid19");
  if (/(fsme|meve|tbe\b|zecken|tiques|zecche|tick)/i.test(lower)) focus.push("fsme");
  if (/(zoster|gürtelrose|zona|shingles|fuoco di sant)/i.test(lower)) focus.push("herpes_zoster");
  if (/(dtpa|tetanus|tétanos|tetano|dipht|pertussis|coqueluche|keuchhusten|pertosse|polio|wunde|wound|ferita|\bnail\b|nagel|clou|chiodo)/i.test(lower)) focus.push("dtpa");
  if (/(pneumo\w*|pcv\b|vpc\b)/i.test(lower)) focus.push("pneumococcal");
  if (/(meningo\w*|méningo\w*|menacwy|menb)/i.test(lower)) focus.push("meningococcal");
  if (/(rsv\b|vrs\b|synzytial|syncytial|sinciziale)/i.test(lower)) focus.push("rsv");
  if (focus.length > 0) {
    patch.vaccineFocus = focus;
  }

  // 10. Follow-up dose override ('Folgedosis', '2. Dosis', 'Dose 2', '2e dose', 'seconda dose')
  if (/(folgedosis|2\.\s*dosis|zweite dosis|dose\s*[23]|second dose|2e\s*dose|deuxième dose|seconda dose)/i.test(lower)) {
    const targets: readonly VaccineId[] = focus.length > 0 ? focus : MANDATORY_VACCINE_IDS;
    const ov: Partial<Record<VaccineId, boolean>> = {};
    for (const vid of targets) ov[vid] = true;
    patch.isFollowUpDoseOverride = ov;
    labels.push("Follow-Up Dose (Dose 2+)");
  }

  // 11. BMI, Trisomy 21, Foreign-Travel-Only FSME, Occupational / Travel-Only Exclusion
  const bmiMatch = lower.match(/\bbmi\s*[:=]?\s*(\d{2}(?:\.\d)?)\b/i);
  if (bmiMatch) {
    patch.bmi = parseFloat(bmiMatch[1]);
    if (patch.bmi >= 35) patch.chronicRiskFactor = true;
    labels.push(`BMI: ${patch.bmi}`);
  }
  if (/(trisom(?:ie|y)\s*21|down[-\s]*syndrom)/i.test(lower)) {
    patch.trisomy21 = true;
    patch.chronicRiskFactor = true;
    labels.push("Trisomy 21");
  }
  if (/(auslandreise|foreign\s+travel|voyage\s+à\s+l'étranger|viaggio\s+all'estero|nur\s+für\s+reise)/i.test(lower)) {
    if (focus.includes("fsme")) {
      patch.foreignTravelOnlyFsme = true;
      labels.push("Foreign-Travel FSME");
    } else {
      patch.occupationalOrTravelOnly = true;
      labels.push("Travel / Occupational Self-Pay");
    }
  } else if (/(arbeitgeber|beruflich\w*|occupational|médecine\s+du\s+travail|medicina\s+del\s+lavoro)/i.test(lower)) {
    patch.occupationalOrTravelOnly = true;
    labels.push("Occupational Vaccination");
  }

  // 12. Historical Dates & Prior Named Vaccines in Free-Text Counter Questions
  const historyDateIso = extractHistoryIsoDate(q, matchedDobSpan);
  const syntheticDoses: NormalizedDose[] = [];

  // 12a. Recent COVID-19 infection (<6m deferral check)
  if (
    /(?:covid|corona|sars-cov)[-\s]*(?:19)?[-\s]*(?:infektion|infection|infezione)|(?:had|hatte|eu)\s+(?:covid|corona)/i.test(
      lower
    )
  ) {
    patch.lastCovidInfectionDateIso = historyDateIso ?? "2026-09-15";
    labels.push(`COVID-19 Infection: ${patch.lastCovidInfectionDateIso}`);
  }

  // 12b. French ambiguous DTP ('Revaxis' / 'rappel DTP' without pertussis) vs standard last dTpa/tetanus date
  if (/(revaxis|rappel\s+dtp\b)/i.test(lower)) {
    const dtIso = historyDateIso ?? "2018-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-fr-dtp-1",
        tokens: ["D", "T", "IPV"],
        vaccineId: "dtpa",
        dateIso: "1995-01-01",
        rawLabel: "Counter childhood priming",
      }),
      makeCounterSyntheticDose({
        id: "counter-fr-dtp-2",
        tokens: ["D", "T", "IPV"],
        vaccineId: "dtpa",
        dateIso: "1995-06-01",
        rawLabel: "Counter childhood priming",
      }),
      makeCounterSyntheticDose({
        id: "counter-fr-dtp-last",
        tokens: ["D", "T", "IPV"],
        vaccineId: "dtpa",
        dateIso: dtIso,
        frDtpPertussisUnknown: true,
        rawLabel: "Counter-reported DTP without pertussis",
      })
    );
    labels.push(`Prior DTP (no pertussis): ${dtIso}`);
  } else if (
    historyDateIso &&
    /(tetanus|tétanos|tetano|dtpa|\bdt\b|dipht|pertussis|keuchhusten|coqueluche|boostrix|ditebooster)/i.test(
      lower
    )
  ) {
    patch.lastDtpaDateIso = historyDateIso;
    if (patch.hasVaccinationRecord === undefined) patch.hasVaccinationRecord = true;
    labels.push(`Last dTpa: ${historyDateIso}`);
  }

  // 12c. Prior Live Herpes Zoster (ZVL) vs Prior Recombinant Subunit Dose 1 (RZV)
  if (/(zostavax|lebendimpfstoff.*(?:zoster|gürtelrose)|live\s+(?:zoster|shingles))/i.test(lower)) {
    const zvlIso = historyDateIso ?? "2019-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-hz-zvl",
        tokens: ["HZ_ZVL"],
        vaccineId: "herpes_zoster",
        dateIso: zvlIso,
        isLive: true,
        rawLabel: "Counter-reported prior live zoster vaccine",
      })
    );
    labels.push(`Prior Live Zoster: ${zvlIso}`);
    if (!focus.includes("herpes_zoster")) focus.push("herpes_zoster");
  } else if (
    historyDateIso &&
    /(?:(?:1\.|erste|first|1re|prima)\s*(?:dosis|dose)?.*?(?:shingrix|zoster|gürtelrose|shingles|zona)|(?:shingrix|zoster|gürtelrose|shingles|zona).*?(?:1\.|erste|first|dose\s*1|dosis\s*1))/i.test(
      lower
    )
  ) {
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-hz-rzv-1",
        tokens: ["HZ_RZV"],
        vaccineId: "herpes_zoster",
        dateIso: historyDateIso,
        adjuvant: "AS01E",
        rawLabel: "Counter-reported recombinant zoster Dose 1",
      })
    );
    labels.push(`HZ Dose 1: ${historyDateIso}`);
    if (!focus.includes("herpes_zoster")) focus.push("herpes_zoster");
  }

  // 12d. Prior Pneumococcal Vaccines (PPV23 vs PCV13 vs PCV15 vs PCV20 vs PCV21 vs ambiguous 'Prevenar')
  if (/(pneumovax|ppv\s*23)/i.test(lower)) {
    const pIso = historyDateIso ?? "2021-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-pneumo-ppv23",
        tokens: ["PPV23"],
        vaccineId: "pneumococcal",
        dateIso: pIso,
        rawLabel: "Counter-reported prior PPV23",
      })
    );
    labels.push(`Prior PPV23: ${pIso}`);
    if (!focus.includes("pneumococcal")) focus.push("pneumococcal");
  } else if (/(prevenar\s*20|apexxnar|pcv\s*20|vpc\s*20)/i.test(lower)) {
    const pIso = historyDateIso ?? "2024-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-pneumo-pcv20",
        tokens: ["PCV20"],
        vaccineId: "pneumococcal",
        dateIso: pIso,
        rawLabel: "Counter-reported prior PCV20",
      })
    );
    labels.push(`Prior PCV20: ${pIso}`);
    if (!focus.includes("pneumococcal")) focus.push("pneumococcal");
  } else if (/(capvaxive|pcv\s*21|vpc\s*21)/i.test(lower)) {
    const pIso = historyDateIso ?? "2025-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-pneumo-pcv21",
        tokens: ["PCV21"],
        vaccineId: "pneumococcal",
        dateIso: pIso,
        rawLabel: "Counter-reported prior PCV21",
      })
    );
    labels.push(`Prior PCV21: ${pIso}`);
    if (!focus.includes("pneumococcal")) focus.push("pneumococcal");
  } else if (/(vaxneuvance|pcv\s*15|vpc\s*15)/i.test(lower)) {
    const pIso = historyDateIso ?? "2024-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-pneumo-pcv15",
        tokens: ["PCV15"],
        vaccineId: "pneumococcal",
        dateIso: pIso,
        rawLabel: "Counter-reported prior PCV15",
      })
    );
    labels.push(`Prior PCV15: ${pIso}`);
    if (!focus.includes("pneumococcal")) focus.push("pneumococcal");
  } else if (/(prevenar\s*13|pcv\s*13|vpc\s*13)/i.test(lower)) {
    const pIso = historyDateIso ?? "2022-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-pneumo-pcv13",
        tokens: ["PCV13"],
        vaccineId: "pneumococcal",
        dateIso: pIso,
        rawLabel: "Counter-reported prior PCV13",
      })
    );
    labels.push(`Prior PCV13: ${pIso}`);
    if (!focus.includes("pneumococcal")) focus.push("pneumococcal");
  } else if (/\bprevenar\b/i.test(lower)) {
    const pIso = historyDateIso ?? "2022-06-01";
    syntheticDoses.push(
      makeCounterSyntheticDose({
        id: "counter-pneumo-ambig",
        tokens: ["PCV_UNSPECIFIED"],
        vaccineId: "pneumococcal",
        dateIso: pIso,
        subtypeAmbiguous: true,
        rawLabel: "Counter-reported unspecified PCV",
      })
    );
    labels.push("Prior PCV (confirm valency)");
    if (!focus.includes("pneumococcal")) focus.push("pneumococcal");
  }

  if (syntheticDoses.length > 0) {
    patch.doses = syntheticDoses;
    if (patch.hasVaccinationRecord === undefined) patch.hasVaccinationRecord = true;
  }
  if (focus.length > 0) {
    patch.vaccineFocus = Array.from(new Set(focus));
  }

  return {
    mode: "offline_regex",
    patch,
    extractedLabels: labels,
    detectedLocale,
  };
}
