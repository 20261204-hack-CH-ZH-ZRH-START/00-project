import type { CantonCode, Locale, VaccineId } from "@/data/schemas";
import type { K3Value } from "./kleene";

export type PolicyDateMode = "2026-12-05" | "2027-01-01";

export type RiskTier = "none" | "high_risk" | "very_high_risk";
export type CkdStage = "none" | "stage_3" | "stage_4_5" | "dialysis";

export interface NormalizedDose {
  id: string;
  /** ISO YYYY-MM-DD (or YYYY-01-01 if year-only, null if illegible) */
  dateIso: string | null;
  dateRaw: string | null;
  datePrecision: "day" | "month" | "year" | "partial_illegible" | "missing";
  /** Canonical generic antigen/valency tokens ONLY (e.g. ["D","T","PA","IPV","HIB","HBV"]) */
  tokens: string[];
  vaccineId: VaccineId | "bonus" | "unknown";
  isLive: boolean;
  adjuvant?: string;
  /** Raw read-only transcription shown ONLY in pharmacist OCR proof strip */
  rawLabelReadOnly: string;
  sectionHeaderRaw?: string;
  entryProvenance:
    | "verified_stamped"
    | "signed_no_stamp"
    | "unsigned_unstamped"
    | "transcribed_recopie"
    | "patient_reported_lt_pat";
  legibility: "clear" | "partial" | "illegible";
  isCrossedOut: boolean;
  isPassiveIg: boolean;
  subtypeAmbiguous: boolean;
  frDtpPertussisUnknown: boolean;
  needsPharmacistVerification: boolean;
  pharmacistConfirmed: boolean;
  guardWarnings: string[];
  expiryDateQuarantined?: string | null;
  dateColumnNote?: string | null;
  pass2Alternative?: string;
  spreadIndex?: number;
  rowBox2d?: [number, number, number, number];
}

export interface PatientFacts {
  age: number | null;
  dobIso?: string | null;
  pharmacyCanton: CantonCode;
  /** Defaults to [pharmacyCanton]; lets TI residents declare travel/exposure to Swiss FSME risk cantons */
  exposureCantons: CantonCode[];
  policyEffectiveDate: PolicyDateMode;
  referenceDate: string; // Always "2026-12-05" for age/interval math per 00_README.pdf

  // Core clinical & safety flags (null = UNKNOWN in Kleene-K3!)
  pregnant: boolean | null;
  pregnancyWeeks?: number | null; // SSW (32..36 for maternal RSV)
  eddMonth?: number | null; // 1..12 (10..3 for maternal RSV)
  priorMaternalRsv?: boolean | null;
  postpartumWithin4Weeks?: boolean;
  breastfeeding?: boolean;

  immunodeficiency: boolean | null;
  severeImmunodeficiency?: boolean;
  autoimmuneDisease: boolean | null;
  chronicRiskFactor: boolean | null; // Chronic heart/lung/metabolic/renal/etc.
  rsvVeryHighRisk18to64?: boolean; // HSCT, SOT, severe ID, severe COPD/HF etc. (RSV26 p. 1)
  ckdStage?: CkdStage; // Triggers Trap 07 CKD Stage 4 (IP26) vs Stage 3 (KLV) conflict!
  bmi?: number | null; // >=35 COVID vs >=40 Flu (Trap 07)
  trisomy21?: boolean;
  aspleniaOrComplementDeficiency?: boolean;
  careHomeResident?: boolean;
  activeShinglesRash?: boolean;
  anticoagulation: boolean;
  acuteFeverOrContraindication: boolean;
  allergiesText?: string | null;

  // Contextual / special scenarios
  hasVaccinationRecord: boolean | null;
  cocooningInfantContact?: boolean; // Trap 04: recommended, 0% OKP!
  woundInjury?: boolean; // Trap 09: wound tetanus carve-out + UVG priority!
  dirtyWound?: boolean;
  occupationalOrTravelOnly?: boolean; // Art. 12a Abs. 3 KLV exclusion
  foreignTravelOnlyFsme?: boolean;
  zeroTickExposure?: boolean;
  wantsPolioCombination?: boolean; // Triggers FR/VD IPV ban!
  wantsHighDoseFlu?: boolean; // Triggers Trap 13 SL limit!
  menBSingleCasePep?: boolean; // Triggers Trap 11 MenB PEP conflict!
  lastCovidInfectionDateIso?: string | null; // Triggers Trap 15 >=6m rule
  lastDtpaDateIso?: string | null; // Counter-mode manual last dT/dTpa booster date
  isFollowUpDoseOverride?: Partial<Record<VaccineId, boolean>>; // When no booklet uploaded, user states "Dose 2"
  vaccineFocus?: VaccineId[];

