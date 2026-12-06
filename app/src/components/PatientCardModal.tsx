"use client";

import React, { useEffect, useState } from "react";
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Printer,
  QrCode,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import QRCode from "qrcode";
import type { Locale } from "@/data/schemas";
import {
  buildCombinedIcsCalendar,
  buildGpHandoffSlip,
  buildIcsCalendarEvent,
  buildPatientCard,
  formatChDate,
  UI_CHROME,
  UI_STRINGS,
  VACCINE_LABELS,
} from "@/engine/i18n";
import { assertBrandNeutral } from "@/engine/neutrality";
import type { EvaluationResult, PatientFacts } from "@/engine/types";

interface PatientCardModalProps {
  open: boolean;
  initialTab?: "patient" | "gp";
  result: EvaluationResult;
  facts: PatientFacts;
  locale: Locale;
  onClose: () => void;
}

const BUCKET_LABELS: Record<
  Locale,
  { today_pharmacy: string; ask_doctor: string; up_to_date: string; fromPrefix: string }
> = {
  de: {
    today_pharmacy: "Heute in Apotheke",
    ask_doctor: "Ärztlich klären",
    up_to_date: "Aktuell geschützt",
    fromPrefix: "Ab",
  },
  fr: {
    today_pharmacy: "Aujourd'hui en pharmacie",
    ask_doctor: "Voir avec un médecin",
    up_to_date: "À jour",
    fromPrefix: "Dès le",
  },
  it: {
    today_pharmacy: "Oggi in farmacia",
    ask_doctor: "Consultare il medico",
    up_to_date: "Aggiornato",
    fromPrefix: "Dal",
  },
  en: {
    today_pharmacy: "Today in Pharmacy",
    ask_doctor: "Discuss with Doctor",
    up_to_date: "Up to Date",
    fromPrefix: "From",
  },
};

const QR_MODAL_COPY: Record<
  Locale,
  {
    modeSummary: string;
    modeCalendar: string;
    summaryBadge: string;
    summaryTitle: string;
    summaryDesc: string;
    postVaxNote: string;
  }
> = {
  en: {
    modeSummary: "Take-Home Summary QR",
    modeCalendar: "Next-Dose Calendar QR (.ics)",
    summaryBadge: "Zero-PII Take-Home QR",
    summaryTitle: "Scan with phone camera to save today's vaccination summary",
    summaryDesc:
      "Generated 100% offline in browser RAM — no name, birthdate, phone number, or server upload.",
    postVaxNote:
      "Pharmacy care note: A 15-minute observation in the pharmacy is recommended after vaccination. Bring your vaccination booklet to record every dose.",
  },
  de: {
    modeSummary: "Zusammenfassungs-QR",
    modeCalendar: "Folgedosis-Kalender-QR (.ics)",
    summaryBadge: "Zero-PII Übersicht per QR",
    summaryTitle: "Mit Smartphone-Kamera scannen, um die Impfübersicht mitzunehmen",
    summaryDesc:
      "100 % lokal im Browser erzeugt — ohne Name, Geburtsdatum, Telefonnummer oder Server-Speicherung.",
    postVaxNote:
      "Apotheken-Hinweis: Nach einer Impfung wird eine 15-minütige Nachbeobachtung in der Apotheke empfohlen. Bitte Impfausweis zum Nachtragen mitbringen.",
  },
  fr: {
    modeSummary: "QR Résumé patient",
    modeCalendar: "QR Calendrier rappel (.ics)",
    summaryBadge: "QR Résumé sans données perso",
    summaryTitle: "Scannez avec l'appareil photo pour enregistrer ce résumé sur téléphone",
    summaryDesc:
      "Généré 100 % localement — aucun nom, date de naissance, téléphone ni serveur externe.",
    postVaxNote:
      "Conseil officinal : Une surveillance de 15 minutes en pharmacie est recommandée après la vaccination. Pensez à faire inscrire chaque dose dans votre carnet.",
  },
  it: {
    modeSummary: "QR Riepilogo paziente",
    modeCalendar: "QR Calendario richiamo (.ics)",
    summaryBadge: "QR Riepilogo Zero-PII",
    summaryTitle: "Inquadra con la fotocamera per salvare il riepilogo sul telefono",
    summaryDesc:
      "Generato al 100% offline nel browser — nessun nome, data di nascita, telefono o server esterno.",
    postVaxNote:
      "Nota in farmacia: Si raccomanda un'osservazione di 15 minuti dopo la vaccinazione. Portare il libretto vaccinale per registrare ogni dose.",
  },
};

