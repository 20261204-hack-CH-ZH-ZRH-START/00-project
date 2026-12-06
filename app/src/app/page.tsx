"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  Loader2,
  Map as MapIcon,
  MapPin,
  MessageSquareText,
  Search,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { CANTONAL_PACK, type CantonCode, type Locale, type VaccineId } from "@/data/schemas";
import { buildFactsFromBookletFixture } from "@/engine/audit";
import { createDefaultPatientFacts, evaluatePatient, evaluateWithDiff } from "@/engine/evaluate";
import { MISSING_FACT_PROMPTS, UI_CHROME, UI_STRINGS } from "@/engine/i18n";
import { localizeEvaluation } from "@/engine/localize";
import { ageAtDate, effectiveAge } from "@/engine/vaccines";
import type {
  EvaluationResult,
  FactFlipDelta,
  NormalizedDose,
  PatientFacts,
  PolicyDateMode,
} from "@/engine/types";
import {
  parseRemarksToFactsPatch,
  SAMPLE_COUNTER_PROMPTS,
  type SlotExtractionResponse,
} from "@/lib/ocr/slotFallback";
import { BookletReaderPanel } from "@/components/BookletReaderPanel";
import { CantonGridDrawer } from "@/components/CantonGridDrawer";
import { CounterQuestionBar } from "@/components/CounterQuestionBar";
import { DeltaDiffBanner } from "@/components/DeltaDiffBanner";
import { LiveAuditModal } from "@/components/LiveAuditModal";
import { PatientCardModal } from "@/components/PatientCardModal";
import { PdfProofDrawer } from "@/components/PdfProofDrawer";
import { SourceSearchModal } from "@/components/SourceSearchModal";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { VaccineCardsGrid } from "@/components/VaccineCardsGrid";
import { VoiceMicButton } from "@/components/VoiceMicButton";

const WELCOME_COPY: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    tabQuestion: string;
    tabBooklet: string;
    quickAgeLabel: string;
    quickAgeBtn: string;
    moreExamples: string;
    fewerExamples: string;
    activeCustomerLabel: string;
    editInputBtn: string;
    hideInputBtn: string;
    chipPregnant: string;
    chipChronic: string;
    chipImmune: string;
  }
> = {
  en: {
    title: "How can we help this customer today?",
    subtitle:
      "Ask a pharmacy counter question or scan a Swiss vaccination booklet to check medical need, cantonal law, and insurance coverage.",
    tabQuestion: "Ask a Question",
    tabBooklet: "Scan Vaccination Booklet",
    quickAgeLabel: "Or check all 8 vaccines by customer age:",
    quickAgeBtn: "Check All 8 Vaccines",
    moreExamples: "+ More example cases",
    fewerExamples: "Show fewer examples",
    activeCustomerLabel: "Active Customer Check",
    editInputBtn: "Edit Question / Booklet",
    hideInputBtn: "Hide Input Panel",
    chipPregnant: "+ Pregnant",
    chipChronic: "+ Chronic Risk",
    chipImmune: "+ Weakened Immunity",
  },
  de: {
    title: "Wie können wir heute weiterhelfen?",
    subtitle:
      "Geben Sie eine Kundenfrage ein oder scannen Sie einen Schweizer Impfausweis, um Empfehlung, Kantonsrecht und Krankenkasse zu prüfen.",
    tabQuestion: "Frage eingeben",
    tabBooklet: "Impfausweis scannen",
    quickAgeLabel: "Oder alle 8 Impfungen direkt nach Alter prüfen:",
    quickAgeBtn: "Alle 8 Impfungen prüfen",
    moreExamples: "+ Weitere Beispiele",
    fewerExamples: "Weniger Beispiele",
    activeCustomerLabel: "Aktuelle Kundenprüfung",
    editInputBtn: "Frage / Ausweis bearbeiten",
    hideInputBtn: "Eingabefeld ausblenden",
    chipPregnant: "+ Schwanger",
    chipChronic: "+ Chronisches Risiko",
    chipImmune: "+ Immunschwäche",
  },
  fr: {
    title: "Comment aider ce client aujourd'hui ?",
    subtitle:
      "Posez une question au comptoir ou scannez un carnet de vaccination suisse pour vérifier l'indication, le droit cantonal et l'assurance.",
    tabQuestion: "Poser une question",
    tabBooklet: "Scanner un carnet",
    quickAgeLabel: "Ou vérifier les 8 vaccins par âge :",
    quickAgeBtn: "Vérifier les 8 vaccins",
    moreExamples: "+ Plus d'exemples",
    fewerExamples: "Moins d'exemples",
    activeCustomerLabel: "Évaluation client en cours",
    editInputBtn: "Modifier question / carnet",
    hideInputBtn: "Masquer la saisie",
    chipPregnant: "+ Enceinte",
    chipChronic: "+ Risque chronique",
    chipImmune: "+ Immunodéficience",
  },
  it: {
    title: "Come possiamo aiutare questo cliente oggi?",
    subtitle:
      "Inserisci una domanda al banco o scansiona un libretto vaccinale svizzero per verificare indicazione medica, legge cantonale e cassa malati.",
    tabQuestion: "Fai una domanda",
    tabBooklet: "Scansiona libretto",
    quickAgeLabel: "Oppure controlla tutti gli 8 vaccini per età:",
    quickAgeBtn: "Controlla gli 8 vaccini",
    moreExamples: "+ Altri esempi",
    fewerExamples: "Meno esempi",
    activeCustomerLabel: "Verifica cliente attiva",
    editInputBtn: "Modifica domanda / libretto",
    hideInputBtn: "Nascondi pannello",
    chipPregnant: "+ Gravidanza",
    chipChronic: "+ Rischio cronico",
    chipImmune: "+ Immunodeficienza",
  },
};

