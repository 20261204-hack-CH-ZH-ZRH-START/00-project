import type { VaccineId } from "@/data/schemas";
import { ageAtDate } from "./vaccines";
import type { BonusHistoryNote, CoAdminGuidance, PatientFacts, VaccineVerdict } from "./types";

/**
 * Deterministic Same-Day Co-Administration & Injection Technique Card
 * Grounded in IP26 p. 43 (non-live co-admin + anticoagulation IM override)
 * and RSV26 pp. 7, 10 (Flu/COVID co-admin + shared AS01E reactogenicity counsel).
 */
export function evaluateCoAdmin(facts: PatientFacts, verdicts: VaccineVerdict[]): CoAdminGuidance {
  const actionableIds: VaccineId[] = verdicts
    .filter(
      (v) =>
        (v.clinicalStatus === "DUE_NOW" ||
          v.clinicalStatus === "BOOSTER_DUE" ||
          v.clinicalStatus === "CATCH_UP_NEEDED") &&
        (v.pharmacyPermission === "ALLOWED_TODAY" || v.pharmacyPermission === "FOLLOW_UP_ONLY_ALLOWED")
    )
    .map((v) => v.vaccineId);

  const hasRsvAndHz = actionableIds.includes("rsv") && actionableIds.includes("herpes_zoster");
  const citations = ["IP26_P43_COADMIN_IM"];
  if (actionableIds.includes("rsv")) {
    citations.push("RSV26_P07_COADMIN");
    if (hasRsvAndHz) citations.push("RSV26_P10_AS01E");
  }

  return {
    applicable: actionableIds.length >= 2 || facts.anticoagulation,
    sameDayVaccineIds: actionableIds,
    canGiveSameDay: true, // All 8 mandatory Swiss adult vaccines are non-live (Totimpfstoffe)
    siteSpacingInstruction:
      "All 8 mandatory adult vaccines are non-live (inactivated / recombinant / mRNA) and may be given on the same day at separate injection sites (left vs. right deltoid, or >= 2.5 cm apart in the same limb; never mix in one syringe) or at any arbitrary interval.",
    as01eAdjuvantWarning: hasRsvAndHz,
    anticoagulationImRule: facts.anticoagulation,
    citationIds: citations,
  };
}

/**
 * Bonus History Audit (MMR, Hepatitis B, HPV, Travel) parsed from booklets B1–B5 & unseen B6
 * Ensures multi-antigen hexavalent expansion (B5), 2-dose adolescent Hep B (B1), 2-dose <15y HPV (B5),
 * and missing MMR for >=1964 births (B4) are surfaced cleanly without polluting the 8 mandatory cards.
 */