export function PatientCardModal({
  open,
  initialTab = "patient",
  result,
  facts,
  locale,
  onClose,
}: PatientCardModalProps) {
  const [tab, setTab] = useState<"patient" | "gp">(initialTab);
  const [copied, setCopied] = useState(false);
  const [selectedQrIdx, setSelectedQrIdx] = useState(0);
  const [qrMode, setQrMode] = useState<"summary" | "calendar">("calendar");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setSelectedQrIdx(0);
      setQrMode(qrItems.length > 0 ? "calendar" : "summary");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialTab]);

  const card = buildPatientCard(result, facts, locale);
  const gpSlip = buildGpHandoffSlip(result, facts, locale);
  const c = UI_CHROME[locale];
  const t = UI_STRINGS[locale];
  const bLabels = BUCKET_LABELS[locale];
  const qCopy = QR_MODAL_COPY[locale];

  const qrItems = card.items.filter((it) => it.qrReminder);
  const effectiveQrMode = qrMode === "calendar" && qrItems.length > 0 ? "calendar" : "summary";
  const activeQrItem = qrItems[Math.min(selectedQrIdx, Math.max(0, qrItems.length - 1))] ?? null;
  const qrCandidate = activeQrItem?.qrReminder ?? null;
  const icsContent =
    activeQrItem && qrCandidate
      ? buildIcsCalendarEvent(
          activeQrItem.vaccineId,
          qrCandidate.dueDateIso,
          qrCandidate.genericTitle,
          locale
        )
      : null;

  const summaryQrPayload = [
    `${card.heading} (${card.cantonLabel} · ${formatChDate(facts.referenceDate)})`,
    ...card.items.slice(0, 6).map((it) => {
      const statusTxt =
        it.bucket === "today_pharmacy"
          ? bLabels.today_pharmacy
          : it.bucket === "upcoming_date"
          ? `${bLabels.fromPrefix} ${formatChDate(it.nextDueDateIso)}`
          : it.bucket === "ask_doctor"
          ? bLabels.ask_doctor
          : bLabels.up_to_date;
      return `• ${it.title}: ${statusTxt} (${it.costLabel})`;
    }),
    `Info: ${card.infovacUrl}`,
  ]
    .join("\n")
    .slice(0, 850);

  const activeQrPayload =
    effectiveQrMode === "calendar" && icsContent ? icsContent : summaryQrPayload;

  const combinedIcsContent =
    qrItems.length > 1
      ? buildCombinedIcsCalendar(
          qrItems.map((it) => ({
            vaccineId: it.vaccineId,
            dueDateIso: it.qrReminder!.dueDateIso,
            genericTitle: it.qrReminder!.genericTitle,
          })),
          locale
        )
      : null;

  useEffect(() => {
    let active = true;
    if (open && activeQrPayload) {
      QRCode.toDataURL(activeQrPayload, { width: 172, margin: 1 })
        .then((url) => {
          if (active) setQrDataUrl(url);
        })
        .catch(() => {
          if (active) setQrDataUrl(null);
        });
    } else {
      setQrDataUrl(null);
    }
    return () => {
      active = false;
    };
  }, [open, activeQrPayload]);

  if (!open) return null;

  const neutralityCheck = assertBrandNeutral(
    [
      card.heading,
      card.intro,
      card.policyNote,
      ...card.items.flatMap((i) => [
        i.title,
        i.genericClass,
        i.protectsAgainst,
        i.commonSideEffects,
        i.costLabel,
        i.plainSummary,
      ]),
      gpSlip,
      icsContent ?? "",
      combinedIcsContent ?? "",
      summaryQrPayload,
      qCopy.postVaxNote,
    ].join("\n")
  );

  const handleCopyGp = async () => {
    try {
      await navigator.clipboard.writeText(gpSlip);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const triggerIcsDownload = (payload: string, filename: string) => {
    const blob = new Blob([payload], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="print-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="print-only-surface flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => setTab("patient")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold ${
                tab === "patient" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              {t.patientCardBtn}
            </button>
            <button
              type="button"
              onClick={() => setTab("gp")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold ${
                tab === "gp" ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              {t.gpSlipBtn}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              {neutralityCheck.passed ? "0 Brand Leaks" : "Neutrality Warning"}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <Printer className="h-3.5 w-3.5" />
              {c.printSummaryBtn}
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 print:overflow-visible print:p-0">
          {tab === "patient" ? (
            <div className="space-y-5">
              <div className="border-b border-slate-200 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-extrabold text-slate-900">{card.heading}</h2>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                    {card.cantonLabel} · {formatChDate(facts.referenceDate)}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{card.intro}</p>
                <p className="mt-1 text-xs font-semibold text-sky-800">{card.policyNote}</p>
              </div>

              {/* Actionable Patient Items (GSK Slide 9 Part A: what, why/protects against, timing, side effects, cost) */}
              <div className="space-y-3">
                {card.items.map((item) => (
                  <div
                    key={item.vaccineId}
                    className="break-inside-avoid rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                        <p className="text-[11px] text-slate-500">{item.genericClass}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          item.bucket === "today_pharmacy"
                            ? "bg-emerald-600 text-white"
                            : item.bucket === "upcoming_date"
                            ? "bg-amber-100 text-amber-950"
                            : item.bucket === "ask_doctor"
                            ? "bg-indigo-100 text-indigo-900"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {item.bucket === "today_pharmacy"
                          ? bLabels.today_pharmacy
                          : item.bucket === "upcoming_date"
                          ? `${bLabels.fromPrefix} ${formatChDate(item.nextDueDateIso)}`
                          : item.bucket === "ask_doctor"
                          ? bLabels.ask_doctor
                          : bLabels.up_to_date}
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-medium text-slate-800">{item.plainSummary}</p>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 rounded-lg border border-slate-200/80 bg-white p-2.5 text-xs sm:grid-cols-2">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          {c.protectsAgainstLabel}
                        </div>
                        <p className="mt-0.5 leading-snug text-slate-700">{item.protectsAgainst}</p>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                          {c.sideEffectsLabel}
                        </div>
                        <p className="mt-0.5 leading-snug text-slate-600">
                          {item.commonSideEffects}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`mt-2.5 inline-block rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        item.costTier === "tier1_okp_franchise_free"
                          ? "bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200"
                          : item.costTier === "tier2_recommended_self_pay"
                          ? "bg-amber-50 text-amber-950 ring-1 ring-amber-200"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.costLabel}
                    </div>
                  </div>
                ))}
              </div>

              {/* Co-Admin Note */}
              {card.coAdminNote && (
                <div className="break-inside-avoid rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-950">
                  {card.coAdminNote}
                </div>
              )}

              {/* Post-Vaccination Pharmacy Observation Note */}
              <div className="break-inside-avoid flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600" />
                <span>{qCopy.postVaxNote}</span>
              </div>

              {/* Always-On Client-Side Zero-PII QR Code (Take-Home Summary OR Multi-Vaccine .ics Reminder) */}
              {qrDataUrl && (
                <div className="break-inside-avoid space-y-3 rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
                  {/* Switch between Calendar QR (when follow-up due) and Take-Home Summary QR */}
                  <div className="no-print flex flex-wrap items-center justify-between gap-2">
                    {qrItems.length > 0 && (
                      <div className="inline-flex rounded-lg border border-sky-200 bg-white p-0.5">
                        <button
                          type="button"
                          onClick={() => setQrMode("calendar")}
                          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                            effectiveQrMode === "calendar"
                              ? "bg-sky-600 text-white"
                              : "text-sky-900 hover:bg-sky-50"
                          }`}
                        >
                          <Calendar className="h-3 w-3" />
                          {qCopy.modeCalendar}
                        </button>
                        <button
                          type="button"
                          onClick={() => setQrMode("summary")}
                          className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                            effectiveQrMode === "summary"
                              ? "bg-sky-600 text-white"
                              : "text-sky-900 hover:bg-sky-50"
                          }`}
                        >
                          <QrCode className="h-3 w-3" />
                          {qCopy.modeSummary}
                        </button>
                      </div>
                    )}

                    {effectiveQrMode === "calendar" && qrItems.length > 1 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {qrItems.map((qIt, idx) => (
                          <button
                            key={qIt.vaccineId}
                            type="button"
                            onClick={() => setSelectedQrIdx(idx)}
                            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                              idx === selectedQrIdx
                                ? "bg-sky-600 text-white"
                                : "bg-white text-sky-900 ring-1 ring-sky-200 hover:bg-sky-100"
                            }`}
                          >
                            {VACCINE_LABELS[locale][qIt.vaccineId].short} ·{" "}
                            {formatChDate(qIt.qrReminder!.dueDateIso)}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-4 sm:flex-row">
                    <img
                      src={qrDataUrl}
                      alt="Zero-PII QR code"
                      className="h-34 w-34 rounded-xl border border-sky-200 bg-white p-1.5 shadow-xs"
                    />
                    {effectiveQrMode === "calendar" && qrCandidate ? (
                      <div className="flex-1 space-y-1.5 text-center sm:text-left">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                          <Calendar className="h-3 w-3" />
                          Zero-PII QR (.ics)
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {qrCandidate.genericTitle} — {formatChDate(qrCandidate.dueDateIso)}
                        </h4>
                        <p className="text-xs text-slate-600">{qCopy.summaryDesc}</p>
                        <div className="no-print flex flex-wrap justify-center gap-2 pt-1 sm:justify-start">
                          <button
                            type="button"
                            onClick={() =>
                              icsContent &&
                              triggerIcsDownload(
                                icsContent,
                                `vaccine-reminder-${qrCandidate.dueDateIso}.ics`
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300 bg-white px-3 py-1 text-xs font-semibold text-sky-900 hover:bg-sky-100"
                          >
                            <Download className="h-3.5 w-3.5" />
                            {c.downloadSingleIcs}
                          </button>
                          {combinedIcsContent && (
                            <button
                              type="button"
                              onClick={() =>
                                triggerIcsDownload(
                                  combinedIcsContent,
                                  "vaccine-reminders-all.ics"
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-800"
                            >
                              <Download className="h-3.5 w-3.5" />
                              {c.downloadCombinedIcs} ({qrItems.length})
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 space-y-1.5 text-center sm:text-left">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                          <QrCode className="h-3 w-3" />
                          {qCopy.summaryBadge}
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">{qCopy.summaryTitle}</h4>
                        <p className="text-xs text-slate-600">{qCopy.summaryDesc}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Footer: Official Infovac Link & Neutrality Notice */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-xs text-slate-500">
                <span>{card.neutralityNotice}</span>
                <a
                  href={card.infovacUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline"
                >
                  {c.infovacLabel} (infovac.ch · L01)
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ) : (
            /* Zero-PII GP Handoff Slip */
            <div className="space-y-3">
              <div className="no-print flex items-center justify-between gap-2">
                <p className="text-xs text-slate-600">
                  0 PII · 0 Brand Leaks — ready to copy or print on A4 for physician handoff.
                </p>
                <button
                  type="button"
                  onClick={handleCopyGp}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied!" : "Copy Slip"}
                </button>
              </div>
              <pre className="print-gp-pre overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
                {gpSlip}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
