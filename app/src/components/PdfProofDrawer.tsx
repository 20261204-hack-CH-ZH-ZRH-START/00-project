"use client";

import React from "react";
import { ExternalLink, FileCheck2, Hash, X } from "lucide-react";
import { PDF_HIGHLIGHTS_PACK, SOURCES_PACK, type Locale } from "@/data/schemas";
import { UI_CHROME } from "@/engine/i18n";

interface PdfProofDrawerProps {
  citationId: string | null;
  locale?: Locale;
  onClose: () => void;
  onSelectCitation: (cid: string) => void;
}

const DOC_BADGE_NAMES: Record<string, string> = {
  D01: "BAG Impfplan 2026",
  D02: "KLV Art. 12a (2027)",
  D03: "BAG KLV Commentary",
  D04: "pharmaSuisse Cantons",
  D05: "BAG RSV Bulletin 2026",
};

const OPEN_ORIGINAL_COPY: Record<Locale, { openBtn: string; retrievedPrefix: string }> = {
  en: { openBtn: "Official Source URL", retrievedPrefix: "Retrieved" },
  de: { openBtn: "Offizielle Quelle öffnen", retrievedPrefix: "Abgerufen" },
  fr: { openBtn: "Source officielle", retrievedPrefix: "Consulté le" },
  it: { openBtn: "Fonte ufficiale", retrievedPrefix: "Consultato il" },
};

export function PdfProofDrawer({
  citationId,
  locale = "en",
  onClose,
  onSelectCitation,
}: PdfProofDrawerProps) {
  if (!citationId) return null;
  const citation = PDF_HIGHLIGHTS_PACK.citations[citationId];
  const docMeta = citation
    ? SOURCES_PACK.documents.find((d) => d.id === citation.docId)
    : undefined;
  const c = UI_CHROME[locale];
  const linkCopy = OPEN_ORIGINAL_COPY[locale];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-950 ring-1 ring-amber-300">
                <FileCheck2 className="h-3.5 w-3.5 text-amber-700" />
                {citation
                  ? `${DOC_BADGE_NAMES[citation.docId] ?? citation.docId} · p. ${citation.page}`
                  : citationId}
              </span>
              {citation && (
                <span className="text-xs font-medium text-slate-500">
                  {citation.versionDate}
                  {docMeta?.retrievedOn ? ` · ${linkCopy.retrievedPrefix} ${docMeta.retrievedOn}` : ""}
                </span>
              )}
              {docMeta?.sourceUrl?.startsWith("http") && (
                <a
                  href={docMeta.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-800 hover:bg-sky-100"
                >
                  {linkCopy.openBtn}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
            <h2 className="text-sm font-bold text-slate-900">
              {citation?.label ?? citationId}
            </h2>
            {citation && <p className="text-xs text-slate-600">{citation.docTitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label={c.pdfCloseLabel}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {citation ? (
            <>
              {/* Verbatim Quote */}
              <div className="rounded-xl border border-amber-300 bg-amber-50/90 p-3 text-xs text-amber-950">
                <div className="mb-1 text-[10px] font-bold uppercase tracking-wide text-amber-800">
                  {c.pdfQuoteHeading}
                </div>
                <p className="font-medium leading-relaxed">“{citation.quoteDe}”</p>
              </div>

              {/* Pre-rendered Official PDF Page with Exact Full-Line Yellow Highlight Overlays */}
              <div className="relative overflow-hidden rounded-xl border border-slate-300 bg-slate-100 shadow-sm">
                <img
                  src={citation.pageImage}
                  alt={`${citation.docTitle} page ${citation.page}`}
                  className="block h-auto w-full select-none"
                />
                {citation.highlightBoxes.map((box, i) => {
                  const [xmin, ymin, xmax, ymax] = box;
                  return (
                    <div
                      key={i}
                      aria-hidden="true"
                      className="pointer-events-none absolute rounded-xs border-2 border-amber-500/95 bg-yellow-300/40 shadow-xs"
                      style={{
                        left: `${Math.max(0, xmin * 100 - 0.3)}%`,
                        top: `${Math.max(0, ymin * 100 - 0.25)}%`,
                        width: `${Math.min(100, (xmax - xmin) * 100 + 0.6)}%`,
                        height: `${Math.min(100, (ymax - ymin) * 100 + 0.5)}%`,
                      }}
                    />
                  );
                })}
              </div>

              {/* SHA-256 Frozen Integrity Proof */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-100 px-3 py-2 font-mono text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Hash className="h-3.5 w-3.5 text-slate-500" />
                  SHA-256: {citation.sha256.slice(0, 24)}…
                </span>
                <span>{citation.fileName}</span>
              </div>

              {/* Quick Jump to Other Indexed Citations in Same Document */}
              <div className="space-y-1.5 border-t border-slate-100 pt-3">
                <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  {DOC_BADGE_NAMES[citation.docId] ?? citation.docTitle}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.values(PDF_HIGHLIGHTS_PACK.citations)
                    .filter((item) => item.docId === citation.docId)
                    .map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectCitation(item.id)}
                        className={`rounded-md px-2 py-1 text-[11px] font-semibold ${
                          item.id === citation.id
                            ? "bg-amber-500 text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        p.{item.page} · {item.label.split("—")[0]?.trim() || `p.${item.page}`}
                      </button>
                    ))}
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              Citation ID <code>{citationId}</code> is not in the local PDF highlight pack.
            </div>
          )}

          {/* Approved Official External Swiss Links (Infovac, Swissmedic, BAG) */}
          <div className="space-y-2 border-t border-slate-200 pt-4">
            <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Official Swiss Portals
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SOURCES_PACK.externalLinks.map((lnk) => (
                <a
                  key={lnk.id}
                  href={lnk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:border-sky-300 hover:bg-sky-50"
                >
                  <span className="truncate">{lnk.title}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sky-600" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
