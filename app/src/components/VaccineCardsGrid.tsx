"use client";

import React, { useState } from "react";
import {
  AlertOctagon,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Info,
  Map as MapIcon,
  ShieldAlert,
  Stethoscope,
  Syringe,
} from "lucide-react";
import {
  CANTONAL_PACK,
  PDF_HIGHLIGHTS_PACK,
  SOURCES_PACK,
  type CantonCode,
  type Locale,
  type VaccineId,
} from "@/data/schemas";
import {
  CLINICAL_STATUS_LABELS,
  formatChDate,
  OKP_LABELS,
  PERMISSION_LABELS,
  PROVENANCE_LABELS,
  UI_CHROME,
  UI_STRINGS,
  VACCINE_LABELS,
} from "@/engine/i18n";
import type {
  ClinicalStatus,
  EvaluationResult,
  NormalizedDose,
  OkpCoverage,
  PharmacyPermission,
  ProofNode,
  ProvenanceBadgeType,
  VaccineVerdict,
} from "@/engine/types";

interface VaccineCardsGridProps {
  result: EvaluationResult;
  locale: Locale;
  doses?: NormalizedDose[];
  vaccineFocus?: VaccineId[];
  onOpenCitation: (citationId: string) => void;
  onOpenCantonGrid: (vaccineId: VaccineId) => void;
  onOpenPatientCard?: () => void;
}

const DOC_SHORT_NAMES: Record<string, string> = {
  D01: "BAG Plan",
  D02: "KLV 2027",
  D03: "KLV Guide",
  D04: "pharmaSuisse",
  D05: "BAG RSV",
};

function summarizePlainVerdict(
  v: VaccineVerdict,
  canton: CantonCode,
  locale: Locale
): {
  headline: string;
  tone: "emerald" | "sky" | "amber" | "indigo";
} {
  const okpText = OKP_LABELS[locale][v.okpCoverage];
  const permText = PERMISSION_LABELS[locale][v.pharmacyPermission];
  const isDue =
    v.clinicalStatus === "DUE_NOW" ||
    v.clinicalStatus === "BOOSTER_DUE" ||
    v.clinicalStatus === "CATCH_UP_NEEDED";

  if (
    isDue &&
    (v.pharmacyPermission === "ALLOWED_TODAY" || v.pharmacyPermission === "FOLLOW_UP_ONLY_ALLOWED")
  ) {
    const map: Record<Locale, string> = {
      en: `Recommended now · Can give today in ${canton} pharmacy · ${okpText}`,
      de: `Jetzt empfohlen · Heute in Apotheke (${canton}) möglich · ${okpText}`,
      fr: `Recommandé maintenant · Possible en pharmacie (${canton}) · ${okpText}`,
      it: `Raccomandato ora · Possibile oggi in farmacia (${canton}) · ${okpText}`,
    };
    return { headline: map[locale], tone: "emerald" };
  }

  if (isDue) {
    const map: Record<Locale, string> = {
      en: `Medically due, ${permText.toLowerCase()} in ${canton} · ${okpText}`,
      de: `Medizinisch fällig, ${permText} (${canton}) · ${okpText}`,
      fr: `Médicalement dû, ${permText.toLowerCase()} (${canton}) · ${okpText}`,
      it: `Dovuto clinicamente, ${permText.toLowerCase()} (${canton}) · ${okpText}`,
    };
    return { headline: map[locale], tone: "indigo" };
  }

  if (v.clinicalStatus === "NOT_INDICATED" && v.pharmacyPermission === "ALLOWED_TODAY") {
    const map: Record<Locale, string> = {
      en: `Optional on customer request · Legal in ${canton} pharmacy · ${okpText} (not routinely needed at this age)`,
      de: `Auf Kundenwunsch möglich · In Apotheke (${canton}) erlaubt · ${okpText}`,
      fr: `Possible sur demande · Autorisé en pharmacie (${canton}) · ${okpText}`,
      it: `Possibile su richiesta · Consentito in farmacia (${canton}) · ${okpText}`,
    };
    return { headline: map[locale], tone: "sky" };
  }

  if (v.clinicalStatus === "INFORMATION_MISSING") {
    const map: Record<Locale, string> = {
      en: "Answer the quick follow-up question above to finalize",
      de: "Bitte oben die kurze Rückfrage beantworten",
      fr: "Répondez à la question rapide ci-dessus",
      it: "Rispondere alla breve domanda qui sopra",
    };
    return { headline: map[locale], tone: "amber" };
  }

  if (v.clinicalStatus === "UP_TO_DATE" || v.clinicalStatus === "TOO_EARLY") {
    const dueNote = v.nextDueDateIso
      ? ` — next due ${formatChDate(v.nextDueDateIso)}`
      : "";
    return {
      headline: `${CLINICAL_STATUS_LABELS[locale][v.clinicalStatus]}${dueNote}`,
      tone: "emerald",
    };
  }

  return {
    headline: `${CLINICAL_STATUS_LABELS[locale][v.clinicalStatus]} · ${canton}: ${permText} · ${okpText}`,
    tone: "amber",
  };
}

