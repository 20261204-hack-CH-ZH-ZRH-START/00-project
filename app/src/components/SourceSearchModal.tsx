"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  FileCheck2,
  MapPin,
  Scale,
  Search,
  X,
} from "lucide-react";
import {
  CANTONAL_PACK,
  CANTON_MAP,
  PDF_HIGHLIGHTS_PACK,
  SOURCES_PACK,
  type CantonCode,
  type Locale,
  type VaccineId,
} from "@/data/schemas";
import { VACCINE_LABELS } from "@/engine/i18n";

interface SourceSearchModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
  onOpenCitation: (citationId: string) => void;
  onOpenCantonGrid: (vaccineId: VaccineId, canton?: CantonCode) => void;
}

type FilterTab = "all" | "pdfs" | "cantons" | "okp2027";

const DOC_BADGE_NAMES: Record<string, string> = {
  D01: "BAG Impfplan 2026",
  D02: "KLV Art. 12a (2027)",
  D03: "BAG KLV Commentary",
  D04: "pharmaSuisse Cantons",
  D05: "BAG RSV Bulletin 2026",
};

const SEARCH_COPY: Record<
  Locale,
  {
    title: string;
    subtitle: string;
    placeholder: string;
    tabAll: string;
    tabPdfs: string;
    tabCantons: string;
    tabOkp: string;
    openPdfBtn: string;
    openMatrixBtn: string;
    noResults: string;
    quickTags: string[];
  }
> = {
  en: {
    title: "Search Official Swiss Sources",
    subtitle: "34 highlighted BAG / KLV PDF passages · 208 cantonal pharmacy laws · 2027 OKP rules",
    placeholder: "Search vaccine, canton, age, pregnancy, deductible, Polio, RSV…",
    tabAll: "All Sources",
    tabPdfs: "Official PDFs (34)",
    tabCantons: "26 Cantons (208)",
    tabOkp: "2027 OKP Reform",
    openPdfBtn: "Open Highlighted PDF",
    openMatrixBtn: "26-Canton Matrix",
    noResults: "No matching official rules found. Try searching a canton code (NE, ZH, FR) or vaccine.",
    quickTags: ["Herpes Zoster", "Neuchâtel", "RSV", "Schwangerschaft", "Polio", "Franchise"],
  },
  de: {
    title: "Offizielle Schweizer Quellen durchsuchen",
    subtitle: "34 markierte BAG-/KLV-PDF-Stellen · 208 kantonale Apothekenregeln · OKP-Reform 2027",
    placeholder: "Impfung, Kanton, Alter, Schwangerschaft, Franchise, Polio, RSV suchen…",
    tabAll: "Alle Quellen",
    tabPdfs: "Offizielle PDFs (34)",
    tabCantons: "26 Kantone (208)",
    tabOkp: "OKP-Reform 2027",
    openPdfBtn: "Markiertes PDF öffnen",
    openMatrixBtn: "26-Kantone-Matrix",
    noResults: "Keine passenden Einträge gefunden. Versuchen Sie einen Kantonscode (NE, ZH, FR) oder Impfstoff.",
    quickTags: ["Herpes Zoster", "Neuchâtel", "RSV", "Schwangerschaft", "Polio", "Franchise"],
  },
  fr: {
    title: "Rechercher dans les sources officielles",
    subtitle: "34 extraits PDF OFSP / OPAS surlignés · 208 règles cantonales · Réforme AOS 2027",
    placeholder: "Rechercher vaccin, canton, âge, grossesse, franchise, Polio, VRS…",
    tabAll: "Toutes les sources",
    tabPdfs: "PDF officiels (34)",
    tabCantons: "26 Cantons (208)",
    tabOkp: "Réforme AOS 2027",
    openPdfBtn: "Ouvrir le PDF surligné",
    openMatrixBtn: "Matrice 26 cantons",
    noResults: "Aucune règle officielle trouvée. Essayez un code cantonal (NE, ZH, FR) ou un vaccin.",
    quickTags: ["Zona", "Neuchâtel", "RSV", "Schwangerschaft", "Polio", "Franchise"],
  },
  it: {
    title: "Cerca nelle fonti ufficiali svizzere",
    subtitle: "34 passaggi PDF UFSP / OPre evidenziati · 208 regole cantonali · Riforma AOMS 2027",
    placeholder: "Cerca vaccino, cantone, età, gravidanza, franchigia, Polio, RSV…",
    tabAll: "Tutte le fonti",
    tabPdfs: "PDF ufficiali (34)",
    tabCantons: "26 Cantoni (208)",
    tabOkp: "Riforma AOMS 2027",
    openPdfBtn: "Apri PDF evidenziato",
    openMatrixBtn: "Matrice 26 cantoni",
    noResults: "Nessuna regola trovata. Prova con una sigla cantonale (TI, GR, NE) o un vaccino.",
    quickTags: ["Herpes Zoster", "Ticino", "RSV", "Schwangerschaft", "Polio", "Franchise"],
  },
};

