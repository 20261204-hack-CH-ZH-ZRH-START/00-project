"use client";

import React from "react";
import { AlertTriangle, CheckCircle2, MapPin, X } from "lucide-react";
import {
  CANTONAL_PACK,
  getCantonRule,
  MANDATORY_VACCINE_IDS,
  type CantonCode,
  type Locale,
  type VaccineId,
} from "@/data/schemas";
import { VACCINE_LABELS } from "@/engine/i18n";

interface CantonGridDrawerProps {
  vaccineId: VaccineId | null;
  activeCanton: CantonCode;
  locale: Locale;
  onClose: () => void;
  onSelectVaccine: (v: VaccineId) => void;
  onSelectCanton: (c: CantonCode) => void;
}

export function CantonGridDrawer({
  vaccineId,
  activeCanton,
  locale,
  onClose,
  onSelectVaccine,
  onSelectCanton,
}: CantonGridDrawerProps) {
  if (!vaccineId) return null;

  const activeRule = getCantonRule(activeCanton, vaccineId);
  const rules = CANTONAL_PACK.cantons.map((c) => ({
    canton: c,
    rule: getCantonRule(c.cantonCode, vaccineId),
  }));

  const allowedCount = rules.filter((x) => x.rule.cantonalAuthorization === "allowed").length;
  const followUpCount = rules.filter((x) => x.rule.cantonalAuthorization === "follow_up_doses_only").length;
  const blockedCount = rules.filter((x) => x.rule.cantonalAuthorization === "not_in_cantonal_list").length;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              26-Canton Pharmacy Matrix — {VACCINE_LABELS[locale][vaccineId].short}
            </h2>
            <p className="text-xs text-slate-500">
              Click any canton to switch immediately and see the Live Fact-Flip Delta.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Vaccine Switcher Pills */}
          <div className="flex flex-wrap gap-1.5">
            {MANDATORY_VACCINE_IDS.map((vid) => (
              <button
                key={vid}
                type="button"
                onClick={() => onSelectVaccine(vid)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  vid === vaccineId
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {VACCINE_LABELS[locale][vid].short}
              </button>
            ))}
          </div>

          {/* Summary Counts */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
              <div className="text-lg font-extrabold text-emerald-700">{allowedCount}</div>
              <div className="font-semibold text-emerald-900">Allowed (Y)</div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5">
              <div className="text-lg font-extrabold text-amber-700">{followUpCount}</div>
              <div className="font-semibold text-amber-900">Follow-Up (F)</div>
            </div>
            <div className="rounded-xl border border-red-200 bg-red-50 p-2.5">
              <div className="text-lg font-extrabold text-red-700">{blockedCount}</div>
              <div className="font-semibold text-red-900">Not in List (N)</div>
            </div>
          </div>

          {/* 26-Canton Compact Pill Grid */}
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {rules.map(({ canton, rule }) => {
              const isSelected = canton.cantonCode === activeCanton;
              const code =
                rule.cantonalAuthorization === "allowed"
                  ? "Y"
                  : rule.cantonalAuthorization === "follow_up_doses_only"
                  ? "F"
                  : "N";
              const isPsOnly = rule.rowProvenanceTier === "pharmasuisse_only";
              const pillColor = rule.disagreesWithPharmaSuisse
                ? "border-red-400 bg-red-100 text-red-950"
                : code === "Y"
                ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                : code === "F"
                ? "border-amber-300 bg-amber-50 text-amber-950"
                : "border-red-200 bg-red-50 text-red-900";

              return (
                <button
                  key={canton.cantonCode}
                  type="button"
                  onClick={() => onSelectCanton(canton.cantonCode)}
                  className={`flex flex-col items-center justify-center rounded-xl border p-2 text-center transition-all hover:scale-105 ${pillColor} ${
                    isSelected ? "ring-2 ring-slate-900 ring-offset-1" : ""
                  }`}
                  title={`${canton.cantonName}: ${rule.rawStatus}`}
                >
                  <span className="text-xs font-extrabold">{canton.cantonCode}</span>
                  <span className="mt-0.5 text-[10px] font-bold">
                    {code}
                    {rule.disagreesWithPharmaSuisse ? " !" : isPsOnly ? " *" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] text-slate-500">
            <span>
              <strong>Y</strong> = Allowed
            </span>
            <span>
              <strong>F</strong> = Follow-up only
            </span>
            <span>
              <strong>N</strong> = Doctor only
            </span>
            <span>
              <strong>!</strong> = Cantonal law disagrees with pharmaSuisse
            </span>
            <span>
              <strong>*</strong> = pharmaSuisse-only secondary source
            </span>
          </div>

          {/* Active Canton Deep Detail Card */}
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <MapPin className="h-4 w-4 text-red-600" />
                Selected: {activeCanton} — {VACCINE_LABELS[locale][vaccineId].name}
              </div>
              {activeRule.disagreesWithPharmaSuisse ? (
                <span className="inline-flex items-center gap-1 rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  <AlertTriangle className="h-3 w-3" />
                  CANTON PREVAILS
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-3 w-3" />
                  {activeRule.rowProvenanceTier}
                </span>
              )}
            </div>
            <p className="text-slate-700">
              <strong>Status:</strong> {activeRule.rawStatus}
            </p>
            <p className="text-slate-700">
              <strong>Primary Source:</strong> {activeRule.sourceName} ({activeRule.sourceDate})
            </p>
            {activeRule.rawNote && (
              <p className="text-slate-600">
                <strong>Legal Note:</strong> {activeRule.rawNote}
              </p>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
