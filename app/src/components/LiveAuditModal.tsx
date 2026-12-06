"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, RefreshCw, ShieldCheck, X, XCircle } from "lucide-react";
import { runLiveAudit } from "@/engine/audit";
import type { LiveAuditReport } from "@/engine/types";

interface LiveAuditModalProps {
  open: boolean;
  onClose: () => void;
}

export function LiveAuditModal({ open, onClose }: LiveAuditModalProps) {
  const [report, setReport] = useState<LiveAuditReport | null>(null);

  useEffect(() => {
    if (open) {
      setReport(runLiveAudit());
    }
  }, [open]);

  if (!open || !report) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                report.allPassed ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
              }`}
            >
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Live In-Browser Self-Audit Scorecard
              </h2>
              <p className="text-xs text-slate-500">
                Executed deterministically in this browser tab in{" "}
                <strong className="text-emerald-700">{report.elapsedMs.toFixed(1)} ms</strong> (Zero
                LLM · Zero Network)
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReport(runLiveAudit())}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Re-Run
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Headline KPI Row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <KpiCard
              value={report.allPassed ? "PASS" : "FAIL"}
              label="Overall Status"
              tone={report.allPassed ? "emerald" : "red"}
            />
            <KpiCard
              value={`${report.brandLeaksFound.length} / ${report.checkedBrandTerms}`}
              label="Brand/Pharma Leaks"
              tone={report.brandLeaksFound.length === 0 ? "emerald" : "red"}
            />
            <KpiCard value={`${report.storedPatientBytes} B`} label="Stored Patient Data" tone="emerald" />
            <KpiCard value={`${report.elapsedMs.toFixed(1)} ms`} label="Full Suite Runtime" tone="sky" />
          </div>

          {/* Section Breakdown */}
          <div className="space-y-2.5">
            {report.sections.map((sec) => (
              <div
                key={sec.id}
                className={`rounded-xl border p-3.5 ${
                  sec.passed
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-red-200 bg-red-50/70"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                    {sec.passed ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-red-600" />
                    )}
                    {sec.label}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                      sec.passed
                        ? "bg-emerald-600 text-white"
                        : "bg-red-600 text-white"
                    }`}
                  >
                    {sec.passedCount} / {sec.totalCount}
                  </span>
                </div>
                {sec.failures.length > 0 && (
                  <ul className="mt-2 space-y-1 text-[11px] font-medium text-red-900">
                    {sec.failures.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  value,
  label,
  tone,
}: {
  value: string;
  label: string;
  tone: "emerald" | "red" | "sky";
}) {
  const styles =
    tone === "emerald"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : tone === "red"
      ? "border-red-200 bg-red-50 text-red-800"
      : "border-sky-200 bg-sky-50 text-sky-800";
  return (
    <div className={`rounded-xl border p-3 text-center ${styles}`}>
      <div className="text-lg font-extrabold">{value}</div>
      <div className="text-[11px] font-semibold opacity-80">{label}</div>
    </div>
  );
}