export function evaluateBonusHistory(facts: PatientFacts): BonusHistoryNote[] {
  if (facts.doses.length === 0) return [];
  const active = facts.doses.filter((d) => !d.isCrossedOut && !d.isPassiveIg);
  const notes: BonusHistoryNote[] = [];

  // 1. MMR check for persons born >= 1964 (IP26 p. 13)
  const birthYear = facts.dobIso ? parseInt(facts.dobIso.slice(0, 4), 10) : null;
  const mmrDoses = active.filter((d) => d.tokens.includes("MMR"));
  if (birthYear !== null) {
    if (birthYear < 1964) {
      notes.push({
        antigen: "MMR (Measles-Mumps-Rubella)",
        status: "COMPLETE",
        detail: `Born ${birthYear} (< 1964) — presumed naturally immune per Swiss Vaccination Plan 2026.`,
        citationIds: ["IP26_P14_DTPA_ADULT"],
      });
    } else if (mmrDoses.length >= 2) {
      notes.push({
        antigen: "MMR (Measles-Mumps-Rubella)",
        status: "COMPLETE",
        detail: `2 documented doses (${mmrDoses.map((d) => d.dateIso ?? d.dateRaw).join(", ")}) — COMPLETE.`,
        citationIds: ["IP26_P14_DTPA_ADULT"],
      });
    } else {
      notes.push({
        antigen: "MMR (Measles-Mumps-Rubella)",
        status: "MISSING_OR_CHECK",
        detail: `Born ${birthYear} (>= 1964) with only ${mmrDoses.length}/2 documented MMR doses — missing MMR page or catch-up needed (live vaccine: check contraindications & cantonal live-vaccine ban!).`,
        citationIds: ["IP26_P43_COADMIN_IM"],
      });
    }
  }

  // 2. Hepatitis B (catches BOTH B1 2-dose adult-formulation adolescent 11-15y AND B5 4x hexavalent expansion!)
  const hbvDoses = active.filter((d) => d.tokens.includes("HBV"));
  if (hbvDoses.length > 0) {
    const hasHexa = hbvDoses.some((d) => d.tokens.includes("HIB") && d.tokens.includes("PA"));
    const isAdolescent2Dose =
      hbvDoses.length === 2 &&
      facts.dobIso &&
      hbvDoses[0].dateIso &&
      ageAtDate(facts.dobIso, hbvDoses[0].dateIso) >= 11 &&
      ageAtDate(facts.dobIso, hbvDoses[0].dateIso) <= 15;

    if (hbvDoses.length >= 3 || isAdolescent2Dose) {
      notes.push({
        antigen: "Hepatitis B",
        status: "COMPLETE",
        detail: hasHexa
          ? `${hbvDoses.length} total Hepatitis B doses counted (includes multi-antigen hexavalent doses from DTP table!) — COMPLETE.`
          : isAdolescent2Dose
            ? `2 adult-strength doses started at age 11–15 (0 & 6m schedule) — COMPLETE Swiss adolescent Hepatitis B series.`
            : `${hbvDoses.length} Hepatitis B doses documented — COMPLETE.`,
        citationIds: ["IP26_P14_DTPA_ADULT"],
      });
    } else {
      notes.push({
        antigen: "Hepatitis B",
        status: "MISSING_OR_CHECK",
        detail: `${hbvDoses.length} Hepatitis B dose(s) documented — verify whether 3-dose adult schedule is complete.`,
        citationIds: ["IP26_P14_DTPA_ADULT"],
      });
    }
  }

  // 3. HPV (catches B5 2-dose started <15y = COMPLETE!)
  const hpvDoses = active.filter((d) => d.tokens.includes("HPV"));
  if (hpvDoses.length > 0) {
    const startedUnder15 =
      facts.dobIso && hpvDoses[0].dateIso && ageAtDate(facts.dobIso, hpvDoses[0].dateIso) < 15;
    if ((startedUnder15 && hpvDoses.length >= 2) || hpvDoses.length >= 3) {
      notes.push({
        antigen: "HPV",
        status: "COMPLETE",
        detail: startedUnder15
          ? `2 doses started under age 15 (${hpvDoses.map((d) => d.dateIso).join(", ")}) — COMPLETE (3rd dose NOT needed).`
          : `${hpvDoses.length} HPV doses documented — COMPLETE.`,
        citationIds: ["IP26_P14_DTPA_ADULT"],
      });
    } else {
      notes.push({
        antigen: "HPV",
        status: "MISSING_OR_CHECK",
        detail: `${hpvDoses.length} HPV dose(s) documented — verify completion of age-appropriate 2- or 3-dose series.`,
        citationIds: ["IP26_P14_DTPA_ADULT"],
      });
    }
  }

  // 4. Blurred / Travel / Passive-Ig alerts
  const travelDoses = active.filter((d) => d.tokens.includes("CHOLERA_ETEC_TRAVEL") || d.tokens.includes("MEN_ACWY_POLY"));
  if (travelDoses.length > 0) {
    notes.push({
      antigen: "Travel Vaccinations (Out of OKP Scope)",
      status: "INFO",
      detail: `${travelDoses.length} travel vaccination entry(ies) detected (excluded from OKP under Art. 12a Abs. 3 KLV).`,
      citationIds: ["KLV27_P20_EXCLUSIONS"],
    });
  }

  const passiveIgs = facts.doses.filter((d) => d.isPassiveIg);
  if (passiveIgs.length > 0) {
    notes.push({
      antigen: "Passive Immunoglobulin Excluded",
      status: "MISSING_OR_CHECK",
      detail: `${passiveIgs.length} passive immunoglobulin entry detected and EXCLUDED from active vaccine dose counts (Passive-Ig Guard).`,
      citationIds: ["IP26_P21_DT_TAB4"],
    });
  }

  return notes;
}