export function VaccineCardsGrid({
  result,
  locale,
  doses = [],
  vaccineFocus = [],
  onOpenCitation,
  onOpenCantonGrid,
  onOpenPatientCard,
}: VaccineCardsGridProps) {
  const t = UI_STRINGS[locale];
  const c = UI_CHROME[locale];
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});
  const [expandedProofs, setExpandedProofs] = useState<Record<string, boolean>>({});
  const [expandedTimelineFormula, setExpandedTimelineFormula] = useState<Record<string, boolean>>({});
  const [showSecondaryCards, setShowSecondaryCards] = useState(false);

  const toggleDetails = (id: string) => {
    setExpandedDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleProof = (id: string) => {
    setExpandedProofs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isActionable = (s: ClinicalStatus) =>
    s === "DUE_NOW" || s === "BOOSTER_DUE" || s === "CATCH_UP_NEEDED";

  const sortedVerdicts = [...result.verdicts].sort((a, b) => {
    const aFocus = vaccineFocus.includes(a.vaccineId) ? 0 : 1;
    const bFocus = vaccineFocus.includes(b.vaccineId) ? 0 : 1;
    if (aFocus !== bFocus) return aFocus - bFocus;
    return a.priorityRank - b.priorityRank;
  });

  // Split into Primary (Asked, Due Now, Needs Clarification, or Conflict) vs Secondary (Not Routine / Already Protected)
  const primaryVerdicts = sortedVerdicts.filter(
    (v) =>
      vaccineFocus.includes(v.vaccineId) ||
      isActionable(v.clinicalStatus) ||
      v.clinicalStatus === "INFORMATION_MISSING" ||
      v.clinicalStatus === "TOO_EARLY" ||
      v.conflicts.length > 0
  );
  const secondaryVerdicts = sortedVerdicts.filter((v) => !primaryVerdicts.includes(v));

  const focusedVerdicts = result.verdicts.filter((v) => vaccineFocus.includes(v.vaccineId));

  const todayPharmacyList = result.verdicts.filter(
    (v) =>
      isActionable(v.clinicalStatus) &&
      (v.pharmacyPermission === "ALLOWED_TODAY" ||
        v.pharmacyPermission === "FOLLOW_UP_ONLY_ALLOWED")
  );
  const doctorOrRxList = result.verdicts.filter(
    (v) =>
      isActionable(v.clinicalStatus) &&
      v.pharmacyPermission !== "ALLOWED_TODAY" &&
      v.pharmacyPermission !== "FOLLOW_UP_ONLY_ALLOWED"
  );
  const upToDateOrOptionalList = result.verdicts.filter(
    (v) =>
      v.clinicalStatus === "UP_TO_DATE" ||
      v.clinicalStatus === "TOO_EARLY" ||
      v.clinicalStatus === "NOT_INDICATED"
  );

  const directAnswerHeading: Record<Locale, string> = {
    en: "Direct Answer to Customer's Question",
    de: "Direkte Antwort auf die Kundenfrage",
    fr: "Réponse directe à la question du client",
    it: "Risposta diretta alla domanda del cliente",
  };

  const primarySectionTitle: Record<Locale, string> = {
    en: "Recommended / Actionable Vaccines",
    de: "Empfohlene / relevante Impfungen",
    fr: "Vaccins recommandés / à vérifier",
    it: "Vaccini raccomandati / rilevanti",
  };

  const secondaryToggleText: Record<Locale, { show: string; hide: string }> = {
    en: {
      show: `Show ${secondaryVerdicts.length} other vaccines (already protected or not routinely needed)`,
      hide: "Hide other non-routine vaccines",
    },
    de: {
      show: `${secondaryVerdicts.length} weitere Impfungen anzeigen (geschützt oder keine Routine)`,
      hide: "Weitere Impfungen ausblenden",
    },
    fr: {
      show: `Afficher ${secondaryVerdicts.length} autres vaccins (à jour ou non routiniers)`,
      hide: "Masquer les autres vaccins",
    },
    it: {
      show: `Mostra altri ${secondaryVerdicts.length} vaccini (aggiornati o non di routine)`,
      hide: "Nascondi gli altri vaccini",
    },
  };

  const infovacUrl =
    SOURCES_PACK.externalLinks.find((l) => l.id === "L01")?.url ?? "https://www.infovac.ch";
  const swissmedicUrl =
    SOURCES_PACK.externalLinks.find((l) => l.id === "L02")?.url ?? "https://www.swissmedicinfo.ch";

  const activeMandatoryDoses = doses.filter(
    (d) =>
      !d.isCrossedOut &&
      !d.isPassiveIg &&
      d.vaccineId !== "bonus" &&
      d.vaccineId !== "unknown"
  );

  const timelineItems = result.verdicts
    .map((v) => {
      const vDoses = activeMandatoryDoses
        .filter((d) => d.vaccineId === v.vaccineId)
        .sort((a, b) => (a.dateIso ?? "").localeCompare(b.dateIso ?? ""));
      const hasFutureOrFormula =
        vDoses.length > 0 || Boolean(v.nextDueDateIso) || Boolean(v.eligibleForQrReminder);
      if (!hasFutureOrFormula || activeMandatoryDoses.length === 0) return null;
      const lastIso = vDoses.at(-1)?.dateIso ?? null;
      const nextIso = v.nextDueDateIso ?? v.eligibleForQrReminder?.dueDateIso ?? null;
      return {
        verdict: v,
        doseCount: vDoses.length,
        lastIso,
        nextIso,
        formulas: v.proofTree.formulaSteps ?? [],
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const timelineCopy: Record<
    Locale,
    {
      title: string;
      dosesWord: string;
      lastLabel: string;
      nextLabel: string;
      formulaBtn: string;
      hideFormulaBtn: string;
    }
  > = {
    en: {
      title: "Booklet Schedule & Next-Dose Calculation",
      dosesWord: "dose(s)",
      lastLabel: "Last",
      nextLabel: "Next",
      formulaBtn: "Show calculation",
      hideFormulaBtn: "Hide math",
    },
    de: {
      title: "Impfausweis-Zeitplan & Berechnung der nächsten Dosis",
      dosesWord: "Dosis/Dosen",
      lastLabel: "Zuletzt",
      nextLabel: "Nächste",
      formulaBtn: "Berechnung zeigen",
      hideFormulaBtn: "Ausblenden",
    },
    fr: {
      title: "Calendrier du carnet & calcul de la prochaine dose",
      dosesWord: "dose(s)",
      lastLabel: "Dernière",
      nextLabel: "Prochaine",
      formulaBtn: "Voir le calcul",
      hideFormulaBtn: "Masquer",
    },
    it: {
      title: "Calendario del libretto & calcolo della prossima dose",
      dosesWord: "dose/i",
      lastLabel: "Ultima",
      nextLabel: "Prossima",
      formulaBtn: "Mostra calcolo",
      hideFormulaBtn: "Nascondi",
    },
  };
  const tl = timelineCopy[locale];

  return (
    <div className="space-y-4">
      {/* Direct Plain-Language Answer Card when Customer Asked About Specific Vaccine(s) */}
      {focusedVerdicts.length > 0 && (
        <div className="rounded-2xl border-2 border-sky-400 bg-white p-4 shadow-xs sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-extrabold text-white">
              {directAnswerHeading[locale]}
            </span>
            {onOpenPatientCard && (
              <button
                type="button"
                onClick={onOpenPatientCard}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-emerald-700"
              >
                {t.patientCardBtn} →
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {focusedVerdicts.map((fv) => {
              const summary = summarizePlainVerdict(fv, result.pharmacyCanton, locale);
              const toneCls =
                summary.tone === "emerald"
                  ? "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                  : summary.tone === "indigo"
                  ? "border-indigo-200 bg-indigo-50/70 text-indigo-950"
                  : summary.tone === "amber"
                  ? "border-amber-200 bg-amber-50/70 text-amber-950"
                  : "border-sky-200 bg-sky-50/70 text-sky-950";
              return (
                <div key={fv.vaccineId} className={`rounded-xl border p-3.5 ${toneCls}`}>
                  <div className="text-sm font-extrabold">
                    {VACCINE_LABELS[locale][fv.vaccineId].name}
                  </div>
                  <div className="mt-1 text-xs font-semibold leading-relaxed">
                    {summary.headline}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Clean 3-Box Summary Strip */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
              {c.triageTodayPharmacy}
            </span>
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-extrabold text-white">
              {todayPharmacyList.length}
            </span>
          </div>
          <div className="mt-1 truncate text-xs font-semibold text-emerald-950">
            {todayPharmacyList.length > 0
              ? todayPharmacyList.map((v) => VACCINE_LABELS[locale][v.vaccineId].short).join(" · ")
              : "None due today"}
          </div>
        </div>

        <div className="rounded-xl border border-indigo-200 bg-indigo-50/80 px-4 py-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-indigo-800">
              <Stethoscope className="h-3 w-3" />
              {c.triageDoctorOrRx}
            </span>
            <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-extrabold text-white">
              {doctorOrRxList.length}
            </span>
          </div>
          <div className="mt-1 truncate text-xs font-semibold text-indigo-950">
            {doctorOrRxList.length > 0
              ? doctorOrRxList.map((v) => VACCINE_LABELS[locale][v.vaccineId].short).join(" · ")
              : "None"}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Protected / Not Routine
            </span>
            <span className="rounded-full bg-slate-700 px-2 py-0.5 text-xs font-extrabold text-white">
              {upToDateOrOptionalList.length}
            </span>
          </div>
          <div className="mt-1 truncate text-xs font-medium text-slate-600">
            {upToDateOrOptionalList.length > 0
              ? upToDateOrOptionalList
                  .map((v) => VACCINE_LABELS[locale][v.vaccineId].short)
                  .join(" · ")
              : "—"}
          </div>
        </div>
      </div>

      {/* Booklet Next-Dose Timeline & 1-Click Date Calculation Strip (GSK Slide 9 Part B) */}
      {timelineItems.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
            <Calendar className="h-3.5 w-3.5 text-sky-600" />
            {tl.title}
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
            {timelineItems.map(({ verdict: v, doseCount, lastIso, nextIso, formulas }) => {
              const mathOpen = Boolean(expandedTimelineFormula[v.vaccineId]);
              return (
                <div
                  key={v.vaccineId}
                  className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-3 py-2.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold text-slate-900">
                        {VACCINE_LABELS[locale][v.vaccineId].short}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {doseCount > 0
                          ? `${doseCount} ${tl.dosesWord}${
                              lastIso ? ` · ${tl.lastLabel}: ${formatChDate(lastIso)}` : ""
                            }`
                          : "0 documented"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${clinicalPillStyle(
                          v.clinicalStatus
                        )}`}
                      >
                        {nextIso &&
                        (v.clinicalStatus === "TOO_EARLY" || v.clinicalStatus === "UP_TO_DATE")
                          ? `${tl.nextLabel}: ${formatChDate(nextIso)}`
                          : CLINICAL_STATUS_LABELS[locale][v.clinicalStatus]}
                      </span>
                      {formulas.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedTimelineFormula((prev) => ({
                              ...prev,
                              [v.vaccineId]: !prev[v.vaccineId],
                            }))
                          }
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-sky-700 hover:bg-sky-50"
                        >
                          {mathOpen ? tl.hideFormulaBtn : tl.formulaBtn}
                        </button>
                      )}
                    </div>
                  </div>

                  {mathOpen && formulas.length > 0 && (
                    <ul className="mt-2 space-y-0.5 rounded-lg bg-slate-900 p-2 font-mono text-[10px] text-emerald-300">
                      {formulas.map((step, sIdx) => (
                        <li key={sIdx}>⇒ {step}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Allergy Alert Banner */}
      {result.allergyAlert && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-950">
          <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <div>{result.allergyAlert}</div>
        </div>
      )}

      {/* Compact Same-Day Co-Administration Note (only when >=2 vaccines are due today or blood thinners) */}
      {(result.coAdmin.sameDayVaccineIds.length >= 2 || result.coAdmin.anticoagulationImRule) && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 text-xs text-emerald-950">
          <div className="flex flex-wrap items-center gap-2">
            <Syringe className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span className="font-bold">{t.coAdminTitle}:</span>
            <span>{result.coAdmin.siteSpacingInstruction}</span>
          </div>
          {result.coAdmin.citationIds[0] && (
            <CitationChip cid={result.coAdmin.citationIds[0]} onClick={onOpenCitation} />
          )}
        </div>
      )}

      {/* Primary Actionable / Asked Vaccine Cards (Compact 1-Line Summary by Default!) */}
      {primaryVerdicts.length > 0 && (
        <div className="space-y-2.5">
          <div className="px-0.5 text-xs font-bold uppercase tracking-wide text-slate-500">
            {primarySectionTitle[locale]} ({primaryVerdicts.length})
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {primaryVerdicts.map((v) => (
              <CompactVaccineCard
                key={v.vaccineId}
                verdict={v}
                canton={result.pharmacyCanton}
                locale={locale}
                isFocused={vaccineFocus.includes(v.vaccineId)}
                detailsOpen={Boolean(expandedDetails[v.vaccineId] || v.conflicts.length > 0)}
                proofOpen={Boolean(expandedProofs[v.vaccineId])}
                onToggleDetails={() => toggleDetails(v.vaccineId)}
                onToggleProof={() => toggleProof(v.vaccineId)}
                onOpenCitation={onOpenCitation}
                onOpenCantonGrid={() => onOpenCantonGrid(v.vaccineId)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Secondary Non-Routine / Already Protected Vaccines (Collapsed Behind 1 Click!) */}
      {secondaryVerdicts.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => setShowSecondaryCards((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-2xs hover:bg-slate-50"
          >
            {showSecondaryCards ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                {secondaryToggleText[locale].hide}
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                {secondaryToggleText[locale].show}
              </>
            )}
          </button>

          {showSecondaryCards && (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {secondaryVerdicts.map((v) => (
                <CompactVaccineCard
                  key={v.vaccineId}
                  verdict={v}
                  canton={result.pharmacyCanton}
                  locale={locale}
                  isFocused={false}
                  detailsOpen={Boolean(expandedDetails[v.vaccineId])}
                  proofOpen={Boolean(expandedProofs[v.vaccineId])}
                  onToggleDetails={() => toggleDetails(v.vaccineId)}
                  onToggleProof={() => toggleProof(v.vaccineId)}
                  onOpenCitation={onOpenCitation}
                  onOpenCantonGrid={() => onOpenCantonGrid(v.vaccineId)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bonus Booklet History Strip (MMR, Hep B, HPV, Travel) */}
      {result.bonusHistory.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
          <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
            <Info className="h-3.5 w-3.5 text-sky-600" />
            {t.bonusHistoryTitle}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {result.bonusHistory.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">{item.antigen}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        item.status === "COMPLETE"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status === "MISSING_OR_CHECK"
                          ? "bg-amber-100 text-amber-900"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-600">{item.detail}</p>
                </div>
                {item.citationIds[0] && (
                  <div>
                    <CitationChip cid={item.citationIds[0]} onClick={onOpenCitation} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Official Swiss Reference Footer (All 4 Approved Portals: Infovac, Swissmedicinfo, BAG Plan, BAG OKP) */}
      <div className="flex flex-wrap items-center justify-end gap-4 px-1 pt-2 text-xs text-slate-400">
        {SOURCES_PACK.externalLinks.map((lnk) => (
          <a
            key={lnk.id}
            href={lnk.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-500 hover:text-sky-700 hover:underline"
          >
            {lnk.title}
            <ExternalLink className="h-3 w-3" />
          </a>
        ))}
      </div>
    </div>
  );
}

function CompactVaccineCard({
  verdict: v,
  canton,
  locale,
  isFocused,
  detailsOpen,
  proofOpen,
  onToggleDetails,
  onToggleProof,
  onOpenCitation,
  onOpenCantonGrid,
}: {
  verdict: VaccineVerdict;
  canton: CantonCode;
  locale: Locale;
  isFocused: boolean;
  detailsOpen: boolean;
  proofOpen: boolean;
  onToggleDetails: () => void;
  onToggleProof: () => void;
  onOpenCitation: (cid: string) => void;
  onOpenCantonGrid: () => void;
}) {
  const t = UI_STRINGS[locale];
  const c = UI_CHROME[locale];
  const label = VACCINE_LABELS[locale][v.vaccineId];
  const plainSummary = summarizePlainVerdict(v, canton, locale);
  const cantonRule = CANTONAL_PACK.rules.find(
    (r) => r.cantonCode === canton && r.vaccineId === v.vaccineId
  );

  const whyBtnText: Record<Locale, { show: string; hide: string }> = {
    en: { show: "Why & Official PDF Proof", hide: "Hide Legal & PDF Details" },
    de: { show: "Begründung & PDF-Beleg", hide: "Details ausblenden" },
    fr: { show: "Pourquoi & Preuve PDF", hide: "Masquer les détails" },
    it: { show: "Perché & Prova PDF", hide: "Nascondi dettagli" },
  };

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border bg-white p-4 transition-all ${
        isFocused
          ? "border-sky-400 ring-1 ring-sky-200 shadow-xs"
          : v.conflicts.length > 0
          ? "border-red-300 shadow-xs"
          : "border-slate-200/90 shadow-2xs"
      }`}
    >
      <div className="space-y-2.5">
        {/* Row 1: Title + ASKED badge */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">{label.name}</h3>
              {isFocused && (
                <span className="rounded bg-sky-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  ASKED
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-500">{v.recommendedGenericClass}</p>
          </div>
          <button
            type="button"
            onClick={onOpenCantonGrid}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900"
            title="Compare across all 26 Swiss cantons"
          >
            <MapIcon className="h-3 w-3" />
            26 CH
          </button>
        </div>

        {/* Row 2: 3 Clean Status Pills */}
        <div className="flex flex-wrap gap-1.5">
          <span
            className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-bold ${clinicalPillStyle(
              v.clinicalStatus
            )}`}
          >
            {CLINICAL_STATUS_LABELS[locale][v.clinicalStatus]}
            {v.nextDueDateIso &&
              (v.clinicalStatus === "TOO_EARLY" || v.clinicalStatus === "UP_TO_DATE") && (
                <span className="ml-1 inline-flex items-center gap-0.5 font-mono text-[10px] opacity-90">
                  <Calendar className="h-2.5 w-2.5" />
                  {formatChDate(v.nextDueDateIso)}
                </span>
              )}
          </span>

          <span
            className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-bold ${permissionPillStyle(
              v.pharmacyPermission
            )}`}
          >
            {canton}: {PERMISSION_LABELS[locale][v.pharmacyPermission]}
          </span>

          <span
            className={`inline-flex items-center rounded-lg px-2.5 py-0.5 text-xs font-bold ${okpPillStyle(
              v.okpCoverage
            )}`}
          >
            {OKP_LABELS[locale][v.okpCoverage]}
          </span>
        </div>

        {/* Row 3: Single Plain-Language Takeaway Sentence */}
        <p className="text-xs font-medium leading-relaxed text-slate-700">
          {plainSummary.headline}
        </p>

        {/* Conflict Alert (auto-shown if an official conflict exists) */}
        {v.conflicts.map((conflict) => (
          <div
            key={conflict.id}
            className="rounded-xl border border-red-200 bg-red-50/80 p-3 text-xs"
          >
            <div className="mb-1 flex items-center gap-1.5 font-bold text-red-900">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />
              {conflict.titleKey}
            </div>
            <p className="text-[11px] font-medium text-red-950">
              {conflict.governingRuleSummary}
            </p>
          </div>
        ))}
      </div>

      {/* Row 4: Clean Toggle for Legal Breakdown & Highlighted PDF Proof */}
      <div className="mt-3 border-t border-slate-100 pt-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onToggleDetails}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900"
          >
            {detailsOpen ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                {whyBtnText[locale].hide}
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                {whyBtnText[locale].show}
              </>
            )}
          </button>

          {/* Show 1 primary PDF proof chip right on the closed footer for instant 1-click access */}
          {!detailsOpen && v.citationIds[0] && (
            <CitationChip cid={v.citationIds[0]} onClick={onOpenCitation} />
          )}
        </div>

        {/* Collapsible 3-Layer Legal Details + All PDF Proof Chips */}
        {detailsOpen && (
          <div className="mt-3 space-y-2.5 rounded-xl bg-slate-50/80 p-3 text-xs">
            <div
              className={`flex flex-wrap items-center justify-between gap-2 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${provenanceStyle(
                v.provenanceBadge
              )}`}
            >
              <div className="flex min-w-0 items-center gap-1.5">
                {v.provenanceBadge === "CANTONAL_CONFIRMED" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>{PROVENANCE_LABELS[locale][v.provenanceBadge]}</span>
                <span className="truncate font-normal opacity-80">— {v.provenanceDetail}</span>
              </div>
              {cantonRule?.sourceUrl?.startsWith("http") && (
                <a
                  href={cantonRule.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 underline hover:opacity-80"
                >
                  {canton} Source ({cantonRule.sourceDate || "02.12.2026"})
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>

            <div className="space-y-1.5 leading-relaxed text-slate-700">
              <p>
                <strong className="text-slate-900">{c.layer1Clinical}:</strong> {v.clinicalReason}
              </p>
              <p>
                <strong className="text-slate-900">
                  {c.layer2Cantonal} ({canton}):
                </strong>{" "}
                {v.cantonalReason}
              </p>
              <p>
                <strong className="text-slate-900">{c.layer3Okp}:</strong> {v.okpReason}
              </p>
            </div>

            {v.actionNotes.length > 0 && (
              <ul className="space-y-1 border-t border-slate-200/70 pt-2 text-[11px] text-slate-600">
                {v.actionNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="font-bold text-sky-600">›</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2">
              <div className="flex flex-wrap gap-1">
                {v.citationIds.map((cid) => (
                  <CitationChip key={cid} cid={cid} onClick={onOpenCitation} />
                ))}
              </div>
              <button
                type="button"
                onClick={onToggleProof}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-800"
              >
                {proofOpen ? t.hideCalculation : t.showCalculation}
              </button>
            </div>

            {proofOpen && (
              <div className="rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] text-slate-100">
                <ProofTreeView node={v.proofTree} depth={0} />
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function ProofTreeView({ node, depth }: { node: ProofNode; depth: number }) {
  return (
    <div className={depth > 0 ? "mt-2 border-l border-slate-700 pl-3" : ""}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-bold text-sky-300">
          {node.ruleId}
        </span>
        <span className="font-semibold text-white">{node.label}</span>
      </div>
      {node.formulaSteps && node.formulaSteps.length > 0 && (
        <ul className="mt-1 space-y-0.5 text-[10px] text-emerald-300">
          {node.formulaSteps.map((s, i) => (
            <li key={i}>⇒ {s}</li>
          ))}
        </ul>
      )}
      {node.children?.map((ch, idx) => (
        <ProofTreeView key={idx} node={ch} depth={depth + 1} />
      ))}
    </div>
  );
}

function CitationChip({
  cid,
  onClick,
}: {
  cid: string;
  onClick: (cid: string) => void;
}) {
  const entry = PDF_HIGHLIGHTS_PACK.citations[cid];
  const docTitle = entry ? DOC_SHORT_NAMES[entry.docId] ?? entry.docId : "PDF";
  const shortLabel = entry ? `${docTitle} p.${entry.page}` : "PDF Proof";

  return (
    <button
      type="button"
      onClick={() => onClick(cid)}
      className="inline-flex items-center gap-1 rounded-md border border-amber-300/90 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-950 transition-colors hover:bg-amber-200"
      title={entry?.label ?? cid}
    >
      <FileText className="h-2.5 w-2.5 text-amber-700" />
      {shortLabel}
    </button>
  );
}

function clinicalPillStyle(status: ClinicalStatus): string {
  switch (status) {
    case "DUE_NOW":
    case "BOOSTER_DUE":
    case "CATCH_UP_NEEDED":
      return "bg-sky-600 text-white";
    case "TOO_EARLY":
      return "bg-amber-100 text-amber-950 ring-1 ring-amber-300";
    case "UP_TO_DATE":
      return "bg-emerald-100 text-emerald-900 ring-1 ring-emerald-200";
    case "INFORMATION_MISSING":
      return "bg-amber-500 text-white";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

function permissionPillStyle(perm: PharmacyPermission): string {
  switch (perm) {
    case "ALLOWED_TODAY":
      return "bg-emerald-600 text-white";
    case "FOLLOW_UP_ONLY_ALLOWED":
      return "bg-teal-100 text-teal-900 ring-1 ring-teal-300";
    case "CONFLICT_VERIFY":
      return "bg-red-600 text-white";
    case "DOCTOR_OR_RX_NEEDED":
    case "NOT_IN_CANTONAL_LIST":
      return "bg-red-100 text-red-900 ring-1 ring-red-200";
  }
}

function okpPillStyle(cov: OkpCoverage): string {
  switch (cov) {
    case "OKP_FRANCHISE_FREE_10PCT_COPAY":
      return "bg-emerald-50 text-emerald-900 ring-1 ring-emerald-300";
    case "RECOMMENDED_SELF_PAY":
      return "bg-amber-50 text-amber-950 ring-1 ring-amber-300";
    case "UVG_MV_PRIORITY":
      return "bg-orange-100 text-orange-950 ring-1 ring-orange-300";
    case "OKP_ONLY_WITH_DOCTOR_ORDER":
      return "bg-indigo-50 text-indigo-900 ring-1 ring-indigo-200";
    default:
      return "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
  }
}

function provenanceStyle(badge: ProvenanceBadgeType): string {
  switch (badge) {
    case "CANTONAL_CONFIRMED":
      return "bg-emerald-50/70 text-emerald-900";
    case "CANTONAL_PREVAILS_OVER_PHARMASUISSE":
      return "bg-red-50 text-red-900 ring-1 ring-red-200";
    case "FEDERAL_DOC_CONFLICT":
      return "bg-purple-50 text-purple-900 ring-1 ring-purple-200";
    case "PHARMASUISSE_ONLY_OR_OLDER":
      return "bg-amber-50 text-amber-950 ring-1 ring-amber-200";
  }
}
