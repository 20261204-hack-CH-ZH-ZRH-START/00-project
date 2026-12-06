"use client";

import React, { useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { CANTONAL_PACK, type CantonCode, type Locale } from "@/data/schemas";
import { UI_STRINGS } from "@/engine/i18n";
import type { PolicyDateMode } from "@/engine/types";

interface TopUtilityBarProps {
  locale: Locale;
  onLocaleChange: (loc: Locale) => void;
  pharmacyCanton: CantonCode;
  onPharmacyCantonChange: (c: CantonCode) => void;
  exposureCantons: CantonCode[];
  onExposureCantonsChange: (list: CantonCode[]) => void;
  policyDate: PolicyDateMode;
  onPolicyDateChange: (mode: PolicyDateMode) => void;
  onOpenSearchSources: () => void;
  onOpenAudit: () => void;
  onShredPatient: () => void;
  evalMs: number;
  hasActiveSession?: boolean;
}

const LOCALES: Locale[] = ["de", "fr", "it", "en"];

export function TopUtilityBar({
  locale,
  onLocaleChange,
  pharmacyCanton,
  onPharmacyCantonChange,
  exposureCantons,
  onExposureCantonsChange,
  policyDate,
  onPolicyDateChange,
  onOpenSearchSources,
  onOpenAudit,
  onShredPatient,
  hasActiveSession = true,
}: TopUtilityBarProps) {
  const t = UI_STRINGS[locale];
  const [addingExposure, setAddingExposure] = useState(false);

  const searchBtnLabel: Record<Locale, string> = {
    en: "Search Sources",
    de: "Quellen suchen",
    fr: "Chercher sources",
    it: "Cerca fonti",
  };

  const handleAddExposure = (c: CantonCode) => {
    if (!exposureCantons.includes(c)) {
      onExposureCantonsChange([...exposureCantons, c]);
    }
    setAddingExposure(false);
  };

  const handleRemoveExposure = (c: CantonCode) => {
    const next = exposureCantons.filter((x) => x !== c);
    onExposureCantonsChange(next.length > 0 ? next : [pharmacyCanton]);
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-4 py-2.5 sm:px-6">
        {/* Top Row: Clean Brand + Language + Optional Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={hasActiveSession ? onShredPatient : undefined}
            className={`flex items-center gap-2.5 text-left ${
              hasActiveSession ? "cursor-pointer hover:opacity-90" : "cursor-default"
            }`}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-white shadow-2xs">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6V4z" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                {t.appTitle}
              </h1>
              <p className="hidden text-[11px] text-slate-500 sm:block">{t.appSubtitle}</p>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600 lg:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              {t.trustPill}
            </span>

            {/* DE | FR | IT | EN Switcher */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {LOCALES.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => onLocaleChange(loc)}
                  className={`rounded-md px-2 py-1 text-xs font-semibold uppercase transition-colors ${
                    locale === loc
                      ? "bg-slate-900 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenSearchSources}
              title="⌘K / Ctrl+K"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50"
            >
              <Search className="h-3.5 w-3.5 text-sky-600" />
              <span className="hidden sm:inline">{searchBtnLabel[locale]}</span>
              <kbd className="hidden rounded border border-slate-200 bg-slate-100 px-1 py-0.2 font-mono text-[10px] text-slate-500 md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenAudit}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span className="hidden sm:inline">{t.runAudit}</span>
            </button>

            {hasActiveSession && (
              <button
                type="button"
                onClick={onShredPatient}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-slate-800"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t.shredPatient}
              </button>
            )}
          </div>
        </div>

        {/* Second Row: Shown only when an active customer session is open */}
        {hasActiveSession && (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                  <MapPin className="h-3.5 w-3.5 text-red-600" />
                  {t.pharmacyCanton}:
                </span>
                <select
                  aria-label={t.pharmacyCanton}
                  value={pharmacyCanton}
                  onChange={(e) => onPharmacyCantonChange(e.target.value as CantonCode)}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-900 focus:border-sky-500 focus:outline-none"
                >
                  {CANTONAL_PACK.cantons.map((c) => (
                    <option key={c.cantonCode} value={c.cantonCode}>
                      {c.cantonCode} — {c.cantonName}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                {exposureCantons.length > 1 &&
                  exposureCantons.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-200"
                    >
                      {c}
                      <button
                        type="button"
                        onClick={() => handleRemoveExposure(c)}
                        className="ml-0.5 rounded-full p-0.5 hover:bg-black/10"
                        aria-label={`Remove ${c}`}
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </span>
                  ))}
                {addingExposure ? (
                  <select
                    aria-label="Add travel canton"
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) handleAddExposure(e.target.value as CantonCode);
                    }}
                    onBlur={() => setAddingExposure(false)}
                    className="rounded-md border border-amber-300 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-800"
                  >
                    <option value="">+ Canton...</option>
                    {CANTONAL_PACK.cantons.map((c) => (
                      <option key={c.cantonCode} value={c.cantonCode}>
                        {c.cantonCode} — {c.cantonName}
                      </option>
                    ))}
                  </select>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAddingExposure(true)}
                    className="inline-flex items-center gap-0.5 rounded-full border border-dashed border-slate-300 px-2 py-0.5 text-[11px] font-medium text-slate-500 hover:border-slate-400 hover:text-slate-900"
                  >
                    <Plus className="h-3 w-3" />
                    Travel Canton
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1 text-xs font-semibold text-slate-500 md:inline-flex">
                <CalendarClock className="h-3.5 w-3.5 text-sky-600" />
                {t.policyDateLabel}:
              </span>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5">
                <button
                  type="button"
                  onClick={() => onPolicyDateChange("2026-12-05")}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                    policyDate === "2026-12-05"
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t.todayPolicy}
                </button>
                <button
                  type="button"
                  onClick={() => onPolicyDateChange("2027-01-01")}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-all ${
                    policyDate === "2027-01-01"
                      ? "bg-sky-600 text-white shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {t.reformPolicy}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
