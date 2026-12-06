import type { CantonCode } from "@/data/schemas";
import { evaluateBonusHistory, evaluateCoAdmin } from "./coadmin";
import { evaluateAllEightVaccines } from "./vaccines";
import type { EvaluationResult, FactFlipDelta, PatientFacts } from "./types";

export function createDefaultPatientFacts(pharmacyCanton: CantonCode = "ZH"): PatientFacts {
  return {
    age: 67,
    dobIso: null,
    pharmacyCanton,
    exposureCantons: [pharmacyCanton],
    policyEffectiveDate: "2026-12-05",
    referenceDate: "2026-12-05",
    pregnant: false,
    pregnancyWeeks: null,
    eddMonth: null,
    priorMaternalRsv: false,
    postpartumWithin4Weeks: false,
    breastfeeding: false,
    immunodeficiency: false,
    severeImmunodeficiency: false,
    autoimmuneDisease: false,
    chronicRiskFactor: false,
    rsvVeryHighRisk18to64: false,
    ckdStage: "none",
    bmi: null,
    trisomy21: false,
    aspleniaOrComplementDeficiency: false,
    careHomeResident: false,
    activeShinglesRash: false,
    anticoagulation: false,
    acuteFeverOrContraindication: false,
    allergiesText: null,
    hasVaccinationRecord: true,
    cocooningInfantContact: false,
    woundInjury: false,
    dirtyWound: false,
    occupationalOrTravelOnly: false,
    foreignTravelOnlyFsme: false,
    zeroTickExposure: false,
    wantsPolioCombination: false,
    wantsHighDoseFlu: false,
    menBSingleCasePep: false,
    lastCovidInfectionDateIso: null,
    lastDtpaDateIso: null,
    isFollowUpDoseOverride: {},
    vaccineFocus: [],
    doses: [],
  };
}

/**
 * Pure TypeScript Deterministic 3-Layer Evaluation (<5ms, Zero LLM, 100% Offline)
 */
export function evaluatePatient(facts: PatientFacts): EvaluationResult {
  const t0 = performance.now();
  const verdicts = evaluateAllEightVaccines(facts);
  const coAdmin = evaluateCoAdmin(facts, verdicts);
  const bonusHistory = evaluateBonusHistory(facts);

  const missingSet = new Set<string>();
  const citSet = new Set<string>(coAdmin.citationIds);
  for (const v of verdicts) {
    for (const mf of v.missingFacts) missingSet.add(mf);
    for (const c of v.citationIds) citSet.add(c);
  }
  for (const b of bonusHistory) {
    for (const c of b.citationIds) citSet.add(c);
  }

  const unverifiedRowCount = facts.doses.filter(
    (d) => d.needsPharmacistVerification && !d.pharmacistConfirmed
  ).length;

  const rawAllergy = facts.allergiesText?.trim() ?? "";
  const isSevereVaccineAllergy = /(anaphylax|polyethylenglykol|\bpeg\b|polysorbat|schwere\s*allerg|severe\s*allerg|allergie\s*grave|choc\s*anaphylactique)/i.test(
    rawAllergy
  );
  const allergyAlert = rawAllergy
    ? isSevereVaccineAllergy
      ? `SEVERE ALLERGY / ANAPHYLAXIS GATE: "${rawAllergy}" — autonomous pharmacy vaccination blocked; refer to physician / allergist and verify excipients on Swissmedicinfo.`
      : `Documented allergy note: "${rawAllergy}" — clarify history and check excipients on Swissmedicinfo (note: isolated antibiotic allergy such as Penicillin is not a routine contraindication to inactivated vaccines).`
    : null;

  const elapsed = Math.max(0.1, Math.round((performance.now() - t0) * 100) / 100);

  return {
    evaluatedAtMs: elapsed,
    referenceDate: facts.referenceDate,
    policyEffectiveDate: facts.policyEffectiveDate,
    pharmacyCanton: facts.pharmacyCanton,
    exposureCantons: facts.exposureCantons.length > 0 ? facts.exposureCantons : [facts.pharmacyCanton],
    verdicts,
    missingFacts: Array.from(missingSet),
    coAdmin,
    bonusHistory,
    allergyAlert,
    unverifiedRowCount,
    localeSafeCitationsUsed: Array.from(citSet),
  };
}

/**
 * <5ms Live Fact-Flip Delta Diff Engine
 * Compares previous vs next evaluation whenever the user or jury flips ANY single fact!
 */
export function evaluateWithDiff(
  prevResult: EvaluationResult | null,
  prevFacts: PatientFacts | null,
  nextFacts: PatientFacts,
  changedFieldLabel: string,
  previousValueStr: string,
  nextValueStr: string
): { result: EvaluationResult; deltas: FactFlipDelta[] } {
  const result = evaluatePatient(nextFacts);
  if (!prevResult || !prevFacts) {
    return { result, deltas: [] };
  }

  const prevById = new Map(prevResult.verdicts.map((v) => [v.vaccineId, v]));
  const deltas: FactFlipDelta[] = [];

  for (const nextV of result.verdicts) {
    const prevV = prevById.get(nextV.vaccineId);
    if (!prevV) continue;

    if (prevV.clinicalStatus !== nextV.clinicalStatus) {
      deltas.push({
        changedField: changedFieldLabel,
        previousValue: previousValueStr,
        nextValue: nextValueStr,
        vaccineId: nextV.vaccineId,
        axis: "clinicalStatus",
        before: prevV.clinicalStatus,
        after: nextV.clinicalStatus,
        triggerRuleId: nextV.proofTree.ruleId,
        citationIds: nextV.citationIds,
        elapsedMs: result.evaluatedAtMs,
      });
    }
    if (prevV.pharmacyPermission !== nextV.pharmacyPermission) {
      const l2Node = nextV.proofTree.children?.[0];
      deltas.push({
        changedField: changedFieldLabel,
        previousValue: previousValueStr,
        nextValue: nextValueStr,
        vaccineId: nextV.vaccineId,
        axis: "pharmacyPermission",
        before: prevV.pharmacyPermission,
        after: nextV.pharmacyPermission,
        triggerRuleId: l2Node?.ruleId ?? nextV.proofTree.ruleId,
        citationIds: l2Node?.citationIds ?? nextV.citationIds,
        elapsedMs: result.evaluatedAtMs,
      });
    }
    if (prevV.okpCoverage !== nextV.okpCoverage) {
      const l3Node = nextV.proofTree.children?.[1];
      deltas.push({
        changedField: changedFieldLabel,
        previousValue: previousValueStr,
        nextValue: nextValueStr,
        vaccineId: nextV.vaccineId,
        axis: "okpCoverage",
        before: prevV.okpCoverage,
        after: nextV.okpCoverage,
        triggerRuleId: l3Node?.ruleId ?? nextV.proofTree.ruleId,
        citationIds: l3Node?.citationIds ?? nextV.citationIds,
        elapsedMs: result.evaluatedAtMs,
      });
    }
  }

  return { result, deltas };
}