export default function VaccineNavigatorPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [localePinnedByUser, setLocalePinnedByUser] = useState(true);
  const [hasActiveSession, setHasActiveSession] = useState(false);
  const [inputDrawerOpen, setInputDrawerOpen] = useState(false);
  const [shredSeq, setShredSeq] = useState(0);
  const [activeTab, setActiveTab] = useState<"counter" | "booklet">("counter");
  const [facts, setFacts] = useState<PatientFacts>(() => createDefaultPatientFacts("ZH"));
  const [deltas, setDeltas] = useState<FactFlipDelta[]>([]);
  const [activeBookletId, setActiveBookletId] = useState<string | null>(null);

  // Welcome screen local controls
  const [welcomeQuery, setWelcomeQuery] = useState("");
  const [welcomeLoading, setWelcomeLoading] = useState(false);
  const [welcomeQuickAge, setWelcomeQuickAge] = useState("55");
  const [showAllWelcomeExamples, setShowAllWelcomeExamples] = useState(false);

  // Layer 2 & 3 Modals/Drawers
  const [activeCitationId, setActiveCitationId] = useState<string | null>(null);
  const [cantonGridVaccine, setCantonGridVaccine] = useState<VaccineId | null>(null);
  const [patientModalState, setPatientModalState] = useState<{
    open: boolean;
    tab: "patient" | "gp";
  }>({ open: false, tab: "patient" });
  const [auditOpen, setAuditOpen] = useState(false);
  const [sourceSearchOpen, setSourceSearchOpen] = useState(false);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  // Global ⌘K / Ctrl+K shortcut for Official Source Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSourceSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const rawResult: EvaluationResult = useMemo(() => evaluatePatient(facts), [facts]);
  const result: EvaluationResult = useMemo(
    () => localizeEvaluation(rawResult, facts, locale),
    [rawResult, facts, locale]
  );
  const t = UI_STRINGS[locale];
  const c = UI_CHROME[locale];
  const w = WELCOME_COPY[locale];

  const handleManualLocaleChange = (nextLoc: Locale) => {
    setLocale(nextLoc);
    setLocalePinnedByUser(true);
  };

  const applyFactsChange = (
    nextFacts: PatientFacts,
    fieldLabel: string,
    prevVal: string,
    nextVal: string,
    suppressDiff = false
  ) => {
    if (suppressDiff || !hasActiveSession) {
      setFacts(nextFacts);
      setDeltas([]);
      return;
    }
    const { deltas: nextDeltas } = evaluateWithDiff(
      rawResult,
      facts,
      nextFacts,
      fieldLabel,
      prevVal,
      nextVal
    );
    setFacts(nextFacts);
    if (nextDeltas.length > 0) {
      setDeltas(nextDeltas);
    }
  };

  const handlePatchFacts = (
    patch: Partial<PatientFacts>,
    fieldLabel: string,
    prevVal: string,
    nextVal: string,
    suppressDiff = false
  ) => {
    const nextFacts: PatientFacts = {
      ...facts,
      ...patch,
    };
    if (patch.pharmacyCanton && !patch.exposureCantons) {
      nextFacts.exposureCantons = [patch.pharmacyCanton];
    }
    setHasActiveSession(true);
    applyFactsChange(nextFacts, fieldLabel, prevVal, nextVal, suppressDiff);
  };

  const handleWelcomeQuestionSubmit = async (textToParse: string) => {
    const trimmed = textToParse.trim();
    if (!trimmed) return;
    setWelcomeLoading(true);
    try {
      const res = await fetch("/api/extract-slots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed, locale }),
      });
      if (res.ok) {
        const data = (await res.json()) as SlotExtractionResponse;
        const base = createDefaultPatientFacts(facts.pharmacyCanton);
        base.policyEffectiveDate = facts.policyEffectiveDate;
        const nextFacts: PatientFacts = {
          ...base,
          ...data.patch,
        };
        if (data.patch.pharmacyCanton && !data.patch.exposureCantons) {
          nextFacts.exposureCantons = [data.patch.pharmacyCanton];
        }
        setActiveBookletId(null);
        setActiveTab("counter");
        setInputDrawerOpen(false);
        setFacts(nextFacts);
        setDeltas([]);
        setHasActiveSession(true);
      }
    } finally {
      setWelcomeLoading(false);
    }
  };

  const handleQuickAgeStart = () => {
    const parsed = parseInt(welcomeQuickAge, 10);
    const validAge = Number.isNaN(parsed) ? 55 : Math.max(0, Math.min(115, parsed));
    const base = createDefaultPatientFacts(facts.pharmacyCanton);
    base.policyEffectiveDate = facts.policyEffectiveDate;
    base.age = validAge;
    base.dobIso = null;
    setActiveBookletId(null);
    setActiveTab("counter");
    setInputDrawerOpen(false);
    setFacts(base);
    setDeltas([]);
    setHasActiveSession(true);
  };

  const handlePharmacyCantonChange = (nextCanton: CantonCode) => {
    const prevCanton = facts.pharmacyCanton;
    const nextExposure =
      facts.exposureCantons.length <= 1 && facts.exposureCantons[0] === prevCanton
        ? [nextCanton]
        : Array.from(
            new Set([nextCanton, ...facts.exposureCantons.filter((x) => x !== prevCanton)])
          );
    applyFactsChange(
      { ...facts, pharmacyCanton: nextCanton, exposureCantons: nextExposure },
      "Pharmacy Canton",
      prevCanton,
      nextCanton
    );
  };

  const handleExposureCantonsChange = (nextExposure: CantonCode[]) => {
    applyFactsChange(
      { ...facts, exposureCantons: nextExposure },
      "Travel Canton(s)",
      facts.exposureCantons.join(", "),
      nextExposure.join(", ")
    );
  };

  const handlePolicyDateChange = (mode: PolicyDateMode) => {
    applyFactsChange(
      { ...facts, policyEffectiveDate: mode },
      "Insurance Rules",
      facts.policyEffectiveDate === "2026-12-05" ? "Today (2026)" : "From 01.01.2027",
      mode === "2026-12-05" ? "Today (2026)" : "From 01.01.2027"
    );
  };

  const handleLoadFixture = (bookletId: string) => {
    const { booklet, facts: bookletFacts } = buildFactsFromBookletFixture(bookletId, {
      policyEffectiveDate: facts.policyEffectiveDate,
    });
    const hasBlurOrAmbig = bookletFacts.doses.some(
      (d) => d.needsPharmacistVerification && !d.pharmacistConfirmed
    );
    setActiveBookletId(bookletId);
    setActiveTab("booklet");
    setInputDrawerOpen(hasBlurOrAmbig);
    if (!localePinnedByUser) {
      setLocale(booklet.language);
    }
    setFacts(bookletFacts);
    setDeltas([]);
    setHasActiveSession(true);
  };

  const handleLiveUploadResult = (
    doses: NormalizedDose[],
    meta: {
      allergiesText?: string | null;
      remarksText?: string | null;
      dobIso?: string | null;
      inferredCanton?: CantonCode | null;
      detectedLanguage?: Locale | null;
      appendSpread?: boolean;
    }
  ) => {
    setActiveBookletId(null);
    setActiveTab("booklet");
    if (meta.detectedLanguage && !localePinnedByUser) {
      setLocale(meta.detectedLanguage);
    }
    const mergedDoses = meta.appendSpread
      ? [...facts.doses.filter((d) => !doses.some((nd) => nd.id === d.id)), ...doses]
      : doses;

    const nextDob = meta.dobIso ?? facts.dobIso;
    const computedAge = nextDob ? ageAtDate(nextDob, facts.referenceDate) : facts.age;
    const remarksPatch = parseRemarksToFactsPatch(meta.remarksText, meta.allergiesText);
    const nextCanton = meta.inferredCanton ?? facts.pharmacyCanton;
    const nextExposure = meta.inferredCanton
      ? Array.from(new Set([meta.inferredCanton, ...facts.exposureCantons]))
      : facts.exposureCantons;

    const nextFacts: PatientFacts = {
      ...facts,
      ...remarksPatch,
      doses: mergedDoses,
      dobIso: nextDob,
      age: computedAge ?? facts.age,
      pharmacyCanton: nextCanton,
      exposureCantons: nextExposure,
      allergiesText: meta.allergiesText ?? facts.allergiesText,
      hasVaccinationRecord: true,
    };
    const hasBlur = mergedDoses.some(
      (d) => d.needsPharmacistVerification && !d.pharmacistConfirmed
    );
    setInputDrawerOpen(hasBlur);
    setHasActiveSession(true);
    applyFactsChange(
      nextFacts,
      meta.appendSpread ? "Booklet Spread Appended" : "Booklet Upload",
      `${facts.doses.length} rows`,
      `${mergedDoses.length} rows`,
      !meta.appendSpread
    );
  };

  const handleUpdateDose = (
    doseId: string,
    patch: Partial<NormalizedDose>,
    actionLabel = "Confirmed Booklet Row"
  ) => {
    const nextDoses = facts.doses.map((d) => (d.id === doseId ? { ...d, ...patch } : d));
    applyFactsChange({ ...facts, doses: nextDoses }, actionLabel, doseId, "Updated");
  };

  const handleDeleteDose = (doseId: string) => {
    const nextDoses = facts.doses.filter((d) => d.id !== doseId);
    applyFactsChange(
      { ...facts, doses: nextDoses },
      "Removed Booklet Row",
      `${facts.doses.length} rows`,
      `${nextDoses.length} rows`
    );
  };

  const handleAddManualDose = (newDose: NormalizedDose) => {
    const nextDoses = [...facts.doses, newDose];
    applyFactsChange(
      { ...facts, hasVaccinationRecord: true, doses: nextDoses },
      "Added Dose",
      `${facts.doses.length} rows`,
      `${newDose.tokens.join("+")} (${newDose.dateIso ?? "?"})`
    );
  };

  const handleShredPatient = () => {
    setFacts(createDefaultPatientFacts("ZH"));
    setDeltas([]);
    setActiveBookletId(null);
    setActiveCitationId(null);
    setCantonGridVaccine(null);
    setWelcomeQuery("");
    setInputDrawerOpen(false);
    setHasActiveSession(false);
    setSourceSearchOpen(false);
    setPatientModalState({ open: false, tab: "patient" });
    setShredSeq((s) => s + 1);
  };

  const currentAge = effectiveAge(facts);
  const unverifiedBookletRows = facts.doses.filter(
    (d) => d.needsPharmacistVerification && !d.pharmacistConfirmed
  ).length;
  const visibleWelcomeExamples = showAllWelcomeExamples
    ? SAMPLE_COUNTER_PROMPTS
    : SAMPLE_COUNTER_PROMPTS.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f6f8fa]">
      {/* Sticky Top Bar */}
      <TopUtilityBar
        locale={locale}
        onLocaleChange={handleManualLocaleChange}
        pharmacyCanton={facts.pharmacyCanton}
        onPharmacyCantonChange={handlePharmacyCantonChange}
        exposureCantons={facts.exposureCantons}
        onExposureCantonsChange={handleExposureCantonsChange}
        policyDate={facts.policyEffectiveDate}
        onPolicyDateChange={handlePolicyDateChange}
        onOpenSearchSources={() => setSourceSearchOpen(true)}
        onOpenAudit={() => setAuditOpen(true)}
        onShredPatient={handleShredPatient}
        evalMs={rawResult.evaluatedAtMs}
        hasActiveSession={hasActiveSession}
      />

      {/* =====================================================================
          STEP 1: CLEAN EMPTY WELCOME SCREEN (before a customer is chosen)
         ===================================================================== */}
      {!hasActiveSession ? (
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8">
            <div className="space-y-2 text-center">
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                {w.title}
              </h2>
              <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-500">
                {w.subtitle}
              </p>
            </div>

            {/* Simple Canton + Policy Date Bar inside Welcome Card */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-slate-50 p-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <MapPin className="h-4 w-4 text-red-600" />
                <span>{t.pharmacyCanton}:</span>
                <select
                  value={facts.pharmacyCanton}
                  onChange={(e) => handlePharmacyCantonChange(e.target.value as CantonCode)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
                >
                  {CANTONAL_PACK.cantons.map((ct) => (
                    <option key={ct.cantonCode} value={ct.cantonCode}>
                      {ct.cantonCode} — {ct.cantonName}
                    </option>
                  ))}
                </select>
              </label>

              <div className="inline-flex items-center gap-1.5 text-xs">
                <CalendarClock className="h-4 w-4 text-sky-600" />
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => handlePolicyDateChange("2026-12-05")}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                      facts.policyEffectiveDate === "2026-12-05"
                        ? "bg-slate-900 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t.todayPolicy}
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePolicyDateChange("2027-01-01")}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                      facts.policyEffectiveDate === "2027-01-01"
                        ? "bg-sky-600 text-white"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {t.reformPolicy}
                  </button>
                </div>
              </div>
            </div>

            {/* Big 2-Option Switcher: Ask a Question vs Scan Booklet */}
            <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("counter")}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all ${
                  activeTab === "counter"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <MessageSquareText className="h-4 w-4 text-sky-600" />
                {w.tabQuestion}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("booklet")}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all ${
                  activeTab === "booklet"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <BookOpen className="h-4 w-4 text-emerald-600" />
                {w.tabBooklet}
              </button>
            </div>

            {/* Tab Content inside Step 1 */}
            {activeTab === "counter" ? (
              <div className="mt-5 space-y-5">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleWelcomeQuestionSubmit(welcomeQuery);
                  }}
                  className="flex flex-col gap-2.5 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={welcomeQuery}
                      onChange={(e) => setWelcomeQuery(e.target.value)}
                      placeholder={t.questionPlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-11 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                    />
                    <VoiceMicButton
                      locale={locale}
                      onTranscriptChange={(txt) => setWelcomeQuery(txt)}
                      onFinalSubmit={(txt) => void handleWelcomeQuestionSubmit(txt)}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={welcomeLoading || !welcomeQuery.trim()}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-slate-800 disabled:opacity-40"
                  >
                    {welcomeLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    {t.parseQuestionBtn}
                  </button>
                </form>

                {/* Clean 2x2 Example Cards */}
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    {t.sampleQuestionsLabel}
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {visibleWelcomeExamples.map((sample) => {
                      const qText = sample.localizedQueries[locale] ?? sample.query;
                      return (
                        <button
                          key={sample.id}
                          type="button"
                          onClick={() => {
                            setWelcomeQuery(qText);
                            void handleWelcomeQuestionSubmit(qText);
                          }}
                          className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left transition-all hover:border-sky-400 hover:bg-sky-50/60"
                        >
                          <div>
                            <div className="text-xs font-bold text-slate-800 group-hover:text-sky-900">
                              {sample.label}
                            </div>
                            <div className="mt-0.5 text-[11px] font-medium text-slate-500">
                              {sample.tag}
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-600" />
                        </button>
                      );
                    })}
                  </div>
                  {SAMPLE_COUNTER_PROMPTS.length > 4 && (
                    <button
                      type="button"
                      onClick={() => setShowAllWelcomeExamples((v) => !v)}
                      className="text-xs font-semibold text-sky-700 hover:underline"
                    >
                      {showAllWelcomeExamples ? w.fewerExamples : w.moreExamples}
                    </button>
                  )}
                </div>

                {/* Simple Quick Age Check Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/60 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <span>{w.quickAgeLabel}</span>
                    <input
                      type="number"
                      min={0}
                      max={115}
                      value={welcomeQuickAge}
                      onChange={(e) => setWelcomeQuickAge(e.target.value)}
                      className="w-16 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-center font-mono text-sm font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleQuickAgeStart}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 shadow-2xs hover:bg-slate-100"
                  >
                    {w.quickAgeBtn}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <BookletReaderPanel
                  key={`welcome-booklet-${shredSeq}`}
                  locale={locale}
                  activeBookletId={activeBookletId}
                  doses={facts.doses}
                  dobIso={facts.dobIso}
                  onLoadFixture={handleLoadFixture}
                  onLiveUploadResult={handleLiveUploadResult}
                  onUpdateDose={handleUpdateDose}
                  onDeleteDose={handleDeleteDose}
                  onAddManualDose={handleAddManualDose}
                />
              </div>
            )}
          </div>
        </main>
      ) : (
        /* ===================================================================
           STEP 2: CLEAN RESULTS SCREEN (once a customer or booklet is active)
           =================================================================== */
        <main
          className={`${
            patientModalState.open ? "no-print " : ""
          }mx-auto max-w-[1200px] space-y-4 px-4 py-5 sm:px-6`}
        >
          {/* Compact Active Customer Summary + Action Buttons */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                {activeBookletId
                  ? `Booklet ${activeBookletId}`
                  : `${w.activeCustomerLabel}`}
              </span>
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                <span>Age:</span>
                <input
                  type="number"
                  min={0}
                  max={115}
                  value={currentAge ?? ""}
                  placeholder="?"
                  onChange={(e) => {
                    const raw = e.target.value;
                    const nextAge =
                      raw === "" ? null : Math.max(0, Math.min(115, parseInt(raw, 10)));
                    handlePatchFacts(
                      { age: Number.isNaN(nextAge as number) ? null : nextAge, dobIso: null },
                      "Age",
                      String(currentAge ?? "?"),
                      String(nextAge ?? "?")
                    );
                  }}
                  className="w-12 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-center font-mono text-xs font-bold text-slate-900 focus:border-sky-500 focus:outline-none"
                />
              </label>

              {/* 1-Click Jury Fact-Flip Chips */}
              {(
                [
                  { key: "pregnant", label: w.chipPregnant, active: facts.pregnant === true },
                  {
                    key: "chronicRiskFactor",
                    label: w.chipChronic,
                    active: facts.chronicRiskFactor === true,
                  },
                  {
                    key: "immunodeficiency",
                    label: w.chipImmune,
                    active: facts.immunodeficiency === true,
                  },
                ] as const
              ).map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() =>
                    handlePatchFacts(
                      { [chip.key]: !chip.active } as Partial<PatientFacts>,
                      chip.label.replace(/^\+\s*/, ""),
                      chip.active ? "Yes" : "No",
                      !chip.active ? "Yes" : "No"
                    )
                  }
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    chip.active
                      ? "border-sky-600 bg-sky-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {chip.label}
                </button>
              ))}

              {facts.doses.length > 0 && (
                <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-900 ring-1 ring-sky-200">
                  {facts.doses.length} doses in booklet
                  {unverifiedBookletRows > 0 ? ` (${unverifiedBookletRows} to confirm)` : ""}
                </span>
              )}

              <button
                type="button"
                onClick={() => setInputDrawerOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {inputDrawerOpen ? w.hideInputBtn : w.editInputBtn}
                {inputDrawerOpen ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCantonGridVaccine(facts.vaccineFocus?.[0] ?? "herpes_zoster")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-sky-300 hover:bg-sky-50"
              >
                <MapIcon className="h-3.5 w-3.5 text-sky-600" />
                {t.cantonGridBtn}
              </button>
              <button
                type="button"
                onClick={() => setPatientModalState({ open: true, tab: "gp" })}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50"
              >
                <FileText className="h-3.5 w-3.5 text-indigo-600" />
                {t.gpSlipBtn}
              </button>
              <button
                type="button"
                onClick={() => setPatientModalState({ open: true, tab: "patient" })}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-emerald-700"
              >
                <UserCheck className="h-3.5 w-3.5" />
                {t.patientCardBtn}
              </button>
            </div>
          </div>

          {/* Expandable Question / Health Filters / Booklet Drawer */}
          {inputDrawerOpen && (
            <div className="no-print space-y-3">
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("counter")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                    activeTab === "counter"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <MessageSquareText className="h-3.5 w-3.5" />
                  {w.tabQuestion}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("booklet")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                    activeTab === "booklet"
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {w.tabBooklet}
                </button>
              </div>

              {activeTab === "counter" ? (
                <CounterQuestionBar
                  key={`counter-${shredSeq}`}
                  locale={locale}
                  facts={facts}
                  missingFacts={[]}
                  onPatchFacts={handlePatchFacts}
                  onUpdateDose={handleUpdateDose}
                />
              ) : (
                <BookletReaderPanel
                  key={`booklet-${shredSeq}`}
                  locale={locale}
                  activeBookletId={activeBookletId}
                  doses={facts.doses}
                  dobIso={facts.dobIso}
                  onLoadFixture={handleLoadFixture}
                  onLiveUploadResult={handleLiveUploadResult}
                  onUpdateDose={handleUpdateDose}
                  onDeleteDose={handleDeleteDose}
                  onAddManualDose={handleAddManualDose}
                />
              )}
            </div>
          )}

          {/* Always-visible Quick Follow-Up Question Card when a date/detail is missing */}
          {result.missingFacts.length > 0 && (
            <div className="no-print rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-950">
                <HelpCircle className="h-4 w-4 text-amber-600" />
                {t.missingFactsTitle}
              </div>
              <div className="flex flex-wrap gap-2">
                {result.missingFacts.map((mf) => {
                  const prompt = MISSING_FACT_PROMPTS[locale][mf] ?? mf;
                  if (mf === "lastDtpaDate") {
                    return (
                      <label
                        key={mf}
                        className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs"
                      >
                        <span className="font-medium text-slate-800">{prompt}</span>
                        <input
                          type="date"
                          value={facts.lastDtpaDateIso ?? ""}
                          onChange={(e) =>
                            handlePatchFacts(
                              { lastDtpaDateIso: e.target.value || null },
                              c.lastDtpaDateLabel,
                              facts.lastDtpaDateIso ?? "?",
                              e.target.value || "?"
                            )
                          }
                          className="rounded border border-amber-400 bg-white px-2 py-0.5 text-xs"
                        />
                      </label>
                    );
                  }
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
                        className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs"
                      >
                        <span className="font-medium text-slate-800">{prompt}</span>
                        <button
                          type="button"
                          onClick={() =>
                            handlePatchFacts(
                              { [mf]: true } as Partial<PatientFacts>,
                              mf,
                              "Unknown",
                              "Yes"
                            )
                          }
                          className="rounded bg-amber-600 px-2.5 py-0.5 text-[11px] font-bold text-white hover:bg-amber-700"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handlePatchFacts(
                              { [mf]: false } as Partial<PatientFacts>,
                              mf,
                              "Unknown",
                              "No"
                            )
                          }
                          className="rounded bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-800 hover:bg-slate-300"
                        >
                          No
                        </button>
                      </div>
                    );
                  }
                  if (mf === "pneumoSubtype") {
                    const ambigDose = facts.doses.find((d) => d.subtypeAmbiguous);
                    if (ambigDose) {
                      return (
                        <div
                          key={mf}
                          className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs"
                        >
                          <span className="font-medium text-slate-800">{prompt}</span>
                          {(["PCV13", "PCV15", "PCV20", "PPV23"] as const).map((sub) => (
                            <button
                              key={sub}
                              type="button"
                              onClick={() =>
                                handleUpdateDose(
                                  ambigDose.id,
                                  {
                                    tokens: [sub],
                                    subtypeAmbiguous: false,
                                    pharmacistConfirmed: true,
                                    needsPharmacistVerification: false,
                                  },
                                  `Selected ${sub}`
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
                    <span
                      key={mf}
                      className="inline-flex items-center rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-950"
                    >
                      {prompt}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* What Changed Banner (only when flipping Canton / 2026↔2027 / health chip) */}
          <DeltaDiffBanner
            deltas={deltas}
            locale={locale}
            onDismiss={() => setDeltas([])}
            onOpenCitation={(cid) => setActiveCitationId(cid)}
          />

          {/* Compact 1-Line Cards with Collapsible Legal & PDF Proof */}
          <VaccineCardsGrid
            result={result}
            locale={locale}
            doses={facts.doses}
            vaccineFocus={facts.vaccineFocus}
            onOpenCitation={(cid) => setActiveCitationId(cid)}
            onOpenCantonGrid={(vid) => setCantonGridVaccine(vid)}
            onOpenPatientCard={() => setPatientModalState({ open: true, tab: "patient" })}
          />
        </main>
      )}

      {/* Official PDF Yellow-Highlight Proof Drawer */}
      <PdfProofDrawer
        citationId={activeCitationId}
        locale={locale}
        onClose={() => setActiveCitationId(null)}
        onSelectCitation={(cid) => setActiveCitationId(cid)}
      />

      {/* 26-Canton Comparison Drawer */}
      <CantonGridDrawer
        vaccineId={cantonGridVaccine}
        activeCanton={facts.pharmacyCanton}
        locale={locale}
        onClose={() => setCantonGridVaccine(null)}
        onSelectVaccine={(vid) => setCantonGridVaccine(vid)}
        onSelectCanton={handlePharmacyCantonChange}
      />

      {/* Customer Handout & QR + Doctor Referral Modal */}
      <PatientCardModal
        open={patientModalState.open}
        initialTab={patientModalState.tab}
        result={result}
        facts={facts}
        locale={locale}
        onClose={() => setPatientModalState((s) => ({ ...s, open: false }))}
      />

      {/* Searchable Official Swiss Knowledge Base Modal (⌘K) */}
      <SourceSearchModal
        open={sourceSearchOpen}
        locale={locale}
        onClose={() => setSourceSearchOpen(false)}
        onOpenCitation={(cid) => setActiveCitationId(cid)}
        onOpenCantonGrid={(vid, canton) => {
          if (canton && canton !== facts.pharmacyCanton) {
            handlePharmacyCantonChange(canton);
          }
          setCantonGridVaccine(vid);
        }}
      />

      {/* System Check Scorecard Modal */}
      <LiveAuditModal open={auditOpen} onClose={() => setAuditOpen(false)} />
    </div>
  );
}