  doses: NormalizedDose[];
}

export type ClinicalStatus =
  | "DUE_NOW"
  | "BOOSTER_DUE"
  | "CATCH_UP_NEEDED"
  | "TOO_EARLY"
  | "UP_TO_DATE"
  | "NOT_INDICATED"
  | "INFORMATION_MISSING";

export type PharmacyPermission =
  | "ALLOWED_TODAY"
  | "FOLLOW_UP_ONLY_ALLOWED"
  | "DOCTOR_OR_RX_NEEDED"
  | "NOT_IN_CANTONAL_LIST"
  | "CONFLICT_VERIFY";

export type OkpCoverage =
  | "OKP_FRANCHISE_FREE_10PCT_COPAY"
  | "OKP_ONLY_WITH_DOCTOR_ORDER"
  | "PRE_2027_RX_OR_SELF_PAY"
  | "RECOMMENDED_SELF_PAY"
  | "SELF_PAY"
  | "UVG_MV_PRIORITY"
  | "INFORMATION_MISSING";

export type ProvenanceBadgeType =
  | "CANTONAL_CONFIRMED"
  | "CANTONAL_PREVAILS_OVER_PHARMASUISSE"
  | "FEDERAL_DOC_CONFLICT"
  | "PHARMASUISSE_ONLY_OR_OLDER";

export interface ConflictRecord {
  id: string;
  scope: "cantonal_vs_pharmasuisse" | "impfplan_vs_klv";
  titleKey: string;
  governingRuleSummary: string;
  sourceALabel: string;
  sourceAText: string;
  sourceBLabel: string;
  sourceBText: string;
  citationIds: string[];
}

export interface ProofNode {
  ruleId: string;
  label: string;
  k3Value: K3Value;
  inputsUsed: Record<string, string | number | boolean | null>;
  formulaSteps?: string[];
  citationIds: string[];
  children?: ProofNode[];
}

export interface VaccineVerdict {
  vaccineId: VaccineId;
  priorityRank: number; // 1 = highest urgency for sorting
  clinicalStatus: ClinicalStatus;
  pharmacyPermission: PharmacyPermission;
  okpCoverage: OkpCoverage;
  provenanceBadge: ProvenanceBadgeType;
  provenanceDetail: string;
  nextDueDateIso?: string | null;
  recommendedGenericClass: string; // Strictly generic (0 brand leaks!)
  clinicalReason: string;
  cantonalReason: string;
  okpReason: string;
  doctorReferralReason?: string | null;
  actionNotes: string[];
  conflicts: ConflictRecord[];
  missingFacts: string[];
  citationIds: string[];
  proofTree: ProofNode;
  eligibleForQrReminder?: {
    dueDateIso: string;
    genericTitle: string;
  } | null;
}

export interface CoAdminGuidance {
  applicable: boolean;
  sameDayVaccineIds: VaccineId[];
  canGiveSameDay: boolean;
  siteSpacingInstruction: string;
  as01eAdjuvantWarning: boolean;
  anticoagulationImRule: boolean;
  citationIds: string[];
}

export interface BonusHistoryNote {
  antigen: string;
  status: "COMPLETE" | "MISSING_OR_CHECK" | "INFO";
  detail: string;
  citationIds: string[];
}

export interface EvaluationResult {
  evaluatedAtMs: number;
  referenceDate: string;
  policyEffectiveDate: PolicyDateMode;
  pharmacyCanton: CantonCode;
  exposureCantons: CantonCode[];
  verdicts: VaccineVerdict[];
  missingFacts: string[];
  coAdmin: CoAdminGuidance;
  bonusHistory: BonusHistoryNote[];
  allergyAlert: string | null;
  unverifiedRowCount: number;
  localeSafeCitationsUsed: string[];
}

export interface FactFlipDelta {
  changedField: string;
  previousValue: string;
  nextValue: string;
  vaccineId: VaccineId;
  axis: "clinicalStatus" | "pharmacyPermission" | "okpCoverage";
  before: string;
  after: string;
  triggerRuleId: string;
  citationIds: string[];
  elapsedMs: number;
}

export interface BilingualParityCheck {
  caseId: string;
  passed: boolean;
  diffs: string[];
}

export interface AuditSectionResult {
  id: string;
  label: string;
  passedCount: number;
  totalCount: number;
  passed: boolean;
  failures: string[];
}

export interface LiveAuditReport {
  elapsedMs: number;
  allPassed: boolean;
  sections: AuditSectionResult[];
  brandLeaksFound: string[];
  checkedBrandTerms: number;
  storedPatientBytes: 0;
}

export interface LocalizedEvaluationBundle {
  locale: Locale;
  result: EvaluationResult;
}
