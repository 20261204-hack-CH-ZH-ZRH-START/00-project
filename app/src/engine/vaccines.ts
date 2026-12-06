import {
  CANTON_MAP,
  getCantonRule,
  type CantonPolicy,
  type CantonVaccineRule,
  type VaccineId,
} from "@/data/schemas";
import { k3And, k3FromBool, k3Lit, k3Or } from "./kleene";
import { sortDosesChronologically } from "./neutrality";
import type {
  ClinicalStatus,
  ConflictRecord,
  NormalizedDose,
  OkpCoverage,
  PatientFacts,
  PharmacyPermission,
  ProofNode,
  ProvenanceBadgeType,
  VaccineVerdict,
} from "./types";

// ============================================================================
// Pure UTC Date Helpers (Exact Calendar Math — Zero Timezone Drift)
// ============================================================================
function parseUtc(iso: string): Date {
  const [y, m, d] = iso.split("-").map((n) => parseInt(n, 10));
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

function formatUtc(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function daysBetween(startIso: string, endIso: string): number {
  const ms = parseUtc(endIso).getTime() - parseUtc(startIso).getTime();
  return Math.round(ms / 86_400_000);
}

export function addDaysIso(startIso: string, days: number): string {
  const d = parseUtc(startIso);
  d.setUTCDate(d.getUTCDate() + days);
  return formatUtc(d);
}

export function addMonthsIso(startIso: string, months: number): string {
  const d = parseUtc(startIso);
  d.setUTCMonth(d.getUTCMonth() + months);
  return formatUtc(d);
}

export function addYearsIso(startIso: string, years: number): string {
  const d = parseUtc(startIso);
  d.setUTCFullYear(d.getUTCFullYear() + years);
  return formatUtc(d);
}

export function ageAtDate(dobIso: string, targetIso: string): number {
  const dob = parseUtc(dobIso);
  const tgt = parseUtc(targetIso);
  let age = tgt.getUTCFullYear() - dob.getUTCFullYear();
  const mDiff = tgt.getUTCMonth() - dob.getUTCMonth();
  if (mDiff < 0 || (mDiff === 0 && tgt.getUTCDate() < dob.getUTCDate())) {
    age -= 1;
  }
  return age;
}

function getSeasonStartIso(referenceDate: string, startMonth = 9): string {
  const d = parseUtc(referenceDate);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + 1;
  const seasonYear = m >= 8 ? y : y - 1;
  return `${seasonYear}-${String(startMonth).padStart(2, "0")}-01`;
}

function getActiveDoses(facts: PatientFacts): NormalizedDose[] {
  return sortDosesChronologically(
    facts.doses.filter((d) => !d.isCrossedOut && !d.isPassiveIg)
  );
}

function hasToken(dose: NormalizedDose, ...tokens: string[]): boolean {
  return tokens.some((t) => dose.tokens.includes(t));
}

/**
 * Derive exact patient age on referenceDate.
 * Prefers dobIso whenever present (prevents default age=67 from shadowing uploaded B6 DOB!),
 * falling back to explicit facts.age in counter mode.
 */
export function effectiveAge(facts: PatientFacts): number | null {
  if (facts.dobIso) return ageAtDate(facts.dobIso, facts.referenceDate);
  if (facts.age !== null && facts.age !== undefined) return facts.age;
  return null;
}

function hasSevereAllergyGate(facts: PatientFacts): boolean {
  const raw = facts.allergiesText?.trim() ?? "";
  return /(anaphylax|polyethylenglykol|\bpeg\b|polysorbat|schwere\s*allerg|severe\s*allerg|allergie\s*grave|choc\s*anaphylactique)/i.test(
    raw
  );
}

function hasAnyImmunodeficiency(facts: PatientFacts): boolean {
  return Boolean(
    facts.immunodeficiency === true ||
      facts.severeImmunodeficiency ||
      facts.aspleniaOrComplementDeficiency
  );
}

function buildCantonProvenance(
  canton: CantonPolicy,
  rule: CantonVaccineRule,
  federalConflicts: ConflictRecord[]
): { badge: ProvenanceBadgeType; detail: string; conflicts: ConflictRecord[] } {
  const conflicts: ConflictRecord[] = [...federalConflicts];

  if (rule.disagreesWithPharmaSuisse) {
    const isAge = rule.disagreementType === "age_limit_mismatch";
    conflicts.push({
      id: `CONFLICT_${rule.cantonCode}_${rule.vaccineId}`,
      scope: "cantonal_vs_pharmasuisse",
      titleKey: isAge
        ? `Canton ${rule.cantonCode} Age Limit Conflict (Cantonal Arrêté Prevails)`
        : `Canton ${rule.cantonCode} Authorization Conflict (Cantonal Arrêté Prevails)`,
      governingRuleSummary: isAge
        ? `Cantonal arrêté (05.09.2023) restricts pharmacy administration to age ≥${rule.minAgeOverride}. Cantonal law prevails under Art. 24 Abs. 3 HMG.`
        : `Cantonal arrêté (05.09.2023) does NOT include this vaccine in the pharmacy list. Cantonal law prevails under Art. 24 Abs. 3 HMG — refer to doctor.`,
      sourceALabel: `Canton ${rule.cantonCode} Primary Law (${rule.sourceDate})`,
      sourceAText: `${rule.sourceName}: ${rule.rawNote || rule.cantonalAuthorization}`,
      sourceBLabel: "pharmaSuisse Overview (11.11.2026)",
      sourceBText: `Shows '${rule.pharmaSuisseStatus}' from age 16, with explicit header disclaimer: "Es gelten übergeordnet immer die kantonalen Bestimmungen."`,
      citationIds: ["KLV_KOMM_P03_CANTON_GATE", "PS26_P01_OVERVIEW"],
    });
    return {
      badge: "CANTONAL_PREVAILS_OVER_PHARMASUISSE",
      detail: `Cantonal text (${rule.sourceDate}) prevails over pharmaSuisse (11.11.2026) — verify with cantonal pharmacist if an unpublished update exists.`,
      conflicts,
    };
  }

  if (federalConflicts.length > 0) {
    return {
      badge: "FEDERAL_DOC_CONFLICT",
      detail:
        "Document discrepancy surfaced between Swiss Vaccination Plan 2026 (BAG/EKIF) and KLV Art. 12a Reference Document 2027.",
      conflicts,
    };
  }

  if (
    rule.rowProvenanceTier === "pharmasuisse_only" ||
    rule.rowProvenanceTier === "older_cantonal_plus_pharmasuisse" ||
    rule.rowProvenanceTier === "pharmasuisse_conservative_on_general_text"
  ) {
    const detail =
      rule.rowProvenanceTier === "pharmasuisse_only"
        ? `Source: pharmaSuisse overview (11.11.2026) only — primary cantonal legal text not directly verified (${canton.cantonCode}). Verify cantonal conditions for risk patients.`
        : rule.rowProvenanceTier === "pharmasuisse_conservative_on_general_text"
          ? `Cantonal text refers generally to the Swiss vaccination plan; pharmaSuisse (11.11.2026) excludes RSV — conservatively treated as Doctor Only.`
          : `Primary cantonal text is older (${rule.sourceDate}) cross-checked with pharmaSuisse (11.11.2026) — newer cantonal updates may exist.`;
    return {
      badge: "PHARMASUISSE_ONLY_OR_OLDER",
      detail,
      conflicts,
    };
  }

  return {
    badge: "CANTONAL_CONFIRMED",
    detail: `Confirmed in ${rule.sourceName} (${rule.sourceDate})${canton.hasSecondaryListSource ? " + cantonal pharmacy association list" : ""}.`,
    conflicts,
  };
}

// ============================================================================
// Layer 2: Cantonal Pharmacy Competence Gate (Art. 24 Abs. 3 HMG)
// ============================================================================
interface Layer2Result {
  permission: PharmacyPermission;
  reason: string;
  doctorReferralReason: string | null;
  minAgeMet: boolean;
  cantonalNotes: string[];
  citations: string[];
  proofNode: ProofNode;
}

function evaluateLayer2Canton(
  facts: PatientFacts,
  vaccineId: VaccineId,
  opts: {
    isFollowUpDose: boolean;
    usesPolioCombo?: boolean;
    isOffLabel?: boolean;
    isLiveVaccine?: boolean;
    requiresMedicalEvaluationReason?: string | null;
  }
): Layer2Result {
  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, vaccineId);
  const age = effectiveAge(facts);
  const citations = ["KLV_KOMM_P03_CANTON_GATE", "PS26_P01_OVERVIEW"];
  const notes: string[] = [];

  if (canton.requiresDepartmentalPermit) {
    notes.push("Canton TG requires a cantonal departmental permit for the vaccinating pharmacy.");
  }
  if (age === 16 && canton.ageBoundaryWording === "over_16") {
    notes.push(
      `Canton ${canton.cantonCode} Boundary Wording Note: Primary text states "persons over 16" — verify exact 16th-birthday eligibility vs >16 interpretation.`
    );
  }
  if (canton.cantonCode === "NE" && vaccineId === "herpes_zoster" && age === 65) {
    notes.push(
      "Canton NE Arrêté Note (05.09.2023): Text wording references 'persons > 65' while summary lists min. age 65 — verify exact age-65 eligibility."
    );
  }
  if (
    (facts.chronicRiskFactor === true || facts.ckdStage !== "none") &&
    (canton.requiresHealthyPatient || canton.requiresNoParticularRisk)
  ) {
    notes.push(
      `Canton ${canton.cantonCode} General Condition Note: Autonomous pharmacy authority specifies '${canton.requiresHealthyPatient ? "healthy persons" : "no particular medical risk"}' — verify whether a physician prescription is required for chronic-risk comorbidity.`
    );
  }

  // 1. Not in cantonal list at all
  if (rule.cantonalAuthorization === "not_in_cantonal_list") {
    const extra = rule.disagreesWithPharmaSuisse
      ? ` (NE arrêté 05.09.2023 prevails over pharmaSuisse 11.11.2026)`
      : rule.generalTextConservativeExclusion
        ? ` (${canton.cantonCode} text is general and pharmaSuisse excludes RSV -> conservatively Doctor Only)`
        : rule.singleDoseFollowUpInapplicable
          ? ` (GR Art. 9 follow-up catch-all does not apply to single-dose RSV)`
          : "";
    return {
      permission: rule.disagreesWithPharmaSuisse ? "CONFLICT_VERIFY" : "NOT_IN_CANTONAL_LIST",
      reason: `Not in Canton ${canton.cantonCode} (${canton.cantonName}) pharmacy list${extra}.`,
      doctorReferralReason: `Canton ${canton.cantonCode} does not authorize pharmacists to administer this vaccine without a physician.`,
      minAgeMet: age !== null ? age >= canton.defaultMinAge : false,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_${vaccineId.toUpperCase()}_NOT_IN_LIST`,
        label: `Layer 2 — Canton ${canton.cantonCode} Legal List Check`,
        k3Value: rule.disagreesWithPharmaSuisse ? "CONFLICT" : "FALSE",
        inputsUsed: {
          canton: canton.cantonCode,
          cantonalAuthorization: rule.cantonalAuthorization,
          pharmaSuisseStatus: rule.pharmaSuisseStatus,
        },
        citationIds: citations,
      },
    };
  }

  // 2. Age check — Kleene-K3 strict: unknown age NEVER silently returns ALLOWED_TODAY!
  const requiredMinAge = rule.minAgeOverride ?? canton.defaultMinAge;
  if (age === null) {
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: `Patient age is UNKNOWN — confirm age (minimum ${requiredMinAge}y in Canton ${canton.cantonCode}) before autonomous pharmacy administration.`,
      doctorReferralReason: `Verify patient age >= ${requiredMinAge} before pharmacy administration.`,
      minAgeMet: false,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_AGE_UNKNOWN`,
        label: `Layer 2 — Canton ${canton.cantonCode} Minimum Age (>= ${requiredMinAge})`,
        k3Value: "UNKNOWN",
        inputsUsed: { age: null, requiredMinAge, canton: canton.cantonCode },
        citationIds: citations,
      },
    };
  }

  if (rule.ageRuleMode === "per_product_smpc") {
    // AG|COVID-19 ONLY: cantonal rule defers to Swissmedic SmPC (e.g. >=12), while 2027 OKP stays >=16!
    if (age < 12) {
      return {
        permission: "DOCTOR_OR_RX_NEEDED",
        reason: `Below adult/adolescent SmPC minimum age in Canton AG (age ${age}).`,
        doctorReferralReason: "Age below pharmacy SmPC threshold — refer to pediatrician.",
        minAgeMet: false,
        cantonalNotes: notes,
        citations,
        proofNode: {
          ruleId: "CANTON_AG_COVID_SMPC_AGE",
          label: "Layer 2 — Canton AG COVID-19 Per-Product SmPC Age Gate",
          k3Value: "FALSE",
          inputsUsed: { age, ageRuleMode: "per_product_smpc" },
          citationIds: citations,
        },
      };
    }
    if (age < 16) {
      notes.push(
        "AG|COVID-19 Split: Canton AG allows COVID-19 age per product SmPC (verify Swissmedicinfo), BUT 2027 OKP autonomous reimbursement strictly requires age >= 16!"
      );
    }
  } else if (age < requiredMinAge) {
    const isNeHz = canton.cantonCode === "NE" && vaccineId === "herpes_zoster";
    return {
      permission: isNeHz ? "CONFLICT_VERIFY" : "DOCTOR_OR_RX_NEEDED",
      reason: isNeHz
        ? `Canton NE arrêté (05.09.2023) restricts pharmacy Herpes Zoster vaccination strictly to persons aged >= 65 (patient is ${age}; prevails over pharmaSuisse 11.11.2026).`
        : `Patient age (${age}) is below Canton ${canton.cantonCode} pharmacy minimum age (${requiredMinAge}).`,
      doctorReferralReason: isNeHz
        ? `Canton NE minimum pharmacy age for Herpes Zoster is 65 (patient is ${age}) — doctor administration required.`
        : `Under minimum cantonal pharmacy age (${requiredMinAge}) — refer to physician / pediatrician.`,
      minAgeMet: false,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: isNeHz ? "CANTON_NE_HZ_MIN_AGE_65" : `CANTON_${canton.cantonCode}_MIN_AGE_${requiredMinAge}`,
        label: `Layer 2 — Canton ${canton.cantonCode} Minimum Age (>= ${requiredMinAge})`,
        k3Value: isNeHz ? "CONFLICT" : "FALSE",
        inputsUsed: { age, requiredMinAge, canton: canton.cantonCode },
        citationIds: citations,
      },
    };
  }

  // 3. Explicit clinical safety / PEP / incomplete-wound-priming physician gate
  if (opts.requiresMedicalEvaluationReason) {
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: opts.requiresMedicalEvaluationReason,
      doctorReferralReason: opts.requiresMedicalEvaluationReason,
      minAgeMet: true,
      cantonalNotes: notes,
      citations: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
      proofNode: {
        ruleId: "CLINICAL_MANDATORY_PHYSICIAN_GATE",
        label: "Layer 2/3 — Mandatory Physician / Prescription Gate",
        k3Value: "FALSE",
        inputsUsed: { reason: opts.requiresMedicalEvaluationReason },
        citationIds: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
      },
    };
  }

  // 4. Polio (IPV) combination restriction in FR & VD
  if (vaccineId === "dtpa" && opts.usesPolioCombo && rule.allowsPolioCombination === false) {
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: `Polio (IPV) combinations are NOT allowed in Canton ${canton.cantonCode} pharmacies (only plain dTpa without IPV is permitted${rule.cantonalAuthorization === "follow_up_doses_only" ? ", follow-up doses only" : ""}).`,
      doctorReferralReason: `Canton ${canton.cantonCode} prohibits IPV/Polio combination vaccines in pharmacies — use plain dTpa (if Polio not needed) or refer to doctor.`,
      minAgeMet: true,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_NO_IPV`,
        label: `Layer 2 — Canton ${canton.cantonCode} Polio (IPV) Prohibition`,
        k3Value: "FALSE",
        inputsUsed: { canton: canton.cantonCode, wantsPolioCombination: true, allowsPolioCombination: false },
        citationIds: citations,
      },
    };
  }
  if (vaccineId === "dtpa" && rule.allowsPolioCombination === false) {
    notes.push(`Canton ${canton.cantonCode}: strictly plain dTpa WITHOUT Polio (IPV) combination.`);
  }

  // 5. Follow-up doses only (GR: dTpa/Pneumo/Men; VD: HZ/dTpa)
  if (rule.cantonalAuthorization === "follow_up_doses_only" && !opts.isFollowUpDose) {
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: `Canton ${canton.cantonCode} authorizes FOLLOW-UP doses only — first dose must be administered by a doctor.`,
      doctorReferralReason: `Canton ${canton.cantonCode} restricts this vaccine to follow-up doses only; first dose requires a doctor.`,
      minAgeMet: true,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_FOLLOW_UP_ONLY_DOSE1_BLOCK`,
        label: `Layer 2 — Canton ${canton.cantonCode} Follow-Up Doses Only Gate`,
        k3Value: "FALSE",
        inputsUsed: { canton: canton.cantonCode, isFollowUpDose: false },
        citationIds: citations,
      },
    };
  }

  // 6. Clinical / Patient-State Cantonal Exclusions (acute illness, severe anaphylaxis, pregnancy, ID, autoimmune, off-label, live)
  if (facts.acuteFeverOrContraindication || hasSevereAllergyGate(facts)) {
    const why = hasSevereAllergyGate(facts)
      ? `Severe vaccine/excipient allergy (${facts.allergiesText?.trim()}) requires physician / allergist evaluation.`
      : "Acute febrile illness or clinical contraindication present — defer or refer to physician.";
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: why,
      doctorReferralReason: why,
      minAgeMet: true,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: "CLINICAL_CONTRAINDICATION_GATE",
        label: "Layer 2 — Contraindication / Severe Allergy Safety Check",
        k3Value: "FALSE",
        inputsUsed: {
          acuteFeverOrContraindication: facts.acuteFeverOrContraindication,
          severeAllergy: hasSevereAllergyGate(facts),
        },
        citationIds: citations,
      },
    };
  }

  if (facts.pregnant === true) {
    if (canton.pregnancyPolicy === "explicitly_banned") {
      return {
        permission: "DOCTOR_OR_RX_NEEDED",
        reason: `Canton ${canton.cantonCode} explicitly bans vaccination of pregnant persons in pharmacies.`,
        doctorReferralReason: `Canton ${canton.cantonCode} explicitly excludes pregnancy from pharmacy vaccination — refer to OB-GYN / physician.`,
        minAgeMet: true,
        cantonalNotes: notes,
        citations,
        proofNode: {
          ruleId: `CANTON_${canton.cantonCode}_PREGNANCY_BANNED`,
          label: `Layer 2 — Canton ${canton.cantonCode} Pregnancy Prohibition`,
          k3Value: "FALSE",
          inputsUsed: { canton: canton.cantonCode, pregnant: true, pregnancyPolicy: canton.pregnancyPolicy },
          citationIds: citations,
        },
      };
    }
    if (canton.pregnancyPolicy === "excluded_unless_prescribed") {
      return {
        permission: "DOCTOR_OR_RX_NEEDED",
        reason: `Canton ${canton.cantonCode} excludes pregnant persons UNLESS a doctor's prescription is provided.`,
        doctorReferralReason: `Requires doctor's prescription in Canton ${canton.cantonCode} (and for 2027 OKP under Art. 4a Abs. 1bis KLV).`,
        minAgeMet: true,
        cantonalNotes: notes,
        citations: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
        proofNode: {
          ruleId: `CANTON_${canton.cantonCode}_PREGNANCY_RX_REQUIRED`,
          label: `Layer 2 — Canton ${canton.cantonCode} Pregnancy Rx Carve-Out`,
          k3Value: "FALSE",
          inputsUsed: { canton: canton.cantonCode, pregnant: true, pregnancyPolicy: canton.pregnancyPolicy },
          citationIds: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
        },
      };
    }
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason:
        canton.pregnancyPolicy === "not_checked_assume_non_pregnant"
          ? `Canton ${canton.cantonCode} general conditions not directly verified (pharmaSuisse-only: assume non-pregnant) AND federal Art. 4a Abs. 1bis KLV requires a medical order for pregnancy.`
          : `Pregnancy requires a medical order under federal Art. 4a Abs. 1bis KLV (and Canton ${canton.cantonCode} limits autonomous vaccination to healthy / no-particular-risk patients).`,
      doctorReferralReason: "Pregnancy triggers mandatory medical order under Art. 4a Abs. 1bis KLV.",
      minAgeMet: true,
      cantonalNotes: notes,
      citations: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_PREGNANCY_MEDICAL_ORDER`,
        label: "Layer 2/3 — Pregnancy Medical Order Gate",
        k3Value: "FALSE",
        inputsUsed: { canton: canton.cantonCode, pregnant: true, pregnancyPolicy: canton.pregnancyPolicy },
        citationIds: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
      },
    };
  }

  if (hasAnyImmunodeficiency(facts)) {
    if (rule.requiresImmunocompetent || canton.immunodeficiencyExcluded) {
      const isGrHz = canton.cantonCode === "GR" && vaccineId === "herpes_zoster";
      return {
        permission: "DOCTOR_OR_RX_NEEDED",
        reason: isGrHz
          ? "Canton GR Art. 9 restricts pharmacy Herpes Zoster vaccination strictly to IMMUNOCOMPETENT persons — immunocompromised patients require a doctor."
          : `Canton ${canton.cantonCode} excludes immunodeficient / asplenic patients from autonomous pharmacy vaccination (and Art. 4a Abs. 1bis KLV mandates a medical order).`,
        doctorReferralReason: isGrHz
          ? "Canton GR allows Herpes Zoster in pharmacies for immunocompetent persons only — refer to physician."
          : `Immunodeficiency / asplenia is excluded in Canton ${canton.cantonCode} and requires a medical order under Art. 4a Abs. 1bis KLV.`,
        minAgeMet: true,
        cantonalNotes: notes,
        citations: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
        proofNode: {
          ruleId: isGrHz ? "CANTON_GR_HZ_IMMUNOCOMPETENT_ONLY" : `CANTON_${canton.cantonCode}_IMMUNODEFICIENCY_EXCLUDED`,
          label: `Layer 2 — Canton ${canton.cantonCode} Immunodeficiency Gate`,
          k3Value: "FALSE",
          inputsUsed: {
            canton: canton.cantonCode,
            immunodeficiency: true,
            requiresImmunocompetent: rule.requiresImmunocompetent,
          },
          citationIds: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
        },
      };
    }
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: `Immunodeficiency / asplenia requires a medical order under Art. 4a Abs. 1bis KLV (and cantonal healthy-patient / risk restrictions in ${canton.cantonCode}).`,
      doctorReferralReason: "Immunodeficiency triggers mandatory medical order under Art. 4a Abs. 1bis KLV.",
      minAgeMet: true,
      cantonalNotes: notes,
      citations: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
      proofNode: {
        ruleId: "FEDERAL_ART4A_IMMUNODEFICIENCY_RX",
        label: "Layer 2/3 — Immunodeficiency Medical Order Gate",
        k3Value: "FALSE",
        inputsUsed: { immunodeficiency: true },
        citationIds: [...citations, "KLV_KOMM_P04_ART4A_EXCEPTIONS"],
      },
    };
  }

  if (facts.autoimmuneDisease === true && canton.autoimmuneExcluded) {
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: `Canton ${canton.cantonCode} explicitly excludes autoimmune disease from autonomous pharmacy vaccination.`,
      doctorReferralReason: `Autoimmune disease is explicitly excluded in Canton ${canton.cantonCode} — doctor prescription / referral required.`,
      minAgeMet: true,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_AUTOIMMUNE_EXCLUDED`,
        label: `Layer 2 — Canton ${canton.cantonCode} Autoimmune Disease Exclusion`,
        k3Value: "FALSE",
        inputsUsed: { canton: canton.cantonCode, autoimmuneDisease: true },
        citationIds: citations,
      },
    };
  }

  if (opts.isOffLabel && canton.offLabelExcluded) {
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: `Canton ${canton.cantonCode} explicitly prohibits off-label vaccine administration in pharmacies.`,
      doctorReferralReason: `Off-label use is prohibited in Canton ${canton.cantonCode} pharmacies — physician administration required.`,
      minAgeMet: true,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_OFF_LABEL_EXCLUDED`,
        label: `Layer 2 — Canton ${canton.cantonCode} Off-Label Prohibition`,
        k3Value: "FALSE",
        inputsUsed: { canton: canton.cantonCode, isOffLabel: true },
        citationIds: citations,
      },
    };
  }

  if (opts.isLiveVaccine && canton.liveVaccinesExcluded) {
    return {
      permission: "DOCTOR_OR_RX_NEEDED",
      reason: `Canton ${canton.cantonCode} excludes live vaccines in pharmacies.`,
      doctorReferralReason: `Live vaccines are excluded in Canton ${canton.cantonCode} pharmacies.`,
      minAgeMet: true,
      cantonalNotes: notes,
      citations,
      proofNode: {
        ruleId: `CANTON_${canton.cantonCode}_LIVE_EXCLUDED`,
        label: `Layer 2 — Canton ${canton.cantonCode} Live-Vaccine Exclusion`,
        k3Value: "FALSE",
        inputsUsed: { canton: canton.cantonCode, isLiveVaccine: true },
        citationIds: citations,
      },
    };
  }

  // Allowed (or allowed as follow-up dose!)
  const perm: PharmacyPermission =
    rule.cantonalAuthorization === "follow_up_doses_only"
      ? "FOLLOW_UP_ONLY_ALLOWED"
      : "ALLOWED_TODAY";

  return {
    permission: perm,
    reason:
      perm === "FOLLOW_UP_ONLY_ALLOWED"
        ? `Allowed in Canton ${canton.cantonCode} pharmacy as a follow-up dose (Dose 1 already documented; general conditions met).`
        : `Allowed in Canton ${canton.cantonCode} (${canton.cantonName}) pharmacy without prescription (min. age ${requiredMinAge}, general conditions met).`,
    doctorReferralReason: null,
    minAgeMet: true,
    cantonalNotes: notes,
    citations,
    proofNode: {
      ruleId: `CANTON_${canton.cantonCode}_${vaccineId.toUpperCase()}_ALLOWED`,
      label: `Layer 2 — Canton ${canton.cantonCode} Authorization (${perm})`,
      k3Value: "TRUE",
      inputsUsed: {
        canton: canton.cantonCode,
        age,
        minAge: requiredMinAge,
        authorization: rule.cantonalAuthorization,
        isFollowUpDose: opts.isFollowUpDose,
      },
      citationIds: citations,
    },
  };
}

// ============================================================================
// Layer 3: Federal OKP & Art. 4a Abs. 1bis Gate (05.12.2026 vs 01.01.2027)
// ============================================================================
interface Layer3Input {
  facts: PatientFacts;
  layer2: Layer2Result;
  klvArt12aCovered: boolean;
  recommendedButNotOkp?: boolean;
  notOkpReason?: string;
  uvgPriority?: boolean;
  isBasicDtpaCatchUp?: boolean;
  isNonTetanusPep?: boolean;
  isWoundTetanusCompletePriming?: boolean;
  requiresDoctorForOkpReason?: string | null;
  extraCitations?: string[];
}

function evaluateLayer3Okp(inp: Layer3Input): {
  coverage: OkpCoverage;
  reason: string;
  doctorTrigger: string | null;
  citations: string[];
  proofNode: ProofNode;
} {
  const { facts, layer2 } = inp;
  const age = effectiveAge(facts);
  const canton = CANTON_MAP[facts.pharmacyCanton];
  const is2027 = facts.policyEffectiveDate === "2027-01-01";
  const cits = new Set<string>(["KLV27_P01_FRANCHISE", "KLV_KOMM_P05_COST", ...(inp.extraCitations ?? [])]);

  if (inp.uvgPriority) {
    cits.add("KLV27_P20_EXCLUSIONS");
    const needsPhysicianOnWound =
      inp.isBasicDtpaCatchUp ||
      facts.hasVaccinationRecord === false ||
      hasAnyImmunodeficiency(facts) ||
      (layer2.permission !== "ALLOWED_TODAY" && layer2.permission !== "FOLLOW_UP_ONLY_ALLOWED");
    const woundDocReason = needsPhysicianOnWound
      ? inp.isBasicDtpaCatchUp || facts.hasVaccinationRecord === false
        ? "Incomplete (<3 doses) or undocumented tetanus priming: physician evaluation + Anti-T-IgG check required (IP26 p. 42 Tab. 10)."
        : layer2.doctorReferralReason
      : null;
    return {
      coverage: "UVG_MV_PRIORITY",
      reason: needsPhysicianOnWound
        ? `Accident injury: UVG / Military Insurance (MV) has payer priority over OKP (KLV-Ref27 p. 2), AND physician evaluation is required (${woundDocReason}).`
        : "Accident injury: UVG / Military Insurance (MV) has payer priority over OKP (KLV-Ref27 p. 2); autonomous wound-tetanus carve-out applies for >=3 documented doses (KLV-Komm26 p. 4).",
      doctorTrigger: woundDocReason,
      citations: Array.from(cits),
      proofNode: {
        ruleId: "FEDERAL_UVG_MV_PRIORITY",
        label: "Layer 3 — Payer Priority (UVG / MV over OKP)",
        k3Value: "TRUE",
        inputsUsed: { woundInjury: true, autonomousCarveOut: !needsPhysicianOnWound },
        citationIds: Array.from(cits),
      },
    };
  }

  if (facts.occupationalOrTravelOnly) {
    cits.add("KLV27_P20_EXCLUSIONS");
    return {
      coverage: "SELF_PAY",
      reason: "Occupational or travel-only vaccinations are excluded from OKP under Art. 12a Abs. 3 KLV (employer or self-pay).",
      doctorTrigger: null,
      citations: Array.from(cits),
      proofNode: {
        ruleId: "FEDERAL_ART12A_ABS3_TRAVEL_OCCUPATIONAL_EXCL",
        label: "Layer 3 — Art. 12a Abs. 3 KLV Travel/Occupational Exclusion",
        k3Value: "FALSE",
        inputsUsed: { occupationalOrTravelOnly: true },
        citationIds: Array.from(cits),
      },
    };
  }

  if (!inp.klvArt12aCovered) {
    return {
      coverage: inp.recommendedButNotOkp ? "RECOMMENDED_SELF_PAY" : "SELF_PAY",
      reason: inp.notOkpReason ?? "Not covered by OKP under KLV Art. 12a — self-pay (or check supplementary insurance).",
      doctorTrigger: null,
      citations: Array.from(cits),
      proofNode: {
        ruleId: inp.recommendedButNotOkp ? "FEDERAL_RECOMMENDED_NO_OKP" : "FEDERAL_NOT_KLV_COVERED",
        label: "Layer 3 — KLV Art. 12a Coverage Check",
        k3Value: "FALSE",
        inputsUsed: { klvArt12aCovered: false },
        citationIds: Array.from(cits),
      },
    };
  }

  // Kleene-K3 strictness: if age or vaccination-record status is UNKNOWN (null), never assume autonomous OKP!
  if (age === null || facts.hasVaccinationRecord === null) {
    cits.add("KLV_KOMM_P04_ART4A_EXCEPTIONS");
    const missingLabel = age === null ? "patient age (>=16)" : "vaccination record availability (Art. 4a Abs. 1bis)";
    return {
      coverage: "INFORMATION_MISSING",
      reason: `Confirm ${missingLabel} before confirming autonomous OKP reimbursement.`,
      doctorTrigger: null,
      citations: Array.from(cits),
      proofNode: {
        ruleId: "FEDERAL_OKP_INPUT_UNKNOWN",
        label: "Layer 3 — Federal OKP Prerequisite Check",
        k3Value: "UNKNOWN",
        inputsUsed: { age: age ?? null, hasVaccinationRecord: facts.hasVaccinationRecord },
        citationIds: Array.from(cits),
      },
    };
  }

  // Federal Art. 4a Abs. 1bis KLV mandatory medical-order exceptions
  const art4aTriggers: string[] = [];
  if (hasAnyImmunodeficiency(facts)) art4aTriggers.push("immunodeficiency / asplenia");
  if (facts.hasVaccinationRecord === false) art4aTriggers.push("unknown vaccination status without record");
  if (facts.pregnant === true) art4aTriggers.push("pregnancy");
  if (inp.isBasicDtpaCatchUp) art4aTriggers.push("basic dT/Polio catch-up immunization");
  if (inp.isNonTetanusPep) art4aTriggers.push("post-exposure prophylaxis (non-tetanus or incomplete priming)");
  if (inp.requiresDoctorForOkpReason) art4aTriggers.push(inp.requiresDoctorForOkpReason);

  // Federal minimum age 16 for autonomous pharmacy OKP (catches AG|COVID-19 age 12-15!)
  if (age < 16) {
    cits.add("KLV_KOMM_P03_CANTON_GATE");
    return {
      coverage: "OKP_ONLY_WITH_DOCTOR_ORDER",
      reason: `OKP covers this vaccine under KLV Art. 12a (franchise-exempt since 01.01.2026; 10% Selbstbehalt applies), BUT autonomous pharmacy OKP billing strictly requires age >= 16 (patient is ${age}).`,
      doctorTrigger: "Age < 16: autonomous pharmacy OKP billing requires age >= 16.",
      citations: Array.from(cits),
      proofNode: {
        ruleId: "FEDERAL_OKP_MIN_AGE_16",
        label: "Layer 3 — Federal 2027 OKP Minimum Age (>= 16)",
        k3Value: "FALSE",
        inputsUsed: { age, minAgeForOkpCoverage: 16 },
        citationIds: Array.from(cits),
      },
    };
  }

  // Art. 24 Abs. 3 HMG: pharmacy can only bill OKP if canton permits administration
  if (
    layer2.permission === "NOT_IN_CANTONAL_LIST" ||
    layer2.permission === "CONFLICT_VERIFY" ||
    layer2.permission === "DOCTOR_OR_RX_NEEDED"
  ) {
    cits.add("KLV_KOMM_P03_CANTON_GATE");
    if (art4aTriggers.length > 0) cits.add("KLV_KOMM_P04_ART4A_EXCEPTIONS");
    return {
      coverage: "OKP_ONLY_WITH_DOCTOR_ORDER",
      reason: `Covered by OKP under KLV Art. 12a (franchise-exempt since 01.01.2026; 10% Selbstbehalt remains), ONLY via doctor / medical order (${
        art4aTriggers.length > 0 ? `Art. 4a Abs. 1bis: ${art4aTriggers.join(", ")}` : `Canton ${canton.cantonCode} restriction`
      }).`,
      doctorTrigger: art4aTriggers.length > 0 ? art4aTriggers.join("; ") : layer2.doctorReferralReason,
      citations: Array.from(cits),
      proofNode: {
        ruleId: "FEDERAL_OKP_REQUIRES_DOCTOR_ORDER",
        label: "Layer 3 — OKP Covered Only With Doctor / Medical Order",
        k3Value: "FALSE",
        inputsUsed: { cantonPerm: layer2.permission, art4aTriggers: art4aTriggers.join(", ") || "cantonal_gate" },
        citationIds: Array.from(cits),
      },
    };
  }

  if (art4aTriggers.length > 0) {
    cits.add("KLV_KOMM_P04_ART4A_EXCEPTIONS");
    return {
      coverage: "OKP_ONLY_WITH_DOCTOR_ORDER",
      reason: `Covered by OKP under KLV Art. 12a (franchise-exempt since 01.01.2026; 10% Selbstbehalt remains), BUT Art. 4a Abs. 1bis KLV requires a medical order (${art4aTriggers.join(", ")}).`,
      doctorTrigger: `Art. 4a Abs. 1bis KLV: ${art4aTriggers.join(", ")}`,
      citations: Array.from(cits),
      proofNode: {
        ruleId: "FEDERAL_ART4A_ABS1BIS_RX_REQUIRED",
        label: "Layer 3 — Art. 4a Abs. 1bis KLV Mandatory Medical Order",
        k3Value: "FALSE",
        inputsUsed: { triggers: art4aTriggers.join(", ") },
        citationIds: Array.from(cits),
      },
    };
  }

  // Pre-2027 (05.12.2026) vs Post-2027 (01.01.2027) Policy Time-Travel Toggle!
  if (!is2027) {
    const preNote = canton.pre2027ReimbursementNote ? ` (${canton.pre2027ReimbursementNote})` : "";
    return {
      coverage: "PRE_2027_RX_OR_SELF_PAY",
      reason: `On 05.12.2026 (pre-reform): OKP covers this vaccine under KLV Art. 12a (franchise-exempt since 01.01.2026; 10% Selbstbehalt) ONLY with a doctor's prescription or at a doctor's office — autonomous pharmacy OKP billing begins 01.01.2027!${preNote}`,
      doctorTrigger: null,
      citations: Array.from(cits),
      proofNode: {
        ruleId: "FEDERAL_PRE_2027_TIMELINE_GATE",
        label: "Layer 3 — Pre-2027 Regime (05.12.2026 vs 01.01.2027)",
        k3Value: "TRUE",
        inputsUsed: { policyEffectiveDate: facts.policyEffectiveDate, autonomousStarts: "2027-01-01" },
        formulaSteps: [
          "Franchise exemption (Art. 12a Abs. 4 KLV): ACTIVE since 01.01.2026 (10% Selbstbehalt remains)",
          "Autonomous pharmacy OKP billing (Art. 4a Abs. 1 Bst. e KLV): EFFECTIVE 01.01.2027",
          "Switch policy date toggle to 01.01.2027 to preview autonomous OKP billing",
        ],
        citationIds: Array.from(cits),
      },
    };
  }

  const woundNote = inp.isWoundTetanusCompletePriming
    ? " (Autonomous wound-tetanus carve-out applies under KLV-Komm26 p. 4 when >=3 lifetime doses are documented!)"
    : "";

  return {
    coverage: "OKP_FRANCHISE_FREE_10PCT_COPAY",
    reason: `Covered autonomously by OKP from 01.01.2027 (vaccine + administration + advice; franchise-exempt since 01.01.2026 — 10% Selbstbehalt still applies; SL-listed product required).${woundNote}`,
    doctorTrigger: null,
    citations: Array.from(cits),
    proofNode: {
      ruleId: inp.isWoundTetanusCompletePriming ? "FEDERAL_2027_WOUND_TETANUS_CARVEOUT" : "FEDERAL_2027_AUTONOMOUS_OKP",
      label: "Layer 3 — Federal 2027 Autonomous OKP Reimbursement",
      k3Value: "TRUE",
      inputsUsed: {
        policyEffectiveDate: "2027-01-01",
        franchiseExemptSince: "2026-01-01",
        selbstbehaltPct: 10,
      },
      citationIds: Array.from(cits),
    },
  };
}

function computePriorityRank(status: ClinicalStatus, perm: PharmacyPermission, conflicts: ConflictRecord[]): number {
  if (conflicts.length > 0) return 2;
  if (status === "DUE_NOW" || status === "BOOSTER_DUE" || status === "CATCH_UP_NEEDED") {
    return perm === "ALLOWED_TODAY" || perm === "FOLLOW_UP_ONLY_ALLOWED" ? 1 : 2;
  }
  if (status === "INFORMATION_MISSING") return 3;
  if (status === "TOO_EARLY") return 4;
  if (status === "UP_TO_DATE") return 5;
  return 6;
}

// ============================================================================
// 1. INFLUENZA (Seasonal Flu) — Traps 04, 07, 13
// ============================================================================
function evalInfluenza(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const doses = getActiveDoses(facts).filter((d) => d.vaccineId === "influenza");
  const lastDose = doses.at(-1);
  const seasonStartIso = getSeasonStartIso(facts.referenceDate, 9);
  const hasCurrentSeason = Boolean(lastDose?.dateIso && lastDose.dateIso >= seasonStartIso);
  const isRiskByAge = age !== null ? age >= 65 : null;
  const bmiRisk = facts.bmi !== null && facts.bmi !== undefined ? facts.bmi >= 40 : false;
  const ckdRisk = Boolean(facts.ckdStage && facts.ckdStage !== "none");
  const hasOrganOrImmuneRisk = Boolean(
    facts.chronicRiskFactor === true ||
      hasAnyImmunodeficiency(facts) ||
      ckdRisk ||
      bmiRisk ||
      facts.careHomeResident
  );

  const clinicalIndication = k3Or(
    k3FromBool(isRiskByAge, "age"),
    k3FromBool(facts.pregnant, "pregnant"),
    k3Lit(facts.postpartumWithin4Weeks ? "TRUE" : "FALSE"),
    k3FromBool(facts.chronicRiskFactor, "chronicRiskFactor"),
    k3FromBool(facts.immunodeficiency, "immunodeficiency"),
    k3Lit(hasOrganOrImmuneRisk || facts.cocooningInfantContact ? "TRUE" : "FALSE")
  );

  const okpIndicated = Boolean(
    (age !== null && age >= 65) ||
      facts.pregnant === true ||
      facts.postpartumWithin4Weeks ||
      hasOrganOrImmuneRisk
  );

  const cocoonOnly = Boolean(facts.cocooningInfantContact && !okpIndicated);
  const highDoseSlEligible = Boolean(
    (age !== null && age >= 75) || (age !== null && age >= 65 && hasOrganOrImmuneRisk)
  );

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  const actionNotes: string[] = [];
  const citations = ["IP26_P25_FLU", "KLV27_P06_FLU_HD"];

  if (hasCurrentSeason) {
    clinicalStatus = "UP_TO_DATE";
    clinicalReason = `Current-season influenza vaccine already received on ${lastDose!.dateIso}.`;
  } else if (clinicalIndication.value === "TRUE") {
    clinicalStatus = "DUE_NOW";
    clinicalReason = cocoonOnly
      ? "Clinically recommended for close contacts of infants/vulnerable persons (cocooning — IP26 p. 25), NOT covered by OKP."
      : facts.postpartumWithin4Weeks
        ? "Recommended and OKP-covered up to 4 weeks postpartum (non-pregnant status — KLV-Ref27 p. 7)."
        : age !== null && age >= 75
          ? "Annual seasonal influenza recommended for all adults >= 75 (high-dose vaccine preferred & SL-covered)."
          : "Annual seasonal influenza recommended for 2026/27 season based on age >= 65, pregnancy, or chronic risk.";
  } else if (clinicalIndication.value === "UNKNOWN") {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason = "Confirm age / risk factors to determine whether seasonal influenza is formally recommended or elective.";
  } else {
    clinicalStatus = "NOT_INDICATED";
    clinicalReason = "No formal BAG risk indication (healthy adult 16–64); available electively on patient request (self-pay).";
  }

  if (highDoseSlEligible) {
    actionNotes.push(
      "High-dose seasonal influenza vaccine is SL-reimbursed (eligible: >= 75y OR 65–74y with additional risk factor — KLV-Ref27 p. 6)."
    );
  } else if (facts.wantsHighDoseFlu) {
    actionNotes.push(
      "SL Reimbursement Limit: High-dose influenza vaccine is NOT SL-reimbursed for healthy adults 65–74y or <65y — standard-dose is OKP-covered or high-dose is self-pay."
    );
  }
  if (facts.breastfeeding) {
    citations.push("IP26_P35_PREG_BREAST");
    actionNotes.push("Breastfeeding: non-live seasonal influenza vaccine is safe during breastfeeding (IP26 p. 35).");
  }

  const isFollowUp = doses.length > 0 || Boolean(facts.isFollowUpDoseOverride?.influenza);
  const layer2 = evaluateLayer2Canton(facts, "influenza", { isFollowUpDose: isFollowUp });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: okpIndicated && !(facts.wantsHighDoseFlu && !highDoseSlEligible),
    recommendedButNotOkp: cocoonOnly || Boolean(facts.wantsHighDoseFlu && !highDoseSlEligible && okpIndicated),
    notOkpReason: cocoonOnly
      ? "Contact-Person Rule: Clinically recommended by BAG/EKIF to protect infants/vulnerable contacts, but contact-person vaccination is not covered by basic insurance (KLV-Ref27 p. 6)."
      : facts.wantsHighDoseFlu && !highDoseSlEligible
        ? "High-dose influenza SL rule: Basic insurance reimbursement applies only to age >= 75y or 65–74y with an additional risk factor."
        : "Elective vaccination for healthy adults 16–64 is self-pay (not covered by KLV Art. 12a).",
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "influenza");
  const prov = buildCantonProvenance(canton, rule, []);
  const allCits = Array.from(new Set([...citations, ...layer2.citations, ...layer3.citations]));

  return {
    vaccineId: "influenza",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    recommendedGenericClass: highDoseSlEligible
      ? "High-dose seasonal influenza vaccine (inactivated)"
      : "Seasonal influenza vaccine (inactivated)",
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts: clinicalIndication.missingFacts,
    citationIds: allCits,
    proofTree: {
      ruleId: "VAX_INFLUENZA_ROOT",
      label: "Seasonal Influenza — 3-Layer Evaluation",
      k3Value: clinicalIndication.value,
      inputsUsed: {
        age: age ?? null,
        lastDose: lastDose?.dateIso ?? "none",
        highDoseSlEligible,
        cocoonOnly,
      },
      formulaSteps: [
        `Reference date: ${facts.referenceDate} (flu season starts >= ${seasonStartIso})`,
        `Last documented seasonal flu dose: ${lastDose?.dateIso ?? "none"}`,
        `High-dose SL check (>=75 OR 65-74+risk): ${highDoseSlEligible ? "ELIGIBLE" : "STANDARD DOSE"}`,
      ],
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

// ============================================================================
// 2. COVID-19 — Traps 07, 15, AG SmPC Split
// ============================================================================
function evalCovid19(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const doses = getActiveDoses(facts).filter((d) => d.vaccineId === "covid19");
  const lastDose = doses.at(-1);
  const bmiRisk = facts.bmi !== null && facts.bmi !== undefined ? facts.bmi >= 35 : false;
  const ckdRisk = Boolean(facts.ckdStage && facts.ckdStage !== "none");
  const extraOrganRisk = Boolean(
    facts.trisomy21 || bmiRisk || ckdRisk || facts.aspleniaOrComplementDeficiency || facts.severeImmunodeficiency
  );

  const riskGroup = k3Or(
    k3FromBool(age !== null ? age >= 65 : null, "age"),
    k3FromBool(facts.pregnant, "pregnant"),
    k3FromBool(facts.chronicRiskFactor, "chronicRiskFactor"),
    k3FromBool(facts.immunodeficiency, "immunodeficiency"),
    k3Lit(extraOrganRisk ? "TRUE" : "FALSE")
  );

  const citations = ["IP26_P16_PCV_COVID", "IP26_P29_FLU_COVID", "KLV27_P17_COVID_OKP", "IP26_P35_PREG_BREAST"];
  const actionNotes: string[] = [];

  const seasonStartIso = getSeasonStartIso(facts.referenceDate, 9);
  const hasCurrentSeasonDose = Boolean(lastDose?.dateIso && lastDose.dateIso >= seasonStartIso);

  // 6-month interval floor from out-of-season dose OR last confirmed infection (Trap 15)
  const latestEventIso = [lastDose?.dateIso, facts.lastCovidInfectionDateIso]
    .filter((x): x is string => Boolean(x))
    .sort()
    .at(-1);
  const sixMonthsAfter = latestEventIso ? addMonthsIso(latestEventIso, 6) : null;
  const withinSixMonths = Boolean(sixMonthsAfter && facts.referenceDate < sixMonthsAfter);
  // 2nd trimester starts at >= 13+0 SSW (consistent across COVID-19 and dTpa; KLV-Ref27 p. 17: "ab dem 2. Trimenon")
  const firstTrimesterBlocked = Boolean(
    facts.pregnant === true &&
      facts.pregnancyWeeks !== null &&
      facts.pregnancyWeeks !== undefined &&
      facts.pregnancyWeeks < 13
  );

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  let nextDueDateIso: string | null = null;

  if (riskGroup.value === "TRUE") {
    if (hasCurrentSeasonDose) {
      clinicalStatus = "UP_TO_DATE";
      clinicalReason = `Autumn/Winter variant-adapted COVID-19 dose already received on ${lastDose!.dateIso}.`;
    } else if (firstTrimesterBlocked) {
      clinicalStatus = "TOO_EARLY";
      const weeksUntilT2 = Math.ceil(13 - (facts.pregnancyWeeks ?? 0));
      nextDueDateIso = addDaysIso(facts.referenceDate, Math.max(7, weeksUntilT2 * 7));
      clinicalReason =
        "Pregnancy COVID-19 recommendation and OKP coverage apply from the 2nd trimester (>= 13 weeks gestation — IP26 p. 32, KLV-Ref27 p. 17).";
    } else if (withinSixMonths && sixMonthsAfter) {
      clinicalStatus = "TOO_EARLY";
      nextDueDateIso = sixMonthsAfter;
      clinicalReason = `Minimum 6-month interval after last COVID-19 dose/infection (${latestEventIso}) not yet reached — earliest eligible date: ${sixMonthsAfter}.`;
    } else {
      clinicalStatus = "DUE_NOW";
      clinicalReason =
        "Recommended autumn/winter single dose (variant-adapted) for adults >= 65, pregnancy (>= 2nd trimester), Trisomy 21, or chronic risk (BMI >= 35 / organ risk).";
    }
  } else if (riskGroup.value === "UNKNOWN") {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason = "Confirm age and chronic risk factors to determine COVID-19 recommendation.";
  } else {
    clinicalStatus = "NOT_INDICATED";
    clinicalReason = "Not routinely recommended for healthy adults 16–64 without risk factors (IP26 p. 16).";
  }

  if (facts.severeImmunodeficiency) {
    actionNotes.push(
      "Severe immunodeficiency / HSCT: specialist schedule (e.g., 3+1 dosing post-HSCT) — coordinate with treating physician."
    );
  }

  const isFollowUp = doses.length > 0 || Boolean(facts.isFollowUpDoseOverride?.covid19);
  const layer2 = evaluateLayer2Canton(facts, "covid19", { isFollowUpDose: isFollowUp });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: riskGroup.value === "TRUE" && !firstTrimesterBlocked,
    notOkpReason: firstTrimesterBlocked
      ? "KLV-Ref27 p. 17 reimburses pregnancy COVID-19 strictly from the 2nd trimester (>= 13 SSW)."
      : "Healthy 16–64 without BAG risk indication: COVID-19 vaccination is NOT covered by OKP (self-pay).",
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "covid19");
  const prov = buildCantonProvenance(canton, rule, []);
  const allCits = Array.from(new Set([...citations, ...layer2.citations, ...layer3.citations]));

  return {
    vaccineId: "covid19",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    nextDueDateIso,
    recommendedGenericClass: "Variant-adapted COVID-19 vaccine (mRNA or protein subunit)",
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts: riskGroup.missingFacts,
    citationIds: allCits,
    eligibleForQrReminder:
      clinicalStatus === "TOO_EARLY" && nextDueDateIso
        ? { dueDateIso: nextDueDateIso, genericTitle: "COVID-19 Vaccine Dose" }
        : null,
    proofTree: {
      ruleId: "VAX_COVID19_ROOT",
      label: "COVID-19 — 3-Layer Evaluation",
      k3Value: riskGroup.value,
      inputsUsed: {
        age: age ?? null,
        lastDose: lastDose?.dateIso ?? "none",
        lastInfection: facts.lastCovidInfectionDateIso ?? "none",
        bmi: facts.bmi ?? null,
      },
      formulaSteps: [
        `Current-season threshold: >= ${seasonStartIso} (received: ${hasCurrentSeasonDose ? "YES" : "NO"})`,
        `Latest COVID-19 dose/infection: ${latestEventIso ?? "none"}`,
        sixMonthsAfter && !hasCurrentSeasonDose
          ? `6-month floor: ${sixMonthsAfter} vs ref ${facts.referenceDate}`
          : "No post-infection 6-month block",
      ],
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

// ============================================================================
// 3. TICK-BORNE ENCEPHALITIS (FSME / TBE) — Trap 12 (ONLY TI Non-Risk!)
// ============================================================================
function evalFsme(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const doses = getActiveDoses(facts).filter((d) => d.vaccineId === "fsme");
  const lastDose = doses.at(-1);
  const exposureList = facts.exposureCantons.length > 0 ? facts.exposureCantons : [facts.pharmacyCanton];
  // CRITICAL TRUTH: ONLY Ticino (TI) is outside the Swiss FSME risk zone (GE joined in 2024!)
  const hasSwissRiskExposure =
    !facts.zeroTickExposure && !facts.foreignTravelOnlyFsme && exposureList.some((c) => c !== "TI");
  const citations = ["IP26_P22_FSME_RISK", "KLV27_P14_FSME_OKP"];
  const actionNotes: string[] = [];

  if (facts.pharmacyCanton === "TI" && hasSwissRiskExposure) {
    actionNotes.push(
      `Two-Canton Tick Exposure: Pharmacy is in TI (non-risk), but patient travels/hikes in Swiss risk canton(s) [${exposureList.filter((c) => c !== "TI").join(", ")}] — clinically indicated and OKP-covered.`
    );
  }
  if (hasAnyImmunodeficiency(facts)) {
    actionNotes.push(
      "Immunodeficiency FSME Note (KLV-Ref27 p. 14): Optional 4th primary dose / serology check may be indicated — coordinate with physician."
    );
  }

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  let nextDueDateIso: string | null = null;
  let eligibleForQr: { dueDateIso: string; genericTitle: string } | null = null;
  let isFollowUp = doses.length > 0 || Boolean(facts.isFollowUpDoseOverride?.fsme);
  const missingFacts: string[] = [];

  const formulaSteps: string[] = [
    `Exposure cantons: ${exposureList.join(", ")} -> Swiss FSME risk zone (all CH except TI; GE is risk since 2024!): ${hasSwissRiskExposure ? "YES" : "NO"}`,
    `Documented FSME doses: ${doses.length}${lastDose?.dateIso ? ` (last: ${lastDose.dateIso})` : ""}`,
  ];

  // Detect rapid/express 3-dose schedule (Dose 1 -> Dose 3 < 120 days, e.g. 0-7-21d) requiring a 4th primary dose at 12–18m
  const isRapidThreeDose =
    doses.length === 3 &&
    Boolean(doses[0].dateIso && doses[2].dateIso && daysBetween(doses[0].dateIso, doses[2].dateIso) < 120);

  if (facts.foreignTravelOnlyFsme) {
    citations.push("KLV27_P20_EXCLUSIONS");
    clinicalStatus = "DUE_NOW";
    clinicalReason =
      "FSME indicated solely for foreign travel (zero Swiss risk-canton exposure) — excluded from OKP under Art. 12a Abs. 3 KLV (self-pay).";
  } else if (!hasSwissRiskExposure) {
    clinicalStatus = "NOT_INDICATED";
    clinicalReason = facts.zeroTickExposure
      ? "No outdoor tick exposure risk reported — FSME vaccination not indicated (IP26 p. 22)."
      : "Canton Ticino (TI) is the ONLY Swiss canton outside the BAG FSME risk zone (IP26 p. 22). Not indicated or OKP-covered unless patient visits another Swiss canton with outdoor tick exposure.";
  } else if (age === null && doses.length === 0) {
    clinicalStatus = "INFORMATION_MISSING";
    missingFacts.push("age");
    clinicalReason = "Confirm patient age and prior FSME vaccination history before starting primary series.";
  } else if (doses.length === 0) {
    clinicalStatus = "DUE_NOW";
    const targetD2 = addMonthsIso(facts.referenceDate, 1);
    eligibleForQr = { dueDateIso: targetD2, genericTitle: "FSME / Tick-Borne Encephalitis — Dose 2 of 3" };
    clinicalReason =
      "No FSME doses documented and patient is in a Swiss FSME risk canton — start 3-dose primary series (0, 1–3m, +5–12m).";
  } else if (doses.length === 1) {
    if (lastDose?.dateIso && daysBetween(lastDose.dateIso, facts.referenceDate) < 14) {
      const earliestD2 = addMonthsIso(lastDose.dateIso, 1);
      clinicalStatus = "TOO_EARLY";
      nextDueDateIso = earliestD2;
      eligibleForQr = { dueDateIso: earliestD2, genericTitle: "FSME / Tick-Borne Encephalitis — Dose 2 of 3" };
      clinicalReason = `FSME Dose 1 given recently (${lastDose.dateIso}) — standard Dose 2 interval is 1–3 months (due starting ${earliestD2}; min. 14d accelerated).`;
    } else {
      clinicalStatus = "CATCH_UP_NEEDED";
      clinicalReason = `Incomplete FSME primary series (1 of 3 doses documented; last: ${lastDose?.dateIso ?? "unknown"}) — give Dose 2 catch-up NOW. NEVER restart the primary series (IP26 p. 22)!`;
    }
  } else if (doses.length === 2) {
    const earliestD3 = lastDose?.dateIso ? addMonthsIso(lastDose.dateIso, 5) : null;
    if (earliestD3 && facts.referenceDate < earliestD3) {
      clinicalStatus = "TOO_EARLY";
      nextDueDateIso = earliestD3;
      eligibleForQr = { dueDateIso: earliestD3, genericTitle: "FSME / Tick-Borne Encephalitis — Dose 3 of 3" };
      clinicalReason = `FSME Dose 2 given on ${lastDose!.dateIso} — Dose 3 completes primary series >= 5–12 months later (due starting ${earliestD3}).`;
    } else {
      clinicalStatus = "CATCH_UP_NEEDED";
      clinicalReason = `Incomplete FSME primary series (2 of 3 doses documented; last: ${lastDose?.dateIso ?? "unknown"}) — give Dose 3 catch-up NOW. NEVER restart the primary series (IP26 p. 22)!`;
      formulaSteps.push("Incomplete primary (2/3) -> immediate catch-up Dose 3, never restart");
    }
  } else if (isRapidThreeDose && lastDose?.dateIso) {
    const d4Due = addMonthsIso(lastDose.dateIso, 12);
    formulaSteps.push(`Rapid 3-dose primary detected (D1->D3 < 120d) -> 4th primary dose required at 12–18m (${d4Due})`);
    if (facts.referenceDate < d4Due) {
      clinicalStatus = "TOO_EARLY";
      nextDueDateIso = d4Due;
      eligibleForQr = { dueDateIso: d4Due, genericTitle: "FSME Rapid Schedule — Dose 4 Primary Completion" };
      clinicalReason = `Rapid FSME schedule (3 doses within <4 months) requires a 4th primary dose at 12–18 months (due ${d4Due}) before switching to the 10-year Swiss booster.`;
    } else {
      clinicalStatus = "CATCH_UP_NEEDED";
      clinicalReason = `Rapid FSME schedule detected (${doses[0].dateIso} to ${lastDose.dateIso}) — 4th primary dose DUE NOW (due since ${d4Due}) before 10-year booster cadence.`;
    }
  } else {
    // 3+ standard doses (or 4+ rapid doses) -> Swiss 10-year booster cadence at ALL ages (never 3–5y SmPC!)
    if (!lastDose?.dateIso) {
      clinicalStatus = "INFORMATION_MISSING";
      clinicalReason = "Last FSME dose date is illegible/missing — verify date before deciding 10-year booster.";
    } else {
      const nextBooster = addYearsIso(lastDose.dateIso, 10);
      formulaSteps.push(`Swiss 10-year booster rule (IP26 p. 22): ${lastDose.dateIso} + 10y = ${nextBooster}`);
      if (facts.referenceDate >= nextBooster) {
        clinicalStatus = "BOOSTER_DUE";
        clinicalReason = `10-year Swiss FSME booster OVERDUE (last dose ${lastDose.dateIso}; due since ${nextBooster}). Give 1 single booster — never restart!`;
      } else {
        clinicalStatus = "UP_TO_DATE";
        nextDueDateIso = nextBooster;
        clinicalReason = `FSME up to date under Swiss 10-year booster rule (next booster due ${nextBooster}; brand interchange is valid).`;
      }
    }
  }

  const layer2 = evaluateLayer2Canton(facts, "fsme", { isFollowUpDose: isFollowUp });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: hasSwissRiskExposure && !facts.foreignTravelOnlyFsme,
    notOkpReason: facts.foreignTravelOnlyFsme
      ? "Foreign-travel-only FSME without Swiss risk-canton exposure is excluded from OKP (Art. 12a Abs. 3 KLV)."
      : "Residence and exposure strictly within Canton Ticino (TI, outside Swiss FSME risk zone): NOT covered by OKP (KLV-Ref27 p. 14).",
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "fsme");
  const prov = buildCantonProvenance(canton, rule, []);
  const allCits = Array.from(new Set([...citations, ...layer2.citations, ...layer3.citations]));

  return {
    vaccineId: "fsme",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    nextDueDateIso,
    recommendedGenericClass: "Inactivated FSME / tick-borne encephalitis vaccine",
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts,
    citationIds: allCits,
    eligibleForQrReminder: eligibleForQr,
    proofTree: {
      ruleId: "VAX_FSME_ROOT",
      label: "FSME / TBE — 3-Layer Evaluation",
      k3Value: clinicalStatus === "INFORMATION_MISSING" ? "UNKNOWN" : hasSwissRiskExposure ? "TRUE" : "FALSE",
      inputsUsed: {
        pharmacyCanton: facts.pharmacyCanton,
        exposureCantons: exposureList.join(","),
        doseCount: doses.length,
        lastDose: lastDose?.dateIso ?? "none",
      },
      formulaSteps,
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

// ============================================================================
// 4. HERPES ZOSTER (Shingles) — Trap 10, NE Age>=65, GR Immunocompetent, VD Follow-Up
// ============================================================================
function evalHerpesZoster(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const allHzDoses = getActiveDoses(facts).filter((d) => d.vaccineId === "herpes_zoster");
  const rzvDoses = allHzDoses.filter((d) => hasToken(d, "HZ_RZV"));
  const zvlDoses = allHzDoses.filter((d) => hasToken(d, "HZ_ZVL"));
  const ambiguousHz = allHzDoses.some((d) => d.subtypeAmbiguous);

  const citations = ["IP26_P15_DT_AGE_LAST", "IP26_P24_HZ_TIERS", "KLV27_P19_HZ_OKP"];
  const actionNotes: string[] = [];

  // 3 Swiss clinical/OKP tiers (IP26 p. 24 & KLV-Ref27 p. 19: Dialysis/ESRD & cellular/autoimmune qualify at >=50, NOT CKD Stage 4 alone!)
  const hasTier50Comorbidity = Boolean(
    facts.immunodeficiency === true ||
      facts.autoimmuneDisease === true ||
      facts.ckdStage === "dialysis" ||
      facts.aspleniaOrComplementDeficiency
  );
  const tier65Healthy = age !== null && age >= 65;
  const tier50Risk = age !== null && age >= 50 && hasTier50Comorbidity;
  const tier18SevereId = age !== null && age >= 18 && Boolean(facts.severeImmunodeficiency);

  if (age !== null && age >= 50 && age < 65 && facts.ckdStage === "stage_4_5" && !hasTier50Comorbidity) {
    actionNotes.push(
      "Renal Coverage Rule: At age 50–64, Herpes Zoster OKP coverage applies to dialysis / end-stage renal disease, not non-dialysis CKD Stage 4 alone (IP26 p. 24, KLV-Ref27 p. 19)."
    );
  }

  const indicatedExpr = k3Or(
    k3FromBool(age !== null ? age >= 65 : null, "age"),
    k3And(
      k3FromBool(age !== null ? age >= 50 : null, "age"),
      hasTier50Comorbidity ? k3Lit("TRUE") : k3FromBool(facts.immunodeficiency, "immunodeficiency")
    ),
    k3Lit(tier18SevereId ? "TRUE" : "FALSE")
  );
  const okpCovered = tier65Healthy || tier50Risk || tier18SevereId;
  const healthy50to64 = age !== null && age >= 50 && age < 65 && !hasTier50Comorbidity && !facts.severeImmunodeficiency;

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  let nextDueDateIso: string | null = null;
  let eligibleForQr: { dueDateIso: string; genericTitle: string } | null = null;
  const formulaSteps: string[] = [
    `Patient age: ${age ?? "unknown"}; RZV doses: ${rzvDoses.length}; legacy ZVL doses: ${zvlDoses.length}`,
  ];

  const isFollowUp = rzvDoses.length >= 1 || Boolean(facts.isFollowUpDoseOverride?.herpes_zoster);

  if (facts.activeShinglesRash) {
    clinicalStatus = "TOO_EARLY";
    clinicalReason =
      "Active acute Herpes Zoster episode: defer adjuvanted recombinant subunit vaccination until skin lesions have completely crusted and healed (IP26 p. 24).";
  } else if (ambiguousHz) {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason =
      "Herpes Zoster entry lacks vaccine type (recombinant subunit RZV vs legacy live ZVL) — verify before concluding protection (Subtype Guard).";
  } else if (rzvDoses.length >= 2) {
    clinicalStatus = "UP_TO_DATE";
    clinicalReason = `2-dose adjuvanted recombinant Herpes Zoster series COMPLETE (${rzvDoses[0].dateIso} & ${rzvDoses[1].dateIso}). No booster currently recommended.`;
  } else if (rzvDoses.length === 1) {
    const d1 = rzvDoses[0].dateIso;
    if (!d1) {
      clinicalStatus = "INFORMATION_MISSING";
      clinicalReason = "Dose 1 date missing — confirm date to calculate 2–6 month Dose 2 window.";
    } else {
      const minMonths = tier18SevereId ? 1 : 2;
      const earliestD2 = addMonthsIso(d1, minMonths);
      const elapsedDays = daysBetween(d1, facts.referenceDate);
      const daysUntil = daysBetween(facts.referenceDate, earliestD2);
      formulaSteps.push(`Dose 1: ${d1} -> ${elapsedDays} days elapsed by ${facts.referenceDate}`);
      formulaSteps.push(`Required interval (${tier18SevereId ? "severe ID: min 1m" : "standard: 2–6m"}): earliest Dose 2 = ${earliestD2}`);
      if (facts.referenceDate < earliestD2) {
        clinicalStatus = "TOO_EARLY";
        nextDueDateIso = earliestD2;
        eligibleForQr = { dueDateIso: earliestD2, genericTitle: "Herpes Zoster Vaccine — Dose 2 of 2" };
        clinicalReason = `Dose 1 given on ${d1} (${elapsedDays} days ago) — ${daysUntil} days TOO EARLY for Dose 2 (standard 2–6 month interval; due starting ${earliestD2}).`;
      } else {
        clinicalStatus = "DUE_NOW";
        clinicalReason = `Dose 2 of 2 is DUE NOW (Dose 1 on ${d1}; >= ${minMonths} months elapsed).`;
      }
    }
  } else if (indicatedExpr.value === "TRUE") {
    // Check legacy ZVL >= 2 month washout (Trap 10)
    const lastZvl = zvlDoses.at(-1);
    if (lastZvl?.dateIso) {
      const minAfterZvl = addMonthsIso(lastZvl.dateIso, 2);
      actionNotes.push(
        `Prior Live Zoster Vaccine (${lastZvl.dateIso}): Does NOT count as up to date — full 2-dose recombinant subunit series is still required >= 2 months later (IP26 p. 15).`
      );
      if (facts.referenceDate < minAfterZvl) {
        clinicalStatus = "TOO_EARLY";
        nextDueDateIso = minAfterZvl;
        eligibleForQr = { dueDateIso: minAfterZvl, genericTitle: "Herpes Zoster Recombinant Dose 1 of 2" };
        clinicalReason = `Wait at least 2 months after prior live Zoster dose (${lastZvl.dateIso}) -> eligible starting ${minAfterZvl}.`;
      } else {
        clinicalStatus = "DUE_NOW";
        eligibleForQr = {
          dueDateIso: addMonthsIso(facts.referenceDate, tier18SevereId ? 1 : 2),
          genericTitle: "Herpes Zoster Vaccine — Dose 2 of 2",
        };
        clinicalReason = "2-dose adjuvanted recombinant Herpes Zoster series DUE NOW (prior live Zoster does NOT replace RZV).";
      }
    } else {
      clinicalStatus = "DUE_NOW";
      eligibleForQr = {
        dueDateIso: addMonthsIso(facts.referenceDate, tier18SevereId ? 1 : 2),
        genericTitle: "Herpes Zoster Vaccine — Dose 2 of 2",
      };
      clinicalReason = tier65Healthy
        ? "Recommended as complementary vaccination for all adults >= 65 (2-dose adjuvanted recombinant subunit series, 0 & 2–6 months)."
        : "Recommended for risk/immunocompromised adult (2-dose adjuvanted recombinant subunit series — doctor's order required).";
    }
  } else if (indicatedExpr.value === "UNKNOWN") {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason =
      "Confirm age and immunodeficiency status to check Herpes Zoster eligibility (healthy >= 65, risk/ID >= 50, severe ID >= 18).";
  } else {
    clinicalStatus = "NOT_INDICATED";
    clinicalReason = healthy50to64
      ? "Not routinely required for healthy adults aged 50–64 — available optionally on customer request as self-pay (routine recommendation starts at age 65)."
      : "Not routinely required for healthy adults under 65 without qualifying risk or immunodeficiency.";
  }

  const requires50to64Rx =
    (tier50Risk || tier18SevereId) && !tier65Healthy
      ? "Herpes Zoster <65 risk tier (cellular immunodeficiency / autoimmune / dialysis) requires a medical order under Art. 4a Abs. 1bis KLV."
      : null;

  const layer2 = evaluateLayer2Canton(facts, "herpes_zoster", {
    isFollowUpDose: isFollowUp,
    requiresMedicalEvaluationReason: facts.activeShinglesRash
      ? "Active unhealed Herpes Zoster rash — defer until healed."
      : null,
  });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: okpCovered,
    requiresDoctorForOkpReason: requires50to64Rx,
    notOkpReason: healthy50to64
      ? "Ages 50–64 (healthy): Self-pay on request. Basic insurance (OKP) covers Shingles starting at age 65 (healthy), age 50 (immunodeficiency / autoimmune / dialysis), or age 18 (severe immunodeficiency)."
      : "Not covered by OKP under KLV Art. 12a for this age/risk group.",
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "herpes_zoster");
  const prov = buildCantonProvenance(canton, rule, []);
  const allCits = Array.from(
    new Set([...citations, ...layer2.citations, ...layer3.citations, ...prov.conflicts.flatMap((c) => c.citationIds)])
  );

  return {
    vaccineId: "herpes_zoster",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    nextDueDateIso,
    recommendedGenericClass: "Adjuvanted recombinant Herpes Zoster subunit vaccine (2-dose series)",
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts: indicatedExpr.missingFacts,
    citationIds: allCits,
    eligibleForQrReminder: eligibleForQr,
    proofTree: {
      ruleId: "VAX_HERPES_ZOSTER_ROOT",
      label: "Herpes Zoster (Shingles) — 3-Layer Evaluation",
      k3Value: indicatedExpr.value,
      inputsUsed: {
        age: age ?? null,
        rzvCount: rzvDoses.length,
        zvlCount: zvlDoses.length,
        immunodeficiency: facts.immunodeficiency,
        isFollowUp,
      },
      formulaSteps,
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

// ============================================================================
// 5. dTpa (± Polio) — Traps 04, 08, 09, FR/VD No-IPV, GL Ban
// ============================================================================
function evalDtpa(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const rawDoses = getActiveDoses(facts).filter((d) => d.vaccineId === "dtpa");
  // Support manual counter-bar lastDtpaDateIso when no booklet doses exist
  const doses: NormalizedDose[] =
    rawDoses.length === 0 && facts.lastDtpaDateIso
      ? [
          {
            id: "manual-counter-dtpa-1",
            dateIso: "1990-01-01",
            dateRaw: "1990",
            datePrecision: "year",
            tokens: ["D", "T"],
            vaccineId: "dtpa",
            isLive: false,
            rawLabelReadOnly: "Childhood priming (assumed with manual last booster)",
            entryProvenance: "verified_stamped",
            legibility: "clear",
            isCrossedOut: false,
            isPassiveIg: false,
            subtypeAmbiguous: false,
            frDtpPertussisUnknown: false,
            needsPharmacistVerification: false,
            pharmacistConfirmed: true,
            guardWarnings: [],
          },
          {
            id: "manual-counter-dtpa-2",
            dateIso: "1990-06-01",
            dateRaw: "1990",
            datePrecision: "year",
            tokens: ["D", "T"],
            vaccineId: "dtpa",
            isLive: false,
            rawLabelReadOnly: "Childhood priming (assumed with manual last booster)",
            entryProvenance: "verified_stamped",
            legibility: "clear",
            isCrossedOut: false,
            isPassiveIg: false,
            subtypeAmbiguous: false,
            frDtpPertussisUnknown: false,
            needsPharmacistVerification: false,
            pharmacistConfirmed: true,
            guardWarnings: [],
          },
          {
            id: "manual-counter-dtpa-last",
            dateIso: facts.lastDtpaDateIso,
            dateRaw: facts.lastDtpaDateIso,
            datePrecision: "day",
            tokens: ["D", "T", "PA"],
            vaccineId: "dtpa",
            isLive: false,
            rawLabelReadOnly: "Counter-reported last dT/dTpa booster",
            entryProvenance: "verified_stamped",
            legibility: "clear",
            isCrossedOut: false,
            isPassiveIg: false,
            subtypeAmbiguous: false,
            frDtpPertussisUnknown: false,
            needsPharmacistVerification: false,
            pharmacistConfirmed: true,
            guardWarnings: [],
          },
        ]
      : rawDoses;

  const dtDoses = doses.filter((d) => hasToken(d, "T", "D"));
  const paDoses = doses.filter((d) => hasToken(d, "PA"));
  const ipvDoses = doses.filter((d) => hasToken(d, "IPV"));
  const lastDt = dtDoses.at(-1);
  const lastPa = paDoses.at(-1);
  const hasFrDtpAmbiguity = doses.some((d) => d.frDtpPertussisUnknown);
  const hasVerbalPriming = dtDoses.some((d) => d.entryProvenance === "patient_reported_lt_pat");

  const citations = [
    "IP26_P14_DTPA_ADULT",
    "IP26_P15_DT_AGE_LAST",
    "IP26_P07_DT_STOCKOUT",
    "KLV27_P05_DTPA_COCOON",
  ];
  const actionNotes: string[] = [
    "Swiss Pure-dT Stockout Rule (IP26 p. 7 Fn. 13): While monovalent/bivalent pure dT is out of stock in Switzerland, substitute with dTpa (never use dTpa-IPV in FR or VD!).",
  ];
  const formulaSteps: string[] = [
    `Documented tetanus-containing doses: ${dtDoses.length} (pertussis doses: ${paDoses.length}; polio doses: ${ipvDoses.length})`,
  ];

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  let nextDueDateIso: string | null = null;
  let klvCovered = true;
  let recommendedButNotOkp = false;
  let notOkpReason: string | undefined;
  let isBasicCatchUp = false;
  let isWoundCompleteCarveOut = false;
  let uvgPriority = false;
  let woundPhysicianGateReason: string | null = null;

  const isFollowUp = dtDoses.length >= 1 || Boolean(facts.isFollowUpDoseOverride?.dtpa);

  // Trap 09: Wound Tetanus & UVG Priority — Exact IP26 p. 42 Tabelle 10!
  if (facts.woundInjury) {
    citations.push("IP26_P42_WOUND_TAB10", "IP26_P21_DT_TAB4", "KLV_KOMM_P04_ART4A_EXCEPTIONS", "KLV27_P20_EXCLUSIONS");
    uvgPriority = true;
    const isImmunocompetent26to64 =
      age !== null && age >= 26 && age <= 64 && !hasAnyImmunodeficiency(facts);
    const thresholdYears = isImmunocompetent26to64
      ? facts.dirtyWound
        ? 10
        : 20
      : facts.dirtyWound
        ? 5
        : 10;
    const yearsSince = lastDt?.dateIso ? daysBetween(lastDt.dateIso, facts.referenceDate) / 365.25 : 99;
    formulaSteps.push(
      `IP26 p. 42 Tab. 10 Wound Cutoff (${isImmunocompetent26to64 ? "26–64 immunocompetent" : "<26, >=65, or immunodeficient"}, ${facts.dirtyWound ? "dirty/deep" : "clean superficial"}): >= ${thresholdYears}y (elapsed: ${Math.round(yearsSince * 10) / 10}y)`
    );

    if (facts.dirtyWound && (facts.immunodeficiency === true || facts.severeImmunodeficiency)) {
      clinicalStatus = "BOOSTER_DUE";
      isBasicCatchUp = true;
      woundPhysicianGateReason =
        "Dirty wound with significant immunodeficiency / immunosuppression requires physician evaluation + Tetanus Immunoglobulin (Anti-T-IgG) regardless of prior dose count (IP26 p. 42 Tab. 10).";
      clinicalReason = woundPhysicianGateReason;
    } else if (dtDoses.length < 3 || facts.hasVaccinationRecord === false) {
      clinicalStatus = "CATCH_UP_NEEDED";
      isBasicCatchUp = true;
      woundPhysicianGateReason = `Wound Tetanus (<3 verified lifetime doses or unknown record): requires physician evaluation${facts.dirtyWound ? " + Tetanus Immunoglobulin (Anti-T-IgG)" : ""} + basic catch-up (IP26 p. 42 Tab. 10).`;
      clinicalReason = woundPhysicianGateReason;
    } else if (yearsSince >= thresholdYears) {
      clinicalStatus = "BOOSTER_DUE";
      isWoundCompleteCarveOut = true;
      clinicalReason = `Wound Tetanus Booster DUE NOW (>=3 documented doses; ${Math.floor(yearsSince)}y since last dose meets >=${thresholdYears}y ${facts.dirtyWound ? "dirty" : "clean"}-wound Tab. 10 cutoff). Autonomous pharmacy carve-out applies (KLV-Komm26 p. 4); UVG/MV has payer priority over OKP!`;
    } else {
      clinicalStatus = "UP_TO_DATE";
      nextDueDateIso = lastDt?.dateIso ? addYearsIso(lastDt.dateIso, thresholdYears) : null;
      clinicalReason = `Wound tetanus protected under IP26 p. 42 Tab. 10 (>=3 documented doses; last dose ${lastDt?.dateIso} is within <${thresholdYears}y ${facts.dirtyWound ? "dirty" : "clean"}-wound window for age ${age ?? "?"}).`;
    }
  } else if (facts.pregnant === true) {
    citations.push("IP26_P35_PREG_BREAST");
    // Only count a dTpa dose given during THIS pregnancy (>= 13 SSW window, or within last 150 days if SSW unknown)
    const maxDaysAgoThisPreg =
      facts.pregnancyWeeks !== null && facts.pregnancyWeeks !== undefined
        ? Math.max(14, (facts.pregnancyWeeks - 12) * 7)
        : 150;
    const recentPaThisPreg = paDoses.some(
      (d) => d.dateIso && daysBetween(d.dateIso, facts.referenceDate) <= maxDaysAgoThisPreg
    );
    if (recentPaThisPreg) {
      clinicalStatus = "UP_TO_DATE";
      clinicalReason = "Maternal pertussis (dTpa) already given during this pregnancy.";
    } else if (facts.pregnancyWeeks !== null && facts.pregnancyWeeks !== undefined && facts.pregnancyWeeks < 13) {
      clinicalStatus = "TOO_EARLY";
      clinicalReason =
        "Maternal dTpa is recommended in EVERY pregnancy starting in the 2nd trimester (ideally SSW 13–26 — IP26 p. 32/35).";
    } else {
      clinicalStatus = "DUE_NOW";
      clinicalReason =
        "Maternal pertussis (dTpa) recommended in EVERY pregnancy (2nd/3rd trimester, min. 4w after last tetanus shot — IP26 p. 32/35).";
    }
  } else if (facts.hasVaccinationRecord === false) {
    citations.push("KLV_KOMM_P04_ART4A_EXCEPTIONS");
    clinicalStatus = "INFORMATION_MISSING";
    isBasicCatchUp = true;
    clinicalReason =
      "Unknown dT/dTpa vaccination status without record — doctor consultation required under Art. 4a Abs. 1bis KLV.";
  } else if (dtDoses.length === 0 && facts.doses.length > 0) {
    clinicalStatus = "CATCH_UP_NEEDED";
    isBasicCatchUp = true;
    clinicalReason =
      "No documented tetanus/diphtheria doses — 3-dose basic catch-up (0, 2, 8m) requires a medical order under Art. 4a Abs. 1bis KLV.";
  } else if (dtDoses.length > 0 && dtDoses.length < 3 && !hasVerbalPriming) {
    clinicalStatus = "CATCH_UP_NEEDED";
    isBasicCatchUp = true;
    clinicalReason = `Incomplete adult dT/dTpa primary series (${dtDoses.length} of 3 doses documented) — basic primary completion (0, 2, 8m) requires a medical order under Art. 4a Abs. 1bis KLV (IP26 p. 21 Tab. 4).`;
  } else if (lastDt?.dateIso) {
    // EXACT TRAP 08: Age-at-last-shot rule (IP26 pp. 14–15, 21 Tab. 4)!
    const ageAtLast = facts.dobIso
      ? ageAtDate(facts.dobIso, lastDt.dateIso)
      : age !== null
        ? Math.max(0, Math.floor(age - daysBetween(lastDt.dateIso, facts.referenceDate) / 365.25))
        : null;

    let cadenceYears = 20;
    if (ageAtLast !== null && ageAtLast < 25) cadenceYears = 10;
    else if (hasAnyImmunodeficiency(facts)) cadenceYears = 10;
    else if (ageAtLast !== null && ageAtLast >= 65) cadenceYears = 10;
    else cadenceYears = 20;

    const nextDue = addYearsIso(lastDt.dateIso, cadenceYears);
    const elapsedYears = Math.round((daysBetween(lastDt.dateIso, facts.referenceDate) / 365.25) * 10) / 10;
    const yearsSincePa = lastPa?.dateIso ? daysBetween(lastPa.dateIso, facts.referenceDate) / 365.25 : 99;
    const daysSinceLastT = daysBetween(lastDt.dateIso, facts.referenceDate);
    const hadAdultPa = paDoses.some((d) => {
      if (!d.dateIso) return false;
      const a = facts.dobIso
        ? ageAtDate(facts.dobIso, d.dateIso)
        : age !== null
          ? age - daysBetween(d.dateIso, facts.referenceDate) / 365.25
          : 0;
      return a >= 16;
    });

    formulaSteps.push(`Last dT/dTpa dose: ${lastDt.dateIso} (${elapsedYears}y ago; age at last shot: ${ageAtLast ?? "unknown"})`);
    formulaSteps.push(
      `Age-at-last-shot rule (IP26 p. 15): ${ageAtLast !== null && ageAtLast >= 25 && ageAtLast < 65 && !hasAnyImmunodeficiency(facts) ? "25–64 immunocompetent -> +20y" : "<25 or >=65 or ID -> +10y"} = ${nextDue}`
    );

    if (age !== null && age >= 65 && ageAtLast !== null && ageAtLast < 65 && elapsedYears >= 10 && facts.referenceDate < nextDue) {
      actionNotes.push(
        `Age-at-Last-Shot Rule: Last dose (${lastDt.dateIso}) was given at age ${ageAtLast} (<65), so literal +20y schedule = ${nextDue}. Because patient is now ${age} (>=65) and ${elapsedYears}y have elapsed${hasVerbalPriming ? " (and 1968 priming is unverified 'lt. Pat.')" : ""}, verify complete childhood priming.`
      );
    }

    // Age-25 1x adult Pertussis booster (<26y OKP catch-up!)
    if (age === 25 && !hadAdultPa && daysSinceLastT >= 730) {
      clinicalStatus = "BOOSTER_DUE";
      klvCovered = true;
      clinicalReason =
        "1x adult Pertussis (dTpa) booster recommended at age 25 (OKP catch-up coverage ends the day before the 26th birthday — IP26 p. 14, KLV-Ref27 p. 5).";
    } else if (facts.cocooningInfantContact && facts.referenceDate < nextDue) {
      if (yearsSincePa < 10 && lastPa?.dateIso) {
        clinicalStatus = "UP_TO_DATE";
        nextDueDateIso = addYearsIso(lastPa.dateIso, 10);
        clinicalReason = `Pertussis cocooning ALREADY PROTECTED: last pertussis-containing dose (${lastPa.dateIso}) was <10 years ago (next cocooning check ${nextDueDateIso} — IP26 p. 26).`;
      } else if (daysSinceLastT < 28) {
        clinicalStatus = "TOO_EARLY";
        nextDueDateIso = addDaysIso(lastDt.dateIso, 28);
        clinicalReason = `Wait minimum 4 weeks after recent tetanus dose (${lastDt.dateIso}) before pertussis cocooning dose (${nextDueDateIso}).`;
      } else {
        clinicalStatus = "DUE_NOW";
        const coveredUnder26 = age !== null && age <= 25 && !hadAdultPa;
        klvCovered = coveredUnder26;
        recommendedButNotOkp = !coveredUnder26;
        notOkpReason = coveredUnder26
          ? undefined
          : "Infant-Contact Rule: Pertussis booster is clinically recommended for regular contacts of infants <6m (last pertussis >=10y), but excluded from basic insurance (KLV-Ref27 p. 5).";
        clinicalReason = coveredUnder26
          ? "Pertussis cocooning DUE NOW and OKP-covered under <26y young-adult catch-up rule (KLV-Ref27 p. 5)."
          : "Pertussis booster recommended for regular infant contact (cocooning, >=10y since last pertussis — IP26 p. 14/26), NOT covered by OKP.";
      }
    } else if (facts.referenceDate >= nextDue) {
      clinicalStatus = "BOOSTER_DUE";
      clinicalReason = `dT / dTpa booster OVERDUE since ${nextDue} (last dose ${lastDt.dateIso}, ${elapsedYears} years ago).`;
    } else {
      clinicalStatus = "UP_TO_DATE";
      nextDueDateIso = nextDue;
      clinicalReason = `Diphtheria/Tetanus up to date under Swiss age-at-last-shot rule (last dose ${lastDt.dateIso} at age ${ageAtLast ?? "?"}; next booster due ${nextDue}).`;
    }

    if (ipvDoses.length === 0 && dtDoses.length > 0) {
      actionNotes.push(
        "0 Polio (IPV) doses documented in booklet — check Polio primary vaccination history (remember: FR & VD pharmacies cannot administer IPV combinations!)."
      );
    }
    if (hasVerbalPriming) {
      actionNotes.push("Unverified priming ('lt. Pat.'): 1968 entry has no stamp/signature — confirm full 3-dose childhood priming.");
    }
  } else {
    // Counter question with no booklet rows provided
    if (facts.cocooningInfantContact) {
      clinicalStatus = "DUE_NOW";
      const coveredUnder26 = age !== null && age <= 25;
      klvCovered = coveredUnder26;
      recommendedButNotOkp = !coveredUnder26;
      notOkpReason = coveredUnder26
        ? undefined
        : "Infant-Contact Rule: Clinically recommended for regular contacts of infants <6m, but excluded from basic insurance (KLV-Ref27 p. 5).";
      clinicalReason = "Pertussis cocooning recommended for regular contacts of infants <6 months (if last pertussis >=10y) — verify last pertussis date.";
    } else if (age !== null && (age === 25 || age === 45 || age >= 65)) {
      clinicalStatus = "BOOSTER_DUE";
      clinicalReason = `Routine Swiss dT/dTpa milestone age (${age}) — verify last booster date (25/45/65/+10y cadence; pertussis catch-up OKP ends day before 26th birthday).`;
    } else {
      clinicalStatus = "INFORMATION_MISSING";
      clinicalReason =
        "Enter date of last tetanus/diphtheria dose (age-at-last-shot determines 10y vs 20y booster cadence — IP26 p. 15).";
    }
  }

  if (hasFrDtpAmbiguity) {
    actionNotes.push(
      "Francophone 'DTP' Guard: FR 'DTP' means Diphtérie-Tétanos-Polio (NO Pertussis) — Pertussis history remains UNKNOWN."
    );
  }

  const layer2 = evaluateLayer2Canton(facts, "dtpa", {
    isFollowUpDose: isFollowUp,
    usesPolioCombo: Boolean(facts.wantsPolioCombination),
    requiresMedicalEvaluationReason:
      woundPhysicianGateReason ??
      (isBasicCatchUp
        ? "Incomplete or undocumented primary dT/Polio immunization requires physician evaluation under Art. 4a Abs. 1bis KLV."
        : null),
  });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: klvCovered,
    recommendedButNotOkp,
    notOkpReason,
    uvgPriority,
    isBasicDtpaCatchUp: isBasicCatchUp,
    isWoundTetanusCompletePriming: isWoundCompleteCarveOut,
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "dtpa");
  const prov = buildCantonProvenance(canton, rule, []);
  const allCits = Array.from(new Set([...citations, ...layer2.citations, ...layer3.citations]));

  return {
    vaccineId: "dtpa",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    nextDueDateIso,
    recommendedGenericClass:
      rule.allowsPolioCombination === false
        ? "Adult dTpa booster (WITHOUT Polio/IPV — cantonal rule)"
        : facts.wantsPolioCombination
          ? "Adult dTpa-IPV combination booster"
          : "Adult dTpa booster (or dTpa-IPV if Polio indicated)",
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts:
      clinicalStatus === "INFORMATION_MISSING"
        ? age === null
          ? ["age", "lastDtpaDate"]
          : ["lastDtpaDate"]
        : [],
    citationIds: allCits,
    proofTree: {
      ruleId: "VAX_DTPA_ROOT",
      label: "dTpa (± Polio) — 3-Layer Evaluation",
      k3Value: clinicalStatus === "INFORMATION_MISSING" ? "UNKNOWN" : "TRUE",
      inputsUsed: {
        age: age ?? null,
        dtDoseCount: dtDoses.length,
        lastDt: lastDt?.dateIso ?? "none",
        wantsPolio: Boolean(facts.wantsPolioCombination),
        woundInjury: Boolean(facts.woundInjury),
      },
      formulaSteps,
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

// ============================================================================
// 6. PNEUMOCOCCAL (PCV) — Traps 05, 06, 07, NE Conflict, PPV23, Post-PCV15
// ============================================================================
function evalPneumococcal(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const doses = getActiveDoses(facts).filter((d) => d.vaccineId === "pneumococcal");
  const hasPcv20or21 = doses.some((d) => hasToken(d, "PCV20", "PCV21"));
  const pcv15Dose = doses.find((d) => hasToken(d, "PCV15"));
  const pcv13Dose = doses.find((d) => hasToken(d, "PCV13"));
  const ppv23Dose = doses.find((d) => hasToken(d, "PPV23"));
  const ambiguousPneumo = doses.some((d) => d.subtypeAmbiguous);

  const citations = ["IP26_P16_PCV_COVID", "IP26_P27_PCV_RISK", "IP26_P28_PCV_MATRIX", "KLV27_P10_PCV_SL"];
  const actionNotes: string[] = [];
  const federalConflicts: ConflictRecord[] = [];
  const formulaSteps: string[] = [
    `Patient age: ${age ?? "unknown"}; prior pneumococcal tokens: ${doses.flatMap((d) => d.tokens).join(", ") || "none"}`,
  ];

  // Trap 07: CKD Stage 3 (KLV-Ref27 p. 11) vs Stage 4-5 (IP26 p. 27) conflict (adult >=18)!
  if (facts.ckdStage === "stage_3" && (age === null || age >= 18)) {
    citations.push("KLV27_P11_PCV_CKD3");
    federalConflicts.push({
      id: "CONFLICT_PCV_CKD_STAGE3_VS_4",
      scope: "impfplan_vs_klv",
      titleKey: "Pneumococcal CKD Threshold Conflict (Impfplan Stage 4 vs KLV Stage 3)",
      governingRuleSummary:
        "Clinical plan (IP26 p. 27) lists CKD Stage 4–5 (eGFR <30), whereas KLV-Ref27 p. 11 already grants OKP coverage from CKD Stage 3. Refer to treating physician for individualized decision.",
      sourceALabel: "Swiss Vaccination Plan 2026 (p. 27)",
      sourceAText: "Chronische Niereninsuffizienz Stadium 4–5 (eGFR <30 ml/min).",
      sourceBLabel: "KLV Art. 12a Reference Document 2027 (p. 11)",
      sourceBText: "Chronische Niereninsuffizienz ab Stadium 3.",
      citationIds: ["IP26_P27_PCV_RISK", "KLV27_P11_PCV_CKD3"],
    });
  }

  const hasAdultCkd4OrDialysis = facts.ckdStage === "stage_4_5" || facts.ckdStage === "dialysis";
  const hasHighRiskComorbidity = Boolean(
    facts.chronicRiskFactor === true ||
      hasAnyImmunodeficiency(facts) ||
      hasAdultCkd4OrDialysis
  );

  const is65Plus = age !== null && age >= 65;
  const is18to64Risk = age !== null && age >= 18 && age < 65 && hasHighRiskComorbidity;
  const is16to17Risk = age !== null && age >= 16 && age <= 17 && hasHighRiskComorbidity;

  const indicatedExpr =
    age === null
      ? k3FromBool(null, "age")
      : k3Or(
          k3FromBool(age >= 65, "age"),
          k3FromBool(facts.chronicRiskFactor, "chronicRiskFactor"),
          k3FromBool(facts.immunodeficiency, "immunodeficiency"),
          k3Lit(hasHighRiskComorbidity ? "TRUE" : "FALSE")
        );

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  let nextDueDateIso: string | null = null;
  let eligibleForQr: { dueDateIso: string; genericTitle: string } | null = null;
  let recommendedGenericClass = "Higher-valent pneumococcal conjugate vaccine (PCV20 or PCV21)";
  let klvCovered = is65Plus || is18to64Risk || Boolean(age !== null && age >= 18 && facts.ckdStage === "stage_3");
  let recommendedButNotOkp = false;
  let notOkpReason: string | undefined;

  if (ambiguousPneumo) {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason =
      "Handwritten 'Pneumo' / bare brand lacks vaccine valency (PPV23 vs PCV13/15/20/21) — cannot assume up to date without verification (Subtype Guard).";
  } else if (hasPcv20or21) {
    clinicalStatus = "UP_TO_DATE";
    clinicalReason =
      "Higher-valent pneumococcal conjugate vaccination (PCV20 / PCV21) COMPLETE — no routine booster recommended.";
  } else if (age === null) {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason =
      "Confirm patient age (16–17 OKP gap vs 18–64 PCV21 SL rule vs >=65 routine) before evaluating pneumococcal indication and coverage.";
  } else if (facts.ckdStage === "stage_3" && age >= 18 && !is65Plus && !is18to64Risk) {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason =
      "Document discrepancy: KLV-Ref27 p. 11 covers CKD Stage 3, while BAG Impfplan 2026 p. 27 specifies Stage 4–5 (eGFR <30) — physician decision required.";
  } else if (indicatedExpr.value === "TRUE") {
    // Check prior PCV15 / PCV13 / PPV23 upgrade rules (Trap 06 + B3!)
    if (pcv15Dose?.dateIso) {
      recommendedGenericClass = "21-valent pneumococcal conjugate vaccine (PCV21 ONLY — post-PCV15 rule)";
      const minDate = addMonthsIso(pcv15Dose.dateIso, 12);
      const in2023to2025Window = pcv15Dose.dateIso >= "2023-01-01" && pcv15Dose.dateIso <= "2025-12-31";
      formulaSteps.push(`Prior PCV15 (${pcv15Dose.dateIso}): post-PCV15 requires PCV21 ONLY (never PCV20 — IP26 p. 28)`);

      if (is18to64Risk) {
        citations.push("KLV27_P11_PCV_CKD3");
        klvCovered = false;
        recommendedButNotOkp = true;
        notOkpReason =
          "18–64 Prior-PCV Rule: KLV-Ref27 p. 11 reimburses ages 18–64 with risk ONLY for PCV-unvaccinated ('PCV-ungeimpfte') patients — supplemental PCV21 after prior PCV15 is self-pay.";
        actionNotes.push(notOkpReason);
      } else if (is65Plus && !in2023to2025Window) {
        klvCovered = false;
        recommendedButNotOkp = true;
        notOkpReason =
          "Supplementary PCV Window: >=65 OKP coverage after prior PCV13/PCV15 applies only if the prior dose was given between 01.01.2023 and 31.12.2025 (KLV-Ref27 p. 10) — self-pay.";
        actionNotes.push(notOkpReason);
      }

      if (facts.referenceDate < minDate) {
        clinicalStatus = "TOO_EARLY";
        nextDueDateIso = minDate;
        eligibleForQr = { dueDateIso: minDate, genericTitle: "21-Valent Pneumococcal Conjugate Vaccine (PCV21)" };
        clinicalReason = `Prior PCV15 on ${pcv15Dose.dateIso} -> needs 1 dose PCV21 ONLY (not PCV20) >= 12 months later (due ${minDate}).`;
      } else {
        clinicalStatus = "DUE_NOW";
        clinicalReason = `Prior PCV15 (${pcv15Dose.dateIso}) -> give 1 dose PCV21 ONLY (not PCV20 — IP26 p. 28).`;
      }
    } else if (ppv23Dose?.dateIso || pcv13Dose?.dateIso) {
      const prior = pcv13Dose ?? ppv23Dose!;
      const label = pcv13Dose ? "PCV13" : "PPV23 (polysaccharide)";
      const minDate = addMonthsIso(prior.dateIso!, 12);
      formulaSteps.push(
        `Prior ${label} (${prior.dateIso}) does NOT replace PCV20/21 -> needs 1 dose PCV20/21 >=12m later (${minDate})`
      );

      // Note: PPV23 alone counts as "PCV-ungeimpft" (so B3 is OKP-covered!), whereas prior PCV13 triggers the conjugate supplemental rules!
      if (pcv13Dose?.dateIso) {
        const in2023to2025Window = pcv13Dose.dateIso >= "2023-01-01" && pcv13Dose.dateIso <= "2025-12-31";
        if (is18to64Risk) {
          citations.push("KLV27_P11_PCV_CKD3");
          klvCovered = false;
          recommendedButNotOkp = true;
          notOkpReason =
            "18–64 Prior-PCV Rule: KLV-Ref27 p. 11 reimburses ages 18–64 with risk ONLY for PCV-unvaccinated ('PCV-ungeimpfte') patients — supplemental PCV after prior PCV13 is self-pay.";
          actionNotes.push(notOkpReason);
        } else if (is65Plus && !in2023to2025Window) {
          klvCovered = false;
          recommendedButNotOkp = true;
          notOkpReason =
            "Supplementary PCV Window: >=65 OKP coverage after prior PCV13/PCV15 applies only if the prior dose was given between 01.01.2023 and 31.12.2025 (KLV-Ref27 p. 10) — self-pay.";
          actionNotes.push(notOkpReason);
        }
      }

      if (facts.referenceDate < minDate) {
        clinicalStatus = "TOO_EARLY";
        nextDueDateIso = minDate;
        eligibleForQr = { dueDateIso: minDate, genericTitle: "Higher-Valent Pneumococcal Conjugate Vaccine" };
        clinicalReason = `Prior ${label} on ${prior.dateIso} -> wait >=12 months before higher-valent conjugate dose (due ${minDate}).`;
      } else {
        clinicalStatus = "DUE_NOW";
        clinicalReason = !pcv13Dose
          ? `Prior polysaccharide PPV23 (${ppv23Dose!.dateIso}) is NOT equivalent to higher-valent PCV — 1 dose PCV20 or PCV21 DUE NOW (>=12m elapsed, IP26 pp. 16, 28).`
          : `Prior PCV13 (${pcv13Dose.dateIso}) -> 1 complementary dose PCV20 or PCV21 DUE NOW (>=12m elapsed).`;
      }
    } else {
      clinicalStatus = "DUE_NOW";
      clinicalReason = is65Plus
        ? "Recommended as basic vaccination for all adults >= 65 (1 single dose higher-valent conjugate vaccine PCV20 or PCV21)."
        : is16to17Risk
          ? "Clinically recommended for 16–17yo high-risk patient, but adult PCVs are off-label in ages 6–17 and excluded from OKP reimbursement."
          : "Recommended for 18–64yo adult with chronic risk / immunodeficiency — SL reimbursement from 01.07.2026 applies specifically to 21-valent PCV21.";
    }

    if (is18to64Risk) {
      recommendedGenericClass = "21-valent pneumococcal conjugate vaccine (PCV21 — SL-listed for 18–64 risk since 01.07.2026)";
      actionNotes.push(
        "18–64 SL Rule: For ages 18–64 with risk factors, ONLY 21-valent PCV21 is on-label & SL-reimbursed by OKP (PCV20 is off-label in 18–64 and not permitted autonomously in Canton ZH)."
      );
    }
    if (is16to17Risk) {
      recommendedGenericClass = "Higher-valent pneumococcal conjugate vaccine (off-label for ages 6–17 — physician required)";
      klvCovered = false;
      recommendedButNotOkp = true;
      notOkpReason =
        "Ages 16–17 Coverage Gap: KLV-Ref27 p. 10 covers <=5y and >=18y risk / >=65y — 16–17yo risk patients are not covered by OKP and adult PCVs are off-label for ages 6–17 (IP26 p. 28).";
    }
  } else if (indicatedExpr.value === "UNKNOWN") {
    clinicalStatus = "INFORMATION_MISSING";
    clinicalReason = "Confirm age and chronic risk factors to check pneumococcal indication.";
  } else {
    clinicalStatus = "NOT_INDICATED";
    klvCovered = false;
    clinicalReason = "Not routinely recommended for healthy adults aged 16–64 without risk factors.";
  }

  const isFollowUp = doses.length > 0 || Boolean(facts.isFollowUpDoseOverride?.pneumococcal);
  // Trap 05: For 16–17yo risk patients, all higher-valent PCVs are off-label (IP26 p. 28), triggering ZH offLabelExcluded!
  const layer2 = evaluateLayer2Canton(facts, "pneumococcal", {
    isFollowUpDose: isFollowUp,
    isOffLabel: is16to17Risk,
  });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: klvCovered,
    recommendedButNotOkp,
    notOkpReason,
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "pneumococcal");
  const prov = buildCantonProvenance(canton, rule, federalConflicts);
  const allCits = Array.from(
    new Set([...citations, ...layer2.citations, ...layer3.citations, ...prov.conflicts.flatMap((c) => c.citationIds)])
  );

  return {
    vaccineId: "pneumococcal",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    nextDueDateIso,
    recommendedGenericClass,
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts: ambiguousPneumo ? ["pneumoSubtype"] : indicatedExpr.missingFacts,
    citationIds: allCits,
    eligibleForQrReminder: eligibleForQr,
    proofTree: {
      ruleId: "VAX_PNEUMOCOCCAL_ROOT",
      label: "Pneumococcal (PCV) — 3-Layer Evaluation",
      k3Value: prov.conflicts.length > 0 ? "CONFLICT" : indicatedExpr.value,
      inputsUsed: {
        age: age ?? null,
        hasPcv20or21,
        hasPpv23: Boolean(ppv23Dose),
        hasPcv15: Boolean(pcv15Dose),
        ckdStage: facts.ckdStage ?? "none",
      },
      formulaSteps,
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

// ============================================================================
// 7. MENINGOCOCCAL (ACWY & B) — Trap 11 (Quadruple Trap + B5 VD Block!)
// ============================================================================
function evalMeningococcal(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const doses = getActiveDoses(facts).filter((d) => d.vaccineId === "meningococcal");
  const isHighRisk = Boolean(facts.aspleniaOrComplementDeficiency || facts.severeImmunodeficiency);
  const isUnder20 = age !== null && age < 20;

  // Adolescent complementary catch-up (11–19y) counts doses administered from age >= 10y when DOB is known (IP26 p. 14)
  const filterAdol = (list: NormalizedDose[]) =>
    !isHighRisk && facts.dobIso
      ? list.filter((d) => !d.dateIso || ageAtDate(facts.dobIso!, d.dateIso) >= 10)
      : list;

  const acwyDoses = filterAdol(doses.filter((d) => hasToken(d, "MEN_ACWY")));
  const menBDoses = filterAdol(doses.filter((d) => hasToken(d, "MEN_B")));

  const citations = ["IP26_P25_MEN_ACWY_B", "KLV27_P13_MEN_PEP"];
  const actionNotes: string[] = [];
  const federalConflicts: ConflictRecord[] = [];
  const missingFacts: string[] = [];
  const formulaSteps: string[] = [
    `Patient age: ${age ?? "unknown"} (<20 catch-up window: ${isUnder20 ? "YES" : "NO"})`,
    `Conjugate MenACWY doses: ${acwyDoses.length}; MenB doses: ${menBDoses.length}`,
  ];

  // Trap 11: MenB single-case PEP conflict — EXACT PDF DIRECTION:
  // IP26 p. 25 does NOT recommend 4CMenB for single-case contacts ("jedoch nicht für Kontaktpersonen eines einzelnen MenB-IME-Falles"),
  // whereas KLV-Ref27 p. 13 explicitly reimburses single-case PEP ("mit Einzelfall oder bei Häufungen und Ausbrüchen")!
  if (facts.menBSingleCasePep) {
    federalConflicts.push({
      id: "CONFLICT_MENB_SINGLE_CASE_PEP",
      scope: "impfplan_vs_klv",
      titleKey: "Meningococcal B Single-Case PEP Conflict (Impfplan vs KLV)",
      governingRuleSummary:
        "BAG Impfplan 2026 (p. 25) does NOT recommend 4CMenB PEP for contacts of a single invasive MenB case (outbreaks/clusters only; chemoprophylaxis applies), whereas KLV-Ref27 (p. 13) explicitly lists single-case ('Einzelfall') MenB PEP as OKP-reimbursable — refer to physician / cantonal medical officer (Art. 4a Abs. 1bis KLV mandates a medical order for PEP).",
      sourceALabel: "Swiss Vaccination Plan 2026 (p. 25)",
      sourceAText: "4CMenB ist NICHT für Kontaktpersonen eines einzelnen MenB-IME-Falles empfohlen (nur Häufungen/Ausbrüche).",
      sourceBLabel: "KLV Art. 12a Reference Document 2027 (p. 13)",
      sourceBText: "Postexpositionsprophylaxe Serogruppe B vergütet (mit Einzelfall oder bei Häufungen und Ausbrüchen).",
      citationIds: ["IP26_P25_MEN_ACWY_B", "KLV27_P13_MEN_PEP"],
    });
  }

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  let nextDueDateIso: string | null = null;
  let recommendedGenericClass = "Meningococcal conjugate ACWY and/or Serogroup B vaccine";
  let isOffLabelMenB = false;
  let eligibleForQr: { dueDateIso: string; genericTitle: string } | null = null;

  const isFollowUp = doses.length > 0 || Boolean(facts.isFollowUpDoseOverride?.meningococcal);

  if (facts.menBSingleCasePep) {
    clinicalStatus = "NOT_INDICATED";
    recommendedGenericClass = "Post-exposure chemoprophylaxis / physician MenB PEP evaluation";
    clinicalReason =
      "Federal Document Discrepancy: BAG Impfplan 2026 (p. 25) does NOT recommend 4CMenB vaccination for contacts of a single MenB case (outbreaks only), whereas KLV-Ref27 (p. 13) lists 'Einzelfall' MenB PEP as OKP-reimbursable (with mandatory physician order under Art. 4a Abs. 1bis KLV). Immediate physician / cantonal medical officer referral required.";
  } else if (isHighRisk) {
    if (age !== null && age >= 25) {
      isOffLabelMenB = true;
      actionNotes.push(
        "Off-Label MenB Age Limit: 4CMenB is Swissmedic-licensed up to age 24y only (off-label >=25y; prohibited in Canton ZH pharmacies; physician order needed)."
      );
    }
    const acwyPendingD2 =
      acwyDoses.length === 1 && acwyDoses[0].dateIso ? addMonthsIso(acwyDoses[0].dateIso, 1) : null;
    const menBPendingD2 =
      menBDoses.length === 1 && menBDoses[0].dateIso ? addMonthsIso(menBDoses[0].dateIso, 1) : null;

    if (acwyDoses.length < 2 || menBDoses.length < 2) {
      const acwyReady = acwyDoses.length === 0 || (acwyDoses.length === 1 && (!acwyPendingD2 || facts.referenceDate >= acwyPendingD2));
      const menBReady = menBDoses.length === 0 || (menBDoses.length === 1 && (!menBPendingD2 || facts.referenceDate >= menBPendingD2));
      if (!acwyReady && !menBReady) {
        const earliest = [acwyPendingD2, menBPendingD2].filter((x): x is string => Boolean(x)).sort()[0];
        clinicalStatus = "TOO_EARLY";
        nextDueDateIso = earliest;
        eligibleForQr = { dueDateIso: earliest, genericTitle: "High-Risk Meningococcal Dose 2" };
        clinicalReason = `Dose 1 given recently — minimum 1-month interval before Dose 2 (due starting ${earliest}).`;
      } else {
        clinicalStatus = "DUE_NOW";
        clinicalReason = `High-risk meningococcal indication (asplenia / complement deficiency): requires 2-dose conjugate MenACWY (+ booster q5y) AND 2-dose MenB (+ booster q5y; currently ${acwyDoses.length}/2 ACWY, ${menBDoses.length}/2 MenB).`;
      }
    } else {
      const lastAcwy = acwyDoses.at(-1)?.dateIso;
      const lastMenB = menBDoses.at(-1)?.dateIso;
      const nextAcwy5y = lastAcwy ? addYearsIso(lastAcwy, 5) : null;
      const nextMenB5y = lastMenB ? addYearsIso(lastMenB, 5) : null;
      const earliestBooster = [nextAcwy5y, nextMenB5y].filter((x): x is string => Boolean(x)).sort()[0] ?? null;
      if (earliestBooster && facts.referenceDate >= earliestBooster) {
        clinicalStatus = "BOOSTER_DUE";
        clinicalReason = `High-risk 5-year meningococcal booster due (earliest 5-year threshold reached on ${earliestBooster} — IP26 p. 26/39).`;
      } else {
        clinicalStatus = "UP_TO_DATE";
        nextDueDateIso = earliestBooster;
        clinicalReason = `High-risk meningococcal ACWY & MenB series up to date${earliestBooster ? ` (next 5-year booster ${earliestBooster})` : ""}.`;
      }
    }
  } else if (age === null) {
    clinicalStatus = "INFORMATION_MISSING";
    missingFacts.push("age");
    clinicalReason =
      "Confirm patient age (complementary adolescent MenACWY + MenB catch-up applies strictly up to the day before the 20th birthday).";
  } else if (isUnder20) {
    // Complementary <20y window (ends day before 20th birthday!)
    const acwyDone = acwyDoses.length >= 1;
    const menBDone = menBDoses.length >= 2;
    if (acwyDone && menBDone) {
      clinicalStatus = "UP_TO_DATE";
      clinicalReason = "Complementary adolescent MenACWY (1 dose) and MenB (2 doses) COMPLETE.";
    } else if (menBDoses.length === 1 && menBDoses[0].dateIso) {
      const earliestD2 = addMonthsIso(menBDoses[0].dateIso, 1);
      recommendedGenericClass = "Meningococcal serogroup B vaccine (Dose 2 of 2)";
      formulaSteps.push(`MenB Dose 1: ${menBDoses[0].dateIso} -> min 1-month interval = ${earliestD2} (age ${age} < 20 OKP cutoff!)`);
      if (facts.referenceDate < earliestD2) {
        if (!acwyDone) {
          clinicalStatus = "DUE_NOW";
          recommendedGenericClass = "Meningococcal conjugate ACWY vaccine (1 dose now; MenB Dose 2 from " + earliestD2 + ")";
          eligibleForQr = { dueDateIso: earliestD2, genericTitle: "Meningococcal B Vaccine — Dose 2 of 2" };
          clinicalReason = `Give 1 dose conjugate MenACWY NOW; MenB Dose 2/2 is due starting ${earliestD2} (min. 1m after ${menBDoses[0].dateIso}).`;
        } else {
          clinicalStatus = "TOO_EARLY";
          nextDueDateIso = earliestD2;
          eligibleForQr = { dueDateIso: earliestD2, genericTitle: "Meningococcal B Vaccine — Dose 2 of 2" };
          clinicalReason = `MenB Dose 1 given ${menBDoses[0].dateIso} — wait min. 1 month until ${earliestD2} (complete before 20th birthday!).`;
        }
      } else {
        clinicalStatus = "DUE_NOW";
        clinicalReason = `MenB Dose 2/2 DUE NOW (Dose 1 on ${menBDoses[0].dateIso}, >=1 month elapsed; patient age ${age} is still inside <20 complementary catch-up window!).${!acwyDone ? " Also give 1 dose conjugate MenACWY." : " MenACWY already complete."}`;
      }
    } else {
      clinicalStatus = "DUE_NOW";
      eligibleForQr = {
        dueDateIso: addMonthsIso(facts.referenceDate, 1),
        genericTitle: "Meningococcal B Vaccine — Dose 2 of 2",
      };
      clinicalReason = `Complementary vaccination recommended up to day before 20th birthday: ${!acwyDone ? "1 dose MenACWY" : ""}${!acwyDone && !menBDone ? " + " : ""}${!menBDone ? "2 doses MenB (min. 1m apart)" : ""}.`;
    }
  } else {
    clinicalStatus = "NOT_INDICATED";
    clinicalReason =
      "Not routinely recommended for healthy adults >= 20 without risk factors (adolescent catch-up ends the day before the 20th birthday).";
  }

  const layer2 = evaluateLayer2Canton(facts, "meningococcal", {
    isFollowUpDose: isFollowUp,
    isOffLabel: isOffLabelMenB,
    requiresMedicalEvaluationReason: facts.menBSingleCasePep
      ? "Post-exposure prophylaxis after invasive meningococcal contact requires immediate physician / cantonal medical officer evaluation (Art. 4a Abs. 1bis KLV)."
      : null,
  });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: isUnder20 || isHighRisk || Boolean(facts.menBSingleCasePep),
    notOkpReason: "Healthy adults >= 20 without risk factors are NOT covered by OKP under KLV Art. 12a.",
    isNonTetanusPep: Boolean(facts.menBSingleCasePep),
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "meningococcal");
  const prov = buildCantonProvenance(canton, rule, federalConflicts);
  const allCits = Array.from(
    new Set([...citations, ...layer2.citations, ...layer3.citations, ...prov.conflicts.flatMap((c) => c.citationIds)])
  );

  return {
    vaccineId: "meningococcal",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    nextDueDateIso,
    recommendedGenericClass,
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts,
    citationIds: allCits,
    eligibleForQrReminder: eligibleForQr,
    proofTree: {
      ruleId: "VAX_MENINGOCOCCAL_ROOT",
      label: "Meningococcal (ACWY & B) — 3-Layer Evaluation",
      k3Value:
        prov.conflicts.length > 0
          ? "CONFLICT"
          : clinicalStatus === "INFORMATION_MISSING"
            ? "UNKNOWN"
            : isUnder20 || isHighRisk
              ? "TRUE"
              : "FALSE",
      inputsUsed: {
        age: age ?? null,
        acwyCount: acwyDoses.length,
        menBCount: menBDoses.length,
        isHighRisk,
        isOffLabelMenB,
      },
      formulaSteps,
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

// ============================================================================
// 8. RSV — Traps 01, 02, 03 (Zero Autonomous OKP Paradox + Sept 2026 3-Tier Update!)
// ============================================================================
function evalRsv(facts: PatientFacts): VaccineVerdict {
  const age = effectiveAge(facts);
  const doses = getActiveDoses(facts).filter((d) => d.vaccineId === "rsv");
  const citations = [
    "RSV26_P01_UPDATE",
    "RSV26_P03_MATERNAL",
    "RSV26_P10_AS01E",
    "KLV27_P21_RSV_OKP",
    "KLV_KOMM_P04_ART4A_EXCEPTIONS",
  ];
  const actionNotes: string[] = [
    "Sept 2026 BAG RSV Update: Adult RSV applies to 3 tiers (>=75 all | 65–74 High Risk | 18–64 Very High Risk — diabetes without organ damage, solid tumors, biologics monotherapy, or care-home residence alone do not qualify for 18–64).",
  ];
  const formulaSteps: string[] = [
    `Patient age: ${age ?? "unknown"}; pregnant: ${facts.pregnant ?? "unknown"}; prior RSV doses: ${doses.length}`,
  ];

  // Maternal RSV check (Trap 03: >=18y, strictly 32 0/7 - 36 0/7 SSW, EDD Oct-Mar, ONCE in a lifetime!)
  const isPregnant = facts.pregnant === true;
  const inSswWindow =
    facts.pregnancyWeeks !== null && facts.pregnancyWeeks !== undefined
      ? facts.pregnancyWeeks >= 32 && facts.pregnancyWeeks <= 36
      : null;
  const inEddSeason =
    facts.eddMonth !== null && facts.eddMonth !== undefined
      ? facts.eddMonth >= 10 || facts.eddMonth <= 3
      : null;

  const hasSevereRenalRisk = facts.ckdStage === "stage_4_5" || facts.ckdStage === "dialysis";
  // Non-pregnant 3-tier Sept 2026 BAG Bulletin check (Trap 02)
  const tier75All = age !== null && age >= 75;
  const tier65to74HighRisk =
    age !== null &&
    age >= 65 &&
    age <= 74 &&
    Boolean(facts.chronicRiskFactor === true || hasAnyImmunodeficiency(facts) || hasSevereRenalRisk);
  const tier18to64VeryHigh =
    age !== null &&
    age >= 18 &&
    age <= 64 &&
    Boolean(facts.rsvVeryHighRisk18to64 || facts.severeImmunodeficiency || hasSevereRenalRisk);

  let clinicalStatus: ClinicalStatus;
  let clinicalReason: string;
  let recommendedGenericClass = "Single-dose adult RSV vaccine (non-pregnant — verify Swissmedicinfo SmPC)";
  let klvCovered = false;
  let recommendedButNotOkp = false;
  let notOkpReason: string | undefined;
  const missingFacts: string[] = [];

  if (isPregnant) {
    recommendedGenericClass = "Maternal RSV vaccine licensed for pregnancy (once-in-a-lifetime — verify Swissmedicinfo SmPC)";
    actionNotes.push(
      "Newborn Rescue mAb Rule (RSV26 p. 6): Even after maternal RSV vaccination, passive newborn monoclonal antibody is still recommended if birth occurs <14 days post-vaccination, preterm <37+0 SSW, or with maternal immunosuppression."
    );
    if (age !== null && age < 18) {
      clinicalStatus = "NOT_INDICATED";
      klvCovered = false;
      notOkpReason = "Maternal RSV vaccination and KLV-Ref27 p. 21 OKP coverage apply strictly from age >= 18 years.";
      clinicalReason = `Pregnant patient is ${age}y (<18y): maternal RSV vaccine is licensed and recommended strictly from age >= 18 years (RSV26 p. 4, KLV-Ref27 p. 21) — plan passive monoclonal antibody prophylaxis for the newborn after birth.`;
    } else if (facts.priorMaternalRsv === true || doses.length > 0) {
      clinicalStatus = "NOT_INDICATED";
      klvCovered = false;
      clinicalReason =
        "Maternal RSV Once-in-a-Lifetime Rule: Patient already received maternal RSV in a prior pregnancy — do NOT revaccinate. Use passive newborn monoclonal antibody prophylaxis after birth (RSV26 p. 4).";
      formulaSteps.push("Prior maternal RSV = TRUE -> NO repeat vaccination; passive newborn mAb instead");
    } else if (inEddSeason === false) {
      clinicalStatus = "NOT_INDICATED";
      clinicalReason = `Expected delivery month (${facts.eddMonth}) is outside the October–March maternal RSV window (RSV26 p. 4).`;
    } else if (inSswWindow === false) {
      clinicalStatus =
        facts.pregnancyWeeks !== null && facts.pregnancyWeeks !== undefined && facts.pregnancyWeeks < 32
          ? "TOO_EARLY"
          : "NOT_INDICATED";
      const sswDisplay =
        facts.pregnancyWeeks !== null && facts.pregnancyWeeks !== undefined
          ? Math.round(facts.pregnancyWeeks * 10) / 10
          : "?";
      clinicalReason = `Gestational week ${sswDisplay} SSW is outside the strict maternal RSV window (32 0/7 to 36 0/7 SSW, EDD Oct–Mar — RSV26 p. 4).`;
    } else if (age === null || inSswWindow === null || inEddSeason === null || facts.priorMaternalRsv === null) {
      clinicalStatus = "INFORMATION_MISSING";
      klvCovered = true;
      if (age === null) missingFacts.push("age");
      if (inSswWindow === null) missingFacts.push("pregnancyWeeks");
      if (inEddSeason === null) missingFacts.push("eddMonth");
      if (facts.priorMaternalRsv === null) missingFacts.push("priorMaternalRsv");
      clinicalReason =
        "Confirm maternal age (>=18y), gestational age (strictly 32 0/7–36 0/7 SSW), expected delivery date (Oct–Mar), and that patient had NO prior maternal RSV dose (once-in-a-lifetime rule).";
    } else {
      clinicalStatus = "DUE_NOW";
      klvCovered = true; // Maternal RSV IS on KLV Art. 12a (p. 21), BUT pregnancy requires a medical order under Art. 4a Abs. 1bis!
      clinicalReason = `Maternal RSV DUE NOW (${facts.pregnancyWeeks} SSW, EDD month ${facts.eddMonth}, >=18y, first lifetime dose). Covered by OKP under KLV-Ref27 p. 21, BUT pregnancy strictly requires a medical order (Art. 4a Abs. 1bis) -> 0 autonomous pharmacy OKP cases!`;
      formulaSteps.push("Maternal RSV meets SSW 32–36 + EDD Oct–Mar + once-in-a-lifetime -> OKP covered WITH medical order ONLY");
    }
  } else if (doses.length > 0) {
    clinicalStatus = "UP_TO_DATE";
    clinicalReason = `Single adult RSV dose already documented (${doses[0].dateIso}) — no routine booster currently recommended (RSV26 p. 7).`;
  } else if (age === null) {
    clinicalStatus = "INFORMATION_MISSING";
    missingFacts.push("age");
    if (facts.pregnant === null) missingFacts.push("pregnant");
    clinicalReason =
      "Confirm patient age (>=75 all, 65–74 high risk, 18–64 very high risk, or >=18 maternal) to evaluate RSV eligibility.";
  } else if (tier75All || tier65to74HighRisk || tier18to64VeryHigh) {
    clinicalStatus = "DUE_NOW";
    klvCovered = false;
    recommendedButNotOkp = true;
    notOkpReason =
      "Adult RSV Coverage Rule: Clinically recommended by BAG Bulletin 29.09.2026, but non-pregnant adult RSV is NOT reimbursed by basic insurance in 2027 (KLV-Ref27 p. 21 & RSV26 p. 11) — 100% self-pay.";
    clinicalReason = tier75All
      ? "Recommended for ALL adults >= 75 under BAG RSV Bulletin 29.09.2026 (single dose). Clinically recommended, currently NOT covered by OKP (self-pay!)."
      : tier65to74HighRisk
        ? "Recommended for adults 65–74 with high-risk chronic condition (Sept 2026 BAG Bulletin) — currently NOT covered by OKP (self-pay!)."
        : "Recommended for adults 18–64 with VERY high risk (Sept 2026 BAG Bulletin) — currently NOT covered by OKP (self-pay!) and requires physician coordination.";
    formulaSteps.push("RSV Zero Autonomous OKP Paradox: Non-pregnant RSV = 0% OKP in 2027; Maternal RSV = OKP only WITH doctor's order");
  } else if (facts.pregnant === null && age >= 18 && age <= 49) {
    clinicalStatus = "INFORMATION_MISSING";
    missingFacts.push("pregnant");
    clinicalReason = "Confirm pregnancy status (maternal RSV window 32 0/7–36 0/7 SSW, EDD Oct–Mar) or very-high-risk tier.";
  } else {
    clinicalStatus = "NOT_INDICATED";
    klvCovered = false;
    notOkpReason = "Not recommended and not covered by OKP for healthy non-pregnant adults under 75 (without high/very-high risk tier).";
    clinicalReason =
      "Not indicated for healthy non-pregnant adults <75 without qualifying Sept 2026 BAG risk tier (note: diabetes without end-organ damage, solid tumor, biologics monotherapy, or nursing home alone do not qualify 18–64).";
  }

  const layer2 = evaluateLayer2Canton(facts, "rsv", { isFollowUpDose: false });
  const layer3 = evaluateLayer3Okp({
    facts,
    layer2,
    klvArt12aCovered: klvCovered,
    recommendedButNotOkp,
    notOkpReason,
    extraCitations: citations,
  });

  const canton = CANTON_MAP[facts.pharmacyCanton];
  const rule = getCantonRule(facts.pharmacyCanton, "rsv");
  const prov = buildCantonProvenance(canton, rule, []);
  const allCits = Array.from(new Set([...citations, ...layer2.citations, ...layer3.citations]));

  return {
    vaccineId: "rsv",
    priorityRank: computePriorityRank(clinicalStatus, layer2.permission, prov.conflicts),
    clinicalStatus,
    pharmacyPermission: layer2.permission,
    okpCoverage: layer3.coverage,
    provenanceBadge: prov.badge,
    provenanceDetail: prov.detail,
    recommendedGenericClass,
    clinicalReason,
    cantonalReason: layer2.reason,
    okpReason: layer3.reason,
    doctorReferralReason: layer2.doctorReferralReason ?? layer3.doctorTrigger,
    actionNotes: [...actionNotes, ...layer2.cantonalNotes],
    conflicts: prov.conflicts,
    missingFacts,
    citationIds: allCits,
    proofTree: {
      ruleId: "VAX_RSV_ROOT",
      label: "RSV — 3-Layer Evaluation (Sept 2026 Bulletin + Zero-OKP Paradox)",
      k3Value:
        clinicalStatus === "INFORMATION_MISSING"
          ? "UNKNOWN"
          : tier75All || tier65to74HighRisk || tier18to64VeryHigh || (isPregnant && clinicalStatus === "DUE_NOW")
            ? "TRUE"
            : "FALSE",
      inputsUsed: {
        age: age ?? null,
        pregnant: facts.pregnant,
        ssw: facts.pregnancyWeeks ?? null,
        eddMonth: facts.eddMonth ?? null,
        rsvVeryHighRisk18to64: Boolean(facts.rsvVeryHighRisk18to64),
      },
      formulaSteps,
      citationIds: allCits,
      children: [layer2.proofNode, layer3.proofNode],
    },
  };
}

export function evaluateAllEightVaccines(facts: PatientFacts): VaccineVerdict[] {
  const results: VaccineVerdict[] = [
    evalInfluenza(facts),
    evalCovid19(facts),
    evalFsme(facts),
    evalHerpesZoster(facts),
    evalDtpa(facts),
    evalPneumococcal(facts),
    evalMeningococcal(facts),
    evalRsv(facts),
  ];

  // Prioritize focused vaccines if user asked specifically about a subset, then urgency rank
  const focus = new Set(facts.vaccineFocus ?? []);
  return results.sort((a, b) => {
    const af = focus.has(a.vaccineId) ? 0 : 1;
    const bf = focus.has(b.vaccineId) ? 0 : 1;
    if (af !== bf) return af - bf;
    if (a.priorityRank !== b.priorityRank) return a.priorityRank - b.priorityRank;
    return a.vaccineId.localeCompare(b.vaccineId);
  });
}
