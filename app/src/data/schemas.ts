import { z } from "zod";
import cantonalRaw from "./packs/pack-cantonal-26.json";
import sourcesRaw from "./packs/pack-sources.json";
import pdfHighlightsRaw from "./packs/pack-pdf-highlights.json";
import brandRaw from "./packs/pack-ch-vacd-brands.json";
import bookletsRaw from "./packs/pack-booklets-b1-b5.json";

export const CantonCodeSchema = z.enum([
  "AG", "AI", "AR", "BE", "BL", "BS", "FR", "GE", "GL", "GR",
  "JU", "LU", "NE", "NW", "OW", "SG", "SH", "SO", "SZ", "TG",
  "TI", "UR", "VD", "VS", "ZG", "ZH",
]);
export type CantonCode = z.infer<typeof CantonCodeSchema>;

export const VaccineIdSchema = z.enum([
  "influenza",
  "covid19",
  "fsme",
  "herpes_zoster",
  "dtpa",
  "pneumococcal",
  "meningococcal",
  "rsv",
]);
export type VaccineId = z.infer<typeof VaccineIdSchema>;

export const MANDATORY_VACCINE_IDS: readonly VaccineId[] = [
  "influenza",
  "covid19",
  "fsme",
  "herpes_zoster",
  "dtpa",
  "pneumococcal",
  "meningococcal",
  "rsv",
] as const;

export const LocaleSchema = z.enum(["de", "fr", "it", "en"]);
export type Locale = z.infer<typeof LocaleSchema>;

export const CantonPolicySchema = z.object({
  cantonCode: CantonCodeSchema,
  cantonName: z.string(),
  defaultMinAge: z.number().int(),
  ageBoundaryWording: z.enum(["completed_16th_year", "from_16", "at_least_16", "over_16"]),
  pregnancyPolicy: z.enum([
    "explicitly_banned",
    "excluded_unless_prescribed",
    "not_checked_assume_non_pregnant",
    "implicit_healthy_or_no_risk",
    "not_specified_in_cantonal_summary",
  ]),
  immunodeficiencyExcluded: z.boolean(),
  autoimmuneExcluded: z.boolean(),
  contraindicationExcluded: z.boolean(),
  liveVaccinesExcluded: z.boolean(),
  offLabelExcluded: z.boolean(),
  requiresHealthyPatient: z.boolean(),
  requiresNoParticularRisk: z.boolean(),
  requiresDepartmentalPermit: z.boolean(),
  planReferenceMode: z.enum([
    "explicit_closed_list",
    "dynamic_swiss_plan",
    "frozen_swiss_plan_snapshot",
    "follow_up_catch_all",
    "unknown_pharmasuisse_only",
  ]),
  pre2027ReimbursementNote: z.string().nullable(),
  nonGsk8FollowUpNote: z.string().nullable(),
  provenanceTier: z.enum([
    "cantonal_confirmed",
    "cantonal_plus_pharmasuisse",
    "cantonal_prevails_disagreement",
    "older_cantonal_plus_pharmasuisse",
    "pharmasuisse_only",
  ]),
  rawStatus: z.string(),
  rawGeneralConditions: z.string(),
  sourceName: z.string(),
  sourceUrl: z.string(),
  sourceDate: z.string(),
  isOlderThan2025: z.boolean(),
  cantonalTextUnverified: z.boolean(),
  hasSecondaryListSource: z.boolean(),
  isUndatedSource: z.boolean(),
  secondCheckNote: z.string(),
  isFsmeRiskCanton: z.boolean(),
});
export type CantonPolicy = z.infer<typeof CantonPolicySchema>;

export const CantonVaccineRuleSchema = z.object({
  key: z.string(),
  cantonCode: CantonCodeSchema,
  vaccineId: VaccineIdSchema,
  cantonalAuthorization: z.enum(["allowed", "follow_up_doses_only", "not_in_cantonal_list"]),
  prescriptionRequirement: z.enum(["none_if_general_conditions_met", "first_dose_doctor_only", "doctor_only"]),
  minAgeOverride: z.number().int().nullable(),
  ageRuleMode: z.enum(["fixed_min_age", "per_product_smpc", "not_applicable"]),
  allowsPolioCombination: z.boolean().nullable(),
  requiresImmunocompetent: z.boolean(),
  nonLiveOnlyVaccineConstraint: z.boolean(),
  singleDoseFollowUpInapplicable: z.boolean(),
  pharmaSuisseStatus: z.enum(["allowed", "follow_up_doses_only", "not_in_cantonal_list"]),
  disagreesWithPharmaSuisse: z.boolean(),
  disagreementType: z.enum(["status_mismatch", "age_limit_mismatch"]).nullable(),
  generalTextConservativeExclusion: z.boolean(),
  rowProvenanceTier: z.enum([
    "cantonal_confirmed",
    "cantonal_plus_pharmasuisse",
    "cantonal_prevails_disagreement",
    "older_cantonal_plus_pharmasuisse",
    "pharmasuisse_only",
    "pharmasuisse_conservative_on_general_text",
  ]),
  rawStatus: z.string(),
  sourceName: z.string(),
  sourceUrl: z.string(),
  sourceDate: z.string(),
  rawNote: z.string(),
});
export type CantonVaccineRule = z.infer<typeof CantonVaccineRuleSchema>;

