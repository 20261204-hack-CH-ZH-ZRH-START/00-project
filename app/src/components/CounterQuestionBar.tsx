"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Loader2,
  Search,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { MANDATORY_VACCINE_IDS, type Locale, type VaccineId } from "@/data/schemas";
import { MISSING_FACT_PROMPTS, UI_CHROME, UI_STRINGS } from "@/engine/i18n";
import type { CkdStage, NormalizedDose, PatientFacts } from "@/engine/types";
import {
  SAMPLE_COUNTER_PROMPTS,
  type SlotExtractionResponse,
} from "@/lib/ocr/slotFallback";
import { VoiceMicButton } from "@/components/VoiceMicButton";

interface CounterQuestionBarProps {
  locale: Locale;
  facts: PatientFacts;
  missingFacts: string[];
  onPatchFacts: (
    patch: Partial<PatientFacts>,
    fieldLabel: string,
    prevVal: string,
    nextVal: string,
    suppressDiff?: boolean
  ) => void;
  onUpdateDose?: (
    doseId: string,
    patch: Partial<NormalizedDose>,
    actionLabel?: string
  ) => void;
  onAutoLocale?: (loc: Locale) => void;
}

export function CounterQuestionBar({
  locale,
  facts,
  missingFacts,
  onPatchFacts,
  onUpdateDose,
  onAutoLocale,
}: CounterQuestionBarProps) {
  const t = UI_STRINGS[locale];
  const c = UI_CHROME[locale];
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastMeta, setLastMeta] = useState<{
    mode: string;
    labels: string[];
  } | null>(null);
  const [showAdvancedChips, setShowAdvancedChips] = useState(false);

  const isFollowUpActive = MANDATORY_VACCINE_IDS.some(
    (vid: VaccineId) => facts.isFollowUpDoseOverride?.[vid] === true
  );

  const hasActiveAdvancedFlag = Boolean(
    isFollowUpActive ||
      facts.autoimmuneDisease ||
      facts.rsvVeryHighRisk18to64 ||
      (facts.ckdStage && facts.ckdStage !== "none") ||
      facts.cocooningInfantContact ||
      facts.woundInjury ||
      facts.anticoagulation ||
      facts.wantsPolioCombination ||
      facts.wantsHighDoseFlu ||
      facts.menBSingleCasePep ||
      facts.hasVaccinationRecord === false ||
      facts.acuteFeverOrContraindication
  );
  const advancedExpanded = showAdvancedChips || hasActiveAdvancedFlag;

  const detectedPrefix: Record<Locale, string> = {
    en: "Detected",
    de: "Erkannt",
    fr: "Détecté",
    it: "Rilevato",
  };

  const runExtraction = async (textToParse: string) => {
    const trimmed = textToParse.trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      const res = await fetch("/api/extract-slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed, locale }),
      });
      if (res.ok) {
        const data = (await res.json()) as SlotExtractionResponse;
        setLastMeta({
          mode:
            data.mode === "live_gemini"
              ? `${detectedPrefix[locale]} (${data.modelUsed})`
              : detectedPrefix[locale],
          labels: data.extractedLabels,
        });
        if (data.detectedLocale && onAutoLocale) {
          onAutoLocale(data.detectedLocale);
        }
        onPatchFacts(
          data.patch,
          "Customer Question",
          "Previous profile",
          data.extractedLabels.slice(0, 3).join(", ") || "Updated",
          true
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleBool = (
    key: keyof PatientFacts,
    label: string,
    current: boolean | null | undefined
  ) => {
    const next = !current;
    onPatchFacts(
      { [key]: next } as Partial<PatientFacts>,
      label,
      current === null || current === undefined ? "Unknown" : current ? "Yes" : "No",
      next ? "Yes" : "No"
    );
  };

  const handleToggleFollowUp = () => {
    if (isFollowUpActive) {
      onPatchFacts(
        { isFollowUpDoseOverride: {} },
        "Follow-Up Dose",
        "Dose 2+",
        "First / Standard"
      );
    } else {
      const ov: Partial<Record<VaccineId, boolean>> = {};
      for (const vid of MANDATORY_VACCINE_IDS) ov[vid] = true;
      onPatchFacts(
        { isFollowUpDoseOverride: ov },
        "Follow-Up Dose",
        "First / Standard",
        "Dose 2+ (Follow-Up)"
      );
    }
  };

  const handleHealthyAdult = () => {
    onPatchFacts(
      {
        pregnant: false,
        immunodeficiency: false,
        severeImmunodeficiency: false,
        autoimmuneDisease: false,
        chronicRiskFactor: false,
        rsvVeryHighRisk18to64: false,
        ckdStage: "none",
        careHomeResident: false,
        activeShinglesRash: false,
        acuteFeverOrContraindication: false,
      },
      "Clinical Profile",
      "Custom / Unknown",
      "Healthy Adult Baseline"
    );
  };

  return (
    <section className="no-print space-y-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
      {/* Search / Question Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runExtraction(query);
        }}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.questionPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-slate-50/70 py-2.5 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
          />
          <VoiceMicButton
            locale={locale}
            onTranscriptChange={(txt) => setQuery(txt)}
            onFinalSubmit={(txt) => void runExtraction(txt)}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 disabled:opacity-50"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {t.parseQuestionBtn}
        </button>
      </form>

      {/* Sample Jury Stress Prompts */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          {t.sampleQuestionsLabel}
        </span>
        {SAMPLE_COUNTER_PROMPTS.map((sample) => {
          const localizedQuery = sample.localizedQueries[locale] ?? sample.query;
          return (
            <button
              key={sample.id}
              type="button"
              onClick={() => {
                setQuery(localizedQuery);
                void runExtraction(localizedQuery);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900"
            >
              <span>{sample.label}</span>
              <span className="rounded bg-slate-200/80 px-1.5 py-0.2 text-[10px] font-semibold text-slate-600">
                {sample.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Extraction Feedback Pill */}
      {lastMeta && lastMeta.labels.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-emerald-50/70 px-3 py-1.5 text-xs text-emerald-900 ring-1 ring-emerald-200/70">
          <span className="font-semibold">{lastMeta.mode}:</span>
          {lastMeta.labels.map((lbl, idx) => (
            <span
              key={idx}
              className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-800 shadow-2xs ring-1 ring-emerald-200"
            >
              {lbl}
            </span>
          ))}
        </div>
      )}

      {/* Glass-Box 1-Click Editable Fact Chips */}
      <div className="border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Age Input Chip (clears dobIso so manual counter override always wins!) */}
          <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
            <span>Age:</span>
            <input
              type="number"
              min={0}
              max={115}
              value={facts.age ?? ""}
              placeholder="?"
              onChange={(e) => {
                const raw = e.target.value;
                const nextAge = raw === "" ? null : Math.max(0, Math.min(115, parseInt(raw, 10)));
                onPatchFacts(
                  { age: Number.isNaN(nextAge as number) ? null : nextAge, dobIso: null },
                  "Age",
                  String(facts.age ?? "?"),
                  String(nextAge ?? "?")
                );
              }}
              className="w-12 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-center font-mono text-xs font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
            />
          </label>

          {/* Healthy Adult Shortcut */}
          <button
            type="button"
            onClick={handleHealthyAdult}
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            <UserCheck className="h-3.5 w-3.5" />
            {t.healthyAdultBtn}
          </button>

          {/* Primary Everyday Clinical Chips */}
          <FactToggleChip
            active={facts.pregnant === true}
            label="Pregnant"
            onClick={() => toggleBool("pregnant", "Pregnant", facts.pregnant)}
          />
          {facts.pregnant && (
            <>
              <label className="inline-flex items-center gap-1 rounded-lg border border-pink-200 bg-pink-50 px-2 py-1 text-xs font-semibold text-pink-900">
                Week:
                <input
                  type="number"
                  step="0.1"
                  min={1}
                  max={43}
                  value={facts.pregnancyWeeks ?? ""}
                  placeholder="34"
                  onChange={(e) => {
                    const v = e.target.value ? parseFloat(e.target.value) : null;
                    onPatchFacts(
                      { pregnancyWeeks: v },
                      "Pregnancy Week",
                      String(facts.pregnancyWeeks ?? "?"),
                      String(v ?? "?")
                    );
                  }}
                  className="w-13 rounded border border-pink-300 bg-white px-1 py-0.5 text-center text-xs"
                />
              </label>
              <label className="inline-flex items-center gap-1 rounded-lg border border-pink-200 bg-pink-50 px-2 py-1 text-xs font-semibold text-pink-900">
                Due Month:
                <select
                  value={facts.eddMonth ?? ""}
                  onChange={(e) => {
                    const v = e.target.value ? parseInt(e.target.value, 10) : null;
                    onPatchFacts(
                      { eddMonth: v },
                      "Due Month",
                      String(facts.eddMonth ?? "?"),
                      String(v ?? "?")
                    );
                  }}
                  className="rounded border border-pink-300 bg-white px-1 py-0.5 text-xs"
                >
                  <option value="">?</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((m) => (
                    <option key={m} value={m}>
                      M{m}
                    </option>
                  ))}
                </select>
              </label>
              <FactToggleChip
                active={facts.priorMaternalRsv === true}
                label="Had RSV in Prior Pregnancy"
                tone="amber"
                onClick={() =>
                  toggleBool("priorMaternalRsv", "Prior Maternal RSV", facts.priorMaternalRsv)
                }
              />
            </>
          )}

          <FactToggleChip
            active={facts.chronicRiskFactor === true}
            label="Chronic Condition (Heart/Lung/Diabetes)"
            tone="sky"
            onClick={() =>
              toggleBool("chronicRiskFactor", "Chronic Condition", facts.chronicRiskFactor)
            }
          />
          <FactToggleChip
            active={facts.immunodeficiency === true}
            label="Weakened Immunity"
            tone="red"
            onClick={() =>
              toggleBool("immunodeficiency", "Weakened Immunity", facts.immunodeficiency)
            }
          />

          <button
            type="button"
            onClick={() => setShowAdvancedChips((v) => !v)}
            className="ml-auto inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            <SlidersHorizontal className="h-3 w-3" />
            {advancedExpanded ? "Fewer clinical options" : "More clinical options"}
            {advancedExpanded ? (
              <ChevronUp className="h-3 w-3" />
            ) : (
              <ChevronDown className="h-3 w-3" />
            )}
          </button>
        </div>

        {/* Collapsible Specialist Clinical Situations */}
        {advancedExpanded && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/60 p-2.5">
            <FactToggleChip
              active={isFollowUpActive}
              label={c.followUpChipLabel}
              tone="sky"
              onClick={handleToggleFollowUp}
            />
            <FactToggleChip
              active={facts.autoimmuneDisease === true}
              label="Autoimmune Condition"
              tone="amber"
              onClick={() =>
                toggleBool("autoimmuneDisease", "Autoimmune Condition", facts.autoimmuneDisease)
              }
            />
            <FactToggleChip
              active={Boolean(facts.rsvVeryHighRisk18to64)}
              label="Severe RSV Risk (18–64)"
              tone="sky"
              onClick={() =>
                toggleBool(
                  "rsvVeryHighRisk18to64",
                  "Severe RSV Risk (18–64)",
                  facts.rsvVeryHighRisk18to64
                )
              }
            />
            <label className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700">
              <span>Kidney (CKD):</span>
              <select
                value={facts.ckdStage ?? "none"}
                onChange={(e) => {
                  const next = e.target.value as CkdStage;
                  onPatchFacts(
                    {
                      ckdStage: next,
                      chronicRiskFactor: next !== "none" ? true : facts.chronicRiskFactor,
                    },
                    "Kidney Stage",
                    facts.ckdStage ?? "none",
                    next
                  );
                }}
                className="rounded border border-slate-300 bg-white px-1 py-0.5 text-xs font-semibold text-slate-800"
              >
                <option value="none">None</option>
                <option value="stage_3">Stage 3</option>
                <option value="stage_4_5">Stage 4–5</option>
                <option value="dialysis">{c.dialysisLabel}</option>
              </select>
            </label>
            <FactToggleChip
              active={Boolean(facts.cocooningInfantContact)}
              label="Newborn Contact (<6m)"
              tone="amber"
              onClick={() =>
                toggleBool("cocooningInfantContact", "Newborn Contact", facts.cocooningInfantContact)
              }
            />
            <FactToggleChip
              active={Boolean(facts.woundInjury)}
              label="Wound / Injury"
              tone="red"
              onClick={() => toggleBool("woundInjury", "Wound / Injury", facts.woundInjury)}
            />
            {facts.woundInjury && (
              <FactToggleChip
                active={Boolean(facts.dirtyWound)}
                label="Dirty Wound"
                tone="red"
                onClick={() => toggleBool("dirtyWound", "Dirty Wound", facts.dirtyWound)}
              />
            )}
            <FactToggleChip
              active={facts.anticoagulation}
              label="Blood Thinners"
              tone="amber"
              onClick={() => toggleBool("anticoagulation", "Blood Thinners", facts.anticoagulation)}
            />
            <FactToggleChip
              active={Boolean(facts.wantsPolioCombination)}
              label="Include Polio (dTpa-IPV)"
              tone="amber"
              onClick={() =>
                toggleBool("wantsPolioCombination", "Polio Combination", facts.wantsPolioCombination)
              }
            />
            <FactToggleChip
              active={Boolean(facts.wantsHighDoseFlu)}
              label="High-Dose Flu"
              tone="sky"
              onClick={() =>
                toggleBool("wantsHighDoseFlu", "High-Dose Flu", facts.wantsHighDoseFlu)
              }
            />
            <FactToggleChip
              active={Boolean(facts.menBSingleCasePep)}
              label="Meningitis Contact (PEP)"
              tone="amber"
              onClick={() =>
                toggleBool("menBSingleCasePep", "Meningitis Contact", facts.menBSingleCasePep)
              }
            />
            <FactToggleChip
              active={facts.hasVaccinationRecord === false}
              label="No Booklet Available"
              tone="amber"
              onClick={() =>
                onPatchFacts(
                  { hasVaccinationRecord: facts.hasVaccinationRecord === false ? true : false },
                  "Vaccination Record",
                  facts.hasVaccinationRecord === false ? "Missing" : "Present",
                  facts.hasVaccinationRecord === false ? "Present" : "Missing"
                )
              }
            />
            <FactToggleChip
              active={facts.acuteFeverOrContraindication}
              label="High Fever Today"
              tone="red"
              onClick={() =>
                toggleBool(
                  "acuteFeverOrContraindication",
                  "High Fever Today",
                  facts.acuteFeverOrContraindication
                )
              }
            />
          </div>
        )}
      </div>

      {/* Kleene-K3 Minimal Clarifying Questions (only shown when missingFacts > 0!) */}
      {missingFacts.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-950">
            <HelpCircle className="h-4 w-4 text-amber-600" />
            {t.missingFactsTitle}
          </div>
          <div className="flex flex-wrap gap-2">
            {missingFacts.map((mf) => {
              const prompt = MISSING_FACT_PROMPTS[locale][mf] ?? mf;
              if (
                mf === "pregnant" ||
                mf === "immunodeficiency" ||
                mf === "autoimmuneDisease" ||
                mf === "chronicRiskFactor" ||
                mf === "priorMaternalRsv" ||
                mf === "hasVaccinationRecord"
              ) {
                return (
                  <div
                    key={mf}
                    className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <span className="font-medium text-slate-800">{prompt}</span>
                    <button
                      type="button"
                      onClick={() =>
                        onPatchFacts({ [mf]: true } as Partial<PatientFacts>, mf, "Unknown", "Yes")
                      }
                      className="rounded bg-amber-600 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-amber-700"
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onPatchFacts({ [mf]: false } as Partial<PatientFacts>, mf, "Unknown", "No")
                      }
                      className="rounded bg-slate-200 px-2 py-0.5 text-[11px] font-bold text-slate-800 hover:bg-slate-300"
                    >
                      No
                    </button>
                  </div>
                );
              }
              if (mf === "lastDtpaDate") {
                return (
                  <label
                    key={mf}
                    className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-white px-2.5 py-1.5 text-xs"
                  >
                    <span className="font-medium text-slate-800">{prompt}</span>
                    <input
                      type="date"
                      value={facts.lastDtpaDateIso ?? ""}
                      onChange={(e) =>
                        onPatchFacts(
                          { lastDtpaDateIso: e.target.value || null },
                          c.lastDtpaDateLabel,
                          facts.lastDtpaDateIso ?? "?",
                          e.target.value || "?"
                        )
                      }
                      className="rounded border border-amber-400 bg-white px-1.5 py-0.5 text-xs"
                    />
                  </label>
                );
              }
              if (mf === "pneumoSubtype" && onUpdateDose) {
                const ambigDose = facts.doses.find((d) => d.subtypeAmbiguous);
                if (ambigDose) {
                  return (
                    <div
                      key={mf}
                      className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-2.5 py-1.5 text-xs"
                    >
                      <span className="font-medium text-slate-800">{prompt}</span>
                      {(["PCV13", "PCV15", "PCV20", "PPV23"] as const).map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() =>
                            onUpdateDose(
                              ambigDose.id,
                              {
                                tokens: [sub],
                                subtypeAmbiguous: false,
                                pharmacistConfirmed: true,
                                needsPharmacistVerification: false,
                              },
                              `Clarified Pneumo Subtype (${sub})`
                            )
                          }
                          className="rounded bg-amber-600 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-amber-700"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  );
                }
              }
              return (
                <div
                  key={mf}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-2.5 py-1.5 text-xs text-amber-950"
                >
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                  <span>{prompt}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

function FactToggleChip({
  active,
  label,
  tone = "sky",
  onClick,
}: {
  active: boolean;
  label: string;
  tone?: "sky" | "amber" | "red";
  onClick: () => void;
}) {
  const activeStyle =
    tone === "red"
      ? "border-red-300 bg-red-600 text-white"
      : tone === "amber"
      ? "border-amber-400 bg-amber-500 text-white"
      : "border-sky-500 bg-sky-600 text-white";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
        active
          ? `${activeStyle} shadow-2xs`
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      {active ? "✓ " : "+ "}
      {label}
    </button>
  );
}