const MULTILINGUAL_SYNONYMS: Record<string, string[]> = {
  shingles: ["herpes zoster", "gürtelrose", "zona", "herpes_zoster"],
  zona: ["herpes zoster", "gürtelrose", "shingles", "herpes_zoster"],
  flu: ["influenza", "grippe"],
  grippe: ["influenza", "flu"],
  tick: ["fsme", "zecken", "tbe", "meve"],
  tiques: ["fsme", "zecken", "tbe", "meve"],
  zecche: ["fsme", "zecken", "tbe"],
  pregnancy: ["schwanger", "grossesse", "gravidanza", "pregnant"],
  pregnant: ["schwanger", "grossesse", "gravidanza"],
  enceinte: ["schwanger", "pregnant"],
  deductible: ["franchise", "selbstbehalt", "quote-part"],
  tetanus: ["dtpa", "diphtherie", "pertussis", "tétanos", "coqueluche"],
  vrs: ["rsv", "synzytial"],
};

export function SourceSearchModal({
  open,
  locale,
  onClose,
  onOpenCitation,
  onOpenCantonGrid,
}: SourceSearchModalProps) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<FilterTab>("all");
  const inputRef = useRef<HTMLInputElement>(null);
  const copy = SEARCH_COPY[locale];

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
  }, [open]);

  const terms = useMemo(() => {
    const raw = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    return raw.map((token) => [token, ...(MULTILINGUAL_SYNONYMS[token] ?? [])]);
  }, [query]);

  const matchesAllTerms = (haystack: string) => {
    if (terms.length === 0) return true;
    const lower = haystack.toLowerCase();
    return terms.every((group) => group.some((syn) => lower.includes(syn)));
  };

  const pdfHits = useMemo(() => {
    if (tab !== "all" && tab !== "pdfs") return [];
    const all = Object.values(PDF_HIGHLIGHTS_PACK.citations);
    return all
      .filter((cit) =>
        matchesAllTerms(
          `${cit.label} ${cit.quoteDe} ${cit.docTitle} ${DOC_BADGE_NAMES[cit.docId] ?? ""} p.${cit.page}`
        )
      )
      .slice(0, terms.length === 0 ? 10 : 34);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terms, tab]);

  const cantonHits = useMemo(() => {
    if (tab !== "all" && tab !== "cantons") return [];
    return CANTONAL_PACK.rules
      .filter((r) => {
        const ct = CANTON_MAP[r.cantonCode];
        const vLabels = [
          VACCINE_LABELS.en[r.vaccineId].name,
          VACCINE_LABELS.de[r.vaccineId].name,
          VACCINE_LABELS.fr[r.vaccineId].name,
          VACCINE_LABELS.it[r.vaccineId].name,
        ].join(" ");
        return matchesAllTerms(
          `${r.cantonCode} ${ct?.cantonName ?? ""} ${r.vaccineId} ${vLabels} ${r.cantonalAuthorization} ${r.rawStatus} ${r.rawNote} ${r.sourceName} ${
            r.disagreesWithPharmaSuisse ? "conflict disagreement pharmasuisse" : ""
          }`
        );
      })
      .sort((a, b) => Number(b.disagreesWithPharmaSuisse) - Number(a.disagreesWithPharmaSuisse))
      .slice(0, terms.length === 0 ? 8 : 28);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terms, tab]);

  const okpHits = useMemo(() => {
    if (tab !== "all" && tab !== "okp2027") return [];
    return CANTONAL_PACK.national2027.filter((item) =>
      matchesAllTerms(`${item.topic} ${item.rule} ${item.source} 2027 okp klv franchise`)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terms, tab]);

  if (!open) return null;

  const totalShown = pdfHits.length + cantonHits.length + okpHits.length;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-12 backdrop-blur-xs sm:pt-16"
      onClick={onClose}
    >
      <div
        className="flex max-h-[84vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header + Instant Search Input */}
        <div className="space-y-3 border-b border-slate-200 px-5 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-sky-600" />
                <h2 className="text-base font-extrabold text-slate-900">{copy.title}</h2>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">{copy.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.placeholder}
              className="w-full rounded-xl border border-slate-300 bg-slate-50/70 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
              {(
                [
                  { id: "all", label: copy.tabAll },
                  { id: "pdfs", label: copy.tabPdfs },
                  { id: "cantons", label: copy.tabCantons },
                  { id: "okp2027", label: copy.tabOkp },
                ] as const
              ).map((tItem) => (
                <button
                  key={tItem.id}
                  type="button"
                  onClick={() => setTab(tItem.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                    tab === tItem.id
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tItem.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {copy.quickTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Stream */}
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {totalShown === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-600">
              {copy.noResults}
            </div>
          ) : (
            <>
              {/* 1. Highlighted Official PDF Citations */}
              {pdfHits.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    {copy.tabPdfs} ({pdfHits.length})
                  </div>
                  <div className="space-y-2">
                    {pdfHits.map((cit) => {
                      const docMeta = SOURCES_PACK.documents.find((d) => d.id === cit.docId);
                      return (
                        <div
                          key={cit.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition-colors hover:border-amber-300 hover:bg-amber-50/40"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-950 ring-1 ring-amber-300">
                                <FileCheck2 className="h-3 w-3 text-amber-700" />
                                {DOC_BADGE_NAMES[cit.docId] ?? cit.docId} · p.{cit.page}
                              </span>
                              <span className="text-xs font-bold text-slate-900">{cit.label}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              {docMeta?.sourceUrl?.startsWith("http") && (
                                <a
                                  href={docMeta.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] font-semibold text-slate-500 hover:text-sky-700"
                                  title={docMeta.title}
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenCitation(cit.id);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-amber-600"
                              >
                                {copy.openPdfBtn}
                              </button>
                            </div>
                          </div>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-700">
                            “{cit.quoteDe}”
                          </p>
                          <div className="mt-1 text-[10px] text-slate-400">
                            {cit.versionDate}
                            {docMeta?.retrievedOn ? ` · Retrieved ${docMeta.retrievedOn}` : ""}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Cantonal Pharmacy Rules (26 Cantons x 8 Vaccines) */}
              {cantonHits.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    {copy.tabCantons} ({cantonHits.length})
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {cantonHits.map((r) => {
                      const ct = CANTON_MAP[r.cantonCode];
                      const authBadge =
                        r.cantonalAuthorization === "allowed"
                          ? "bg-emerald-100 text-emerald-900"
                          : r.cantonalAuthorization === "follow_up_doses_only"
                          ? "bg-amber-100 text-amber-950"
                          : "bg-red-100 text-red-900";
                      return (
                        <div
                          key={r.key}
                          className={`flex flex-col justify-between gap-2 rounded-xl border p-3 text-xs ${
                            r.disagreesWithPharmaSuisse
                              ? "border-red-300 bg-red-50/60"
                              : "border-slate-200 bg-white"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                                <MapPin className="h-3 w-3 text-red-600" />
                                {r.cantonCode} ({ct?.cantonName}) ·{" "}
                                {VACCINE_LABELS[locale][r.vaccineId].short}
                              </span>
                              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${authBadge}`}>
                                {r.rawStatus}
                              </span>
                            </div>
                            <p className="line-clamp-2 text-[11px] text-slate-600">
                              {r.rawNote || r.sourceName}
                            </p>
                          </div>
                          <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5 text-[11px]">
                            <span className="truncate text-slate-400">
                              {r.sourceName} ({r.sourceDate || "02.12.2026"})
                            </span>
                            <div className="flex shrink-0 items-center gap-2">
                              {r.sourceUrl.startsWith("http") && (
                                <a
                                  href={r.sourceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-sky-700 hover:underline"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenCantonGrid(r.vaccineId, r.cantonCode);
                                }}
                                className="font-bold text-sky-700 hover:underline"
                              >
                                {copy.openMatrixBtn}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Federal 2027 OKP Rules */}
              {okpHits.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                    {copy.tabOkp} ({okpHits.length})
                  </div>
                  <div className="space-y-2">
                    {okpHits.map((n, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-sky-200/80 bg-sky-50/50 p-3 text-xs"
                      >
                        <div className="flex items-center gap-1.5 font-bold text-slate-900">
                          <Scale className="h-3.5 w-3.5 text-sky-600" />
                          {n.topic}
                        </div>
                        <p className="mt-1 leading-relaxed text-slate-700">{n.rule}</p>
                        <div className="mt-1 text-[10px] text-slate-500">{n.source}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