export const CantonalPackSchema = z.object({
  packVersion: z.string(),
  sourceFile: z.string(),
  sourceSha256: z.string(),
  stats: z.object({
    totalCantons: z.literal(26),
    totalRules: z.literal(208),
    allowed: z.literal(171),
    followUpOnly: z.literal(5),
    notInCantonalList: z.literal(32),
    pharmaSuisseOnlyRows: z.literal(58),
    disagreementRows: z.literal(3),
  }),
  cantons: z.array(CantonPolicySchema).length(26),
  rules: z.array(CantonVaccineRuleSchema).length(208),
  national2027: z.array(z.object({ topic: z.string(), rule: z.string(), source: z.string() })),
});

export const PdfCitationSchema = z.object({
  id: z.string(),
  docId: z.string(),
  fileName: z.string(),
  docTitle: z.string(),
  versionDate: z.string(),
  sha256: z.string(),
  page: z.number().int(),
  pageImage: z.string(),
  highlightBoxes: z.array(z.tuple([z.number(), z.number(), z.number(), z.number()])),
  label: z.string(),
  quoteDe: z.string(),
});
export type PdfCitation = z.infer<typeof PdfCitationSchema>;

export const PdfHighlightsPackSchema = z.object({
  packVersion: z.string(),
  renderedPageCount: z.number().int(),
  citationCount: z.number().int(),
  citations: z.record(z.string(), PdfCitationSchema),
});

export const BookletRowFixtureSchema = z.object({
  id: z.string(),
  spreadIndex: z.number().int(),
  side: z.enum(["left", "right"]),
  rowIndex: z.number().int(),
  sectionHeaderRaw: z.string(),
  administrationDateRaw: z.string().nullable(),
  dateIso: z.string().nullable(),
  datePrecision: z.enum(["day", "month", "year", "partial_illegible", "missing"]),
  vaccineTextRaw: z.string(),
  expiryDateRaw: z.string().nullable(),
  lotNumberRaw: z.string().nullable(),
  dateColumnNote: z.string().nullable(),
  isSticker: z.boolean(),
  isCrossedOut: z.boolean(),
  entryProvenance: z.enum([
    "verified_stamped",
    "signed_no_stamp",
    "unsigned_unstamped",
    "transcribed_recopie",
    "patient_reported_lt_pat",
  ]),
  legibility: z.enum(["clear", "partial", "illegible"]),
  uncertaintyReason: z.string().nullable(),
  pass2Alternative: z.string().optional(),
  rowBox2d: z.tuple([z.number(), z.number(), z.number(), z.number()]),
});
export type BookletRowFixture = z.infer<typeof BookletRowFixtureSchema>;

export const BookletFixtureSchema = z.object({
  id: z.string(),
  label: z.string(),
  language: LocaleSchema,
  patientSummary: z.object({
    displayName: z.string(),
    dob: z.string(),
    ageOnRefDate: z.number().int(),
    sex: z.enum(["f", "m"]),
    canton: CantonCodeSchema,
    city: z.string(),
    allergies: z.string().nullable(),
    remarks: z.string().nullable(),
  }),
  spreadImages: z.array(z.string()),
  plantedTraps: z.array(z.string()),
  rows: z.array(BookletRowFixtureSchema),
});
export type BookletFixture = z.infer<typeof BookletFixtureSchema>;

// Parse & validate once at module load (fails fast if frozen packs ever drift!)
export const CANTONAL_PACK = CantonalPackSchema.parse(cantonalRaw);
export const PDF_HIGHLIGHTS_PACK = PdfHighlightsPackSchema.parse(pdfHighlightsRaw);
export const SOURCES_PACK = sourcesRaw;
export const CH_VACD_BRANDS_PACK = brandRaw;
export const BOOKLETS_B1_B5_PACK = z.object({
  packVersion: z.string(),
  referenceDate: z.string(),
  booklets: z.array(BookletFixtureSchema).length(5),
}).parse(bookletsRaw);

export const CANTON_MAP: Record<CantonCode, CantonPolicy> = Object.fromEntries(
  CANTONAL_PACK.cantons.map((c) => [c.cantonCode, c])
) as Record<CantonCode, CantonPolicy>;

export const RULE_MAP: Record<string, CantonVaccineRule> = Object.fromEntries(
  CANTONAL_PACK.rules.map((r) => [`${r.cantonCode}|${r.vaccineId}`, r])
);

export function getCantonRule(canton: CantonCode, vaccine: VaccineId): CantonVaccineRule {
  const r = RULE_MAP[`${canton}|${vaccine}`];
  if (!r) throw new Error(`Missing cantonal rule for ${canton}|${vaccine}`);
  return r;
}
