"use client";

import React from "react";
import { ArrowRight, FileText, Sparkles, X } from "lucide-react";
import { PDF_HIGHLIGHTS_PACK, type Locale } from "@/data/schemas";
import {
  CLINICAL_STATUS_LABELS,
  OKP_LABELS,
  PERMISSION_LABELS,
  VACCINE_LABELS,
} from "@/engine/i18n";
import type {
  ClinicalStatus,
  FactFlipDelta,
  OkpCoverage,
  PharmacyPermission,
} from "@/engine/types";

interface DeltaDiffBannerProps {
  deltas: FactFlipDelta[];
  locale: Locale;
  onDismiss: () => void;
  onOpenCitation: (citationId: string) => void;
}

const DOC_SHORT_NAMES: Record<string, string> = {
  D01: "BAG Plan",
  D02: "KLV 2027",
  D03: "KLV Guide",
  D04: "pharmaSuisse",
  D05: "BAG RSV",
};

function formatHumanCitation(cid: string): string {
  const entry = PDF_HIGHLIGHTS_PACK.citations[cid];
  if (!entry) return "PDF Proof";
  return `${DOC_SHORT_NAMES[entry.docId] ?? entry.docId} p.${entry.page}`;
}

function formatAxisValue(
  axis: FactFlipDelta["axis"],
  val: string,
  locale: Locale
): string {
  if (axis === "clinicalStatus") {
    return CLINICAL_STATUS_LABELS[locale][val as ClinicalStatus] ?? val;
  }
  if (axis === "pharmacyPermission") {
    return PERMISSION_LABELS[locale][val as PharmacyPermission] ?? val;
  }
  return OKP_LABELS[locale][val as OkpCoverage] ?? val;
}

export function DeltaDiffBanner({
  deltas,
  locale,
  onDismiss,
  onOpenCitation,
}: DeltaDiffBannerProps) {
  if (deltas.length === 0) return null;
  const first = deltas[0];

  const badgeTitle: Record<Locale, string> = {
    en: "What Changed",
    de: "Was sich geändert hat",
    fr: "Ce qui a changé",
    it: "Cosa è cambiato",
  };

  return (
    <div className="no-print rounded-xl border border-sky-200 bg-gradient-to-r from-sky-50 via-white to-indigo-50 px-4 py-3 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-950">
            <span className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-2 py-0.5 text-[11px] font-bold text-white">
              <Sparkles className="h-3 w-3" />
              {badgeTitle[locale]}
            </span>
            <span>
              {first.changedField}:{" "}
              <span className="text-slate-500 line-through">{first.previousValue}</span>{" "}
              <ArrowRight className="inline h-3 w-3 text-sky-600" />{" "}
              <span className="font-bold text-sky-800">{first.nextValue}</span>
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {deltas.slice(0, 6).map((d, i) => (
              <div
                key={`${d.vaccineId}-${d.axis}-${i}`}
                className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-sky-200/80 bg-white px-2.5 py-1 text-xs shadow-2xs"
              >
                <span className="font-bold text-slate-900">
                  {VACCINE_LABELS[locale][d.vaccineId].short}
                </span>
                <span className="text-slate-500">{formatAxisValue(d.axis, d.before, locale)}</span>
                <ArrowRight className="h-3 w-3 text-sky-600" />
                <span className="font-semibold text-sky-800">
                  {formatAxisValue(d.axis, d.after, locale)}
                </span>
                {d.citationIds[0] && (
                  <button
                    type="button"
                    onClick={() => onOpenCitation(d.citationIds[0])}
                    className="ml-1 inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900 hover:bg-amber-200"
                  >
                    <FileText className="h-2.5 w-2.5" />
                    {formatHumanCitation(d.citationIds[0])}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          aria-label="Dismiss delta banner"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
