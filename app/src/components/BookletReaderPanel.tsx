"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Trash2,
  Upload,
  X,
  ZoomIn,
} from "lucide-react";
import {
  BOOKLETS_B1_B5_PACK,
  type BookletFixture,
  type CantonCode,
  type Locale,
  type VaccineId,
} from "@/data/schemas";
import { formatChDate, UI_CHROME, UI_STRINGS } from "@/engine/i18n";
import type { NormalizedDose } from "@/engine/types";
import { detectBlurryRowIndices } from "@/lib/ocr/blur";
import { preprocessBookletImage } from "@/lib/ocr/preprocess";
import type { OcrHealthResponse } from "@/app/api/ocr-health/route";
import type { ParseBookletApiResponse } from "@/app/api/parse-booklet/route";

interface EditableAntigenPreset {
  key: string;
  label: string;
  tokens: string[];
  vaccineId: VaccineId | "bonus";
  isLive: boolean;
  adjuvant?: string;
}

const EDITABLE_ANTIGEN_PRESETS: EditableAntigenPreset[] = [
  { key: "dTpa", label: "dTpa (D+T+PA)", tokens: ["D", "T", "PA"], vaccineId: "dtpa", isLive: false },
  { key: "dT", label: "dT (D+T)", tokens: ["D", "T"], vaccineId: "dtpa", isLive: false },
  { key: "dTpa-IPV", label: "dTpa-IPV", tokens: ["D", "T", "PA", "IPV"], vaccineId: "dtpa", isLive: false },
  { key: "FSME", label: "FSME / TBE", tokens: ["FSME"], vaccineId: "fsme", isLive: false },
  { key: "PCV20", label: "PCV20", tokens: ["PCV20"], vaccineId: "pneumococcal", isLive: false },
  { key: "PCV21", label: "PCV21", tokens: ["PCV21"], vaccineId: "pneumococcal", isLive: false },
  { key: "PCV15", label: "PCV15", tokens: ["PCV15"], vaccineId: "pneumococcal", isLive: false },
  { key: "PCV13", label: "PCV13", tokens: ["PCV13"], vaccineId: "pneumococcal", isLive: false },
  { key: "PPV23", label: "PPV23", tokens: ["PPV23"], vaccineId: "pneumococcal", isLive: false },
  { key: "HZ_RZV", label: "HZ Subunit (RZV)", tokens: ["HZ_RZV"], vaccineId: "herpes_zoster", isLive: false, adjuvant: "AS01E" },
  { key: "HZ_ZVL", label: "HZ Live (ZVL)", tokens: ["HZ_ZVL"], vaccineId: "herpes_zoster", isLive: true },
  { key: "MEN_ACWY", label: "MenACWY", tokens: ["MEN_ACWY"], vaccineId: "meningococcal", isLive: false },
  { key: "MEN_B", label: "MenB", tokens: ["MEN_B"], vaccineId: "meningococcal", isLive: false },
  { key: "FLU_STANDARD", label: "Influenza (Std)", tokens: ["FLU_STANDARD"], vaccineId: "influenza", isLive: false },
  { key: "FLU_HIGH_DOSE", label: "Influenza (HD)", tokens: ["FLU_HIGH_DOSE"], vaccineId: "influenza", isLive: false },
  { key: "COVID19", label: "COVID-19", tokens: ["COVID19"], vaccineId: "covid19", isLive: false },
  { key: "RSV_ADULT", label: "RSV (Adult)", tokens: ["RSV_ADULT"], vaccineId: "rsv", isLive: false },
  { key: "RSV_MATERNAL_ADULT", label: "RSV (Maternal/Adult)", tokens: ["RSV_MATERNAL_ADULT"], vaccineId: "rsv", isLive: false },
  { key: "MMR", label: "MMR", tokens: ["MMR"], vaccineId: "bonus", isLive: true },
  { key: "HBV", label: "Hepatitis B", tokens: ["HBV"], vaccineId: "bonus", isLive: false },
  { key: "HPV", label: "HPV", tokens: ["HPV"], vaccineId: "bonus", isLive: false },
  { key: "HAV", label: "Hepatitis A", tokens: ["HAV"], vaccineId: "bonus", isLive: false },
  { key: "VZV", label: "Varicella (VZV)", tokens: ["VZV"], vaccineId: "bonus", isLive: true },
];

interface BookletReaderPanelProps {
  locale: Locale;
  activeBookletId: string | null;
  doses: NormalizedDose[];
  dobIso?: string | null;
  onLoadFixture: (bookletId: string) => void;
  onLiveUploadResult: (
    doses: NormalizedDose[],
    meta: {
      allergiesText?: string | null;
      remarksText?: string | null;
      dobIso?: string | null;
      inferredCanton?: CantonCode | null;
      detectedLanguage?: Locale | null;
      appendSpread?: boolean;
    }
  ) => void;
  onUpdateDose: (
    doseId: string,
    patch: Partial<NormalizedDose>,
    actionLabel?: string
  ) => void;
  onDeleteDose: (doseId: string) => void;
  onAddManualDose: (newDose: NormalizedDose) => void;
}

async function flagClientBlurryRows(
  dataUrl: string,
  mimeType: string,
  doses: NormalizedDose[]
): Promise<NormalizedDose[]> {
  if (mimeType === "application/pdf" || doses.length < 2 || typeof window === "undefined") {
    return doses;
  }
  try {
    const img = new Image();
    img.src = dataUrl;
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error("img decode failed"));
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;
    const ctx = canvas.getContext("2d");
    if (!ctx || canvas.width <= 0 || canvas.height <= 0) return doses;
    ctx.drawImage(img, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const boxes = doses.map((d) => d.rowBox2d ?? ([100, 50, 200, 950] as [number, number, number, number]));
    const { blurryIndices } = detectBlurryRowIndices(imageData, boxes);
    if (blurryIndices.length === 0) return doses;
    const blurrySet = new Set(blurryIndices);
    return doses.map((d, idx) => {
      if (!blurrySet.has(idx) || d.pharmacistConfirmed) return d;
      const warn =
        "Low sharpness detected on row (Laplacian blur guard) — pharmacist confirmation required.";
      return {
        ...d,
        legibility: d.legibility === "clear" ? "partial" : d.legibility,
        needsPharmacistVerification: true,
        guardWarnings: d.guardWarnings.includes(warn) ? d.guardWarnings : [...d.guardWarnings, warn],
      };
    });
  } catch {
    return doses;
  }
}

const CAMERA_COPY: Record<
  Locale,
  {
    useCameraBtn: string;
    appendCameraBtn: string;
    modalTitle: string;
    alignHint: string;
    flipBtn: string;
    captureBtn: string;
    cancelBtn: string;
    fallbackBtn: string;
    cameraErr: string;
  }
> = {
  en: {
    useCameraBtn: "Use Camera",
    appendCameraBtn: "+ Camera Page",
    modalTitle: "Scan Vaccination Booklet Page",
    alignHint: "Hold the open booklet steady in good light so dates and stamps stay sharp.",
    flipBtn: "Switch Camera",
    captureBtn: "Capture & Scan Page",
    cancelBtn: "Cancel",
    fallbackBtn: "Take Photo via System Camera",
    cameraErr:
      "Webcam access was blocked or unavailable in this browser. Use 'Upload Photo / PDF' or system camera below.",
  },
  de: {
    useCameraBtn: "Kamera starten",
    appendCameraBtn: "+ Kamera-Seite",
    modalTitle: "Impfausweis-Doppelseite scannen",
    alignHint: "Impfausweis ruhig bei gutem Licht ins Bild halten, damit Datum und Stempel scharf sind.",
    flipBtn: "Kamera wechseln",
    captureBtn: "Foto aufnehmen & prüfen",
    cancelBtn: "Abbrechen",
    fallbackBtn: "System-Kamera / Datei wählen",
    cameraErr:
      "Kamerazugriff im Browser nicht verfügbar oder blockiert. Bitte «Eigenes Foto / PDF» oder System-Kamera nutzen.",
  },
  fr: {
    useCameraBtn: "Utiliser la caméra",
    appendCameraBtn: "+ Page caméra",
    modalTitle: "Scanner le carnet de vaccination",
    alignHint: "Tenez la double page bien éclairée pour que les dates et tampons soient nets.",
    flipBtn: "Changer de caméra",
    captureBtn: "Capturer & analyser",
    cancelBtn: "Annuler",
    fallbackBtn: "Appareil photo système",
    cameraErr:
      "Accès caméra refusé ou indisponible. Utilisez « Photo / PDF » ou l'appareil photo ci-dessous.",
  },
  it: {
    useCameraBtn: "Usa fotocamera",
    appendCameraBtn: "+ Pagina fotocamera",
    modalTitle: "Scansiona libretto vaccinale",
    alignHint: "Tieni la doppia pagina ben illuminata affinché date e timbri siano nitidi.",
    flipBtn: "Cambia fotocamera",
    captureBtn: "Scatta e analizza",
    cancelBtn: "Annulla",
    fallbackBtn: "Fotocamera di sistema",
    cameraErr:
      "Accesso alla fotocamera non disponibile. Usa « Carica foto / PDF » o il pulsante qui sotto.",
  },
};

export function BookletReaderPanel({
  locale,
  activeBookletId,
  doses,
  dobIso,
  onLoadFixture,
  onLiveUploadResult,
  onUpdateDose,
  onDeleteDose,
  onAddManualDose,
}: BookletReaderPanelProps) {
  const t = UI_STRINGS[locale];
  const c = UI_CHROME[locale];
  const cam = CAMERA_COPY[locale];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const appendInputRef = useRef<HTMLInputElement>(null);
  const cameraFallbackRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [privacyMask, setPrivacyMask] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [uploadedSpreads, setUploadedSpreads] = useState<Record<number, string>>({});
  const [nextSpreadIdx, setNextSpreadIdx] = useState(0);
  const [zoomSpreadUrl, setZoomSpreadUrl] = useState<string | null>(null);
  const [editingDates, setEditingDates] = useState<Record<string, string>>({});
  const [editingPresetKeys, setEditingPresetKeys] = useState<Record<string, string>>({});
  const [ocrHealth, setOcrHealth] = useState<OcrHealthResponse | null>(null);

  // Live Webcam Modal State
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraAppendMode, setCameraAppendMode] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<"environment" | "user">("environment");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraReady, setCameraReady] = useState(false);

  // Inline manual dose adder state
  const [showManualAdd, setShowManualAdd] = useState(false);
  const [manualDate, setManualDate] = useState("2024-10-15");
  const [manualPresetKey, setManualPresetKey] = useState<string>("dTpa");

  useEffect(() => {
    let active = true;
    fetch("/api/ocr-health")
      .then((r) => (r.ok ? (r.json() as Promise<OcrHealthResponse>) : null))
      .then((d) => {
        if (active && d) setOcrHealth(d);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  };

  useEffect(() => {
    if (!cameraOpen) {
      stopCameraStream();
      return;
    }
    let cancelled = false;
    setCameraError(null);
    setCameraReady(false);

    async function initStream() {
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setCameraError(cam.cameraErr);
        return;
      }
      stopCameraStream();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: cameraFacing },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((tr) => tr.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setCameraReady(true);
      } catch {
        if (!cancelled) {
          setCameraError(cam.cameraErr);
        }
      }
    }

    void initStream();
    return () => {
      cancelled = true;
      stopCameraStream();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraOpen, cameraFacing]);

  const handleOpenCamera = (appendMode: boolean) => {
    setCameraAppendMode(appendMode);
    setCameraOpen(true);
  };

  const handleCaptureWebcamFrame = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth <= 0 || video.videoHeight <= 0) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `booklet-scan-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        const shouldAppend = cameraAppendMode;
        setCameraOpen(false);
        stopCameraStream();
        void processFiles([file], shouldAppend);
      },
      "image/jpeg",
      0.94
    );
  };

  const activeFixture: BookletFixture | undefined = BOOKLETS_B1_B5_PACK.booklets.find(
    (b) => b.id === activeBookletId
  );

  const unverifiedCount = doses.filter(
    (d) => d.needsPharmacistVerification && !d.pharmacistConfirmed
  ).length;

  const processFiles = async (files: FileList | File[], appendMode: boolean) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;
    setUploading(true);
    setUploadNotice(null);

    let baseSpread = appendMode ? nextSpreadIdx : 0;
    const accumulatedDoses: NormalizedDose[] = [];
    let latestDob: string | null | undefined = dobIso;
    let latestAllergies: string | null | undefined = null;
    let latestRemarks: string | null | undefined = null;
    let latestCanton: CantonCode | null | undefined = null;
    let latestLang: Locale | null | undefined = null;
    const newSpreadUrls: Record<number, string> = appendMode ? { ...uploadedSpreads } : {};
    const modelsUsed = new Set<string>();

    try {
      for (let i = 0; i < fileArray.length; i++) {
        const file = fileArray[i];
        const sIdx = baseSpread + i;
        const processed = await preprocessBookletImage(file, {
          applyPrivacyMask: privacyMask,
          spreadIndex: sIdx,
        });
        if (processed.mimeType !== "application/pdf") {
          newSpreadUrls[sIdx] = processed.dataUrl;
        }

        const res = await fetch("/api/parse-booklet", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageBase64: processed.base64,
            mimeType: processed.mimeType,
            languageHint: locale,
            dobIso: latestDob,
            spreadIndex: sIdx,
          }),
        });
        const data = (await res.json()) as ParseBookletApiResponse;
        if (data.status === "api_key_missing") {
          setUploadedSpreads(newSpreadUrls);
          setUploadNotice(
            data.message ??
              "Add GEMINI_API_KEY in app/.env.local for live OCR, or select B1–B5 above."
          );
          return;
        }
        if (data.status === "ok" && data.doses) {
          const checkedDoses = await flagClientBlurryRows(
            processed.dataUrl,
            processed.mimeType,
            data.doses
          );
          accumulatedDoses.push(...checkedDoses);
          if (data.patientDobIso) latestDob = data.patientDobIso;
          if (data.allergiesText) latestAllergies = data.allergiesText;
          if (data.remarksText) latestRemarks = data.remarksText;
          if (data.inferredCanton) latestCanton = data.inferredCanton;
          if (data.detectedLanguage) latestLang = data.detectedLanguage;
          if (data.pass1Model) modelsUsed.add(data.pass1Model);
          if (data.pass2Model) modelsUsed.add(`Pass2:${data.pass2Model}`);
        } else {
          setUploadNotice(data.message ?? "Could not extract booklet rows.");
          return;
        }
      }

      setUploadedSpreads(newSpreadUrls);
      setNextSpreadIdx(baseSpread + fileArray.length);
      setUploadNotice(
        `Live Vision OK (${Array.from(modelsUsed).join(" + ")}) — ${accumulatedDoses.length} rows normalized across ${fileArray.length} file(s).`
      );
      onLiveUploadResult(accumulatedDoses, {
        allergiesText: latestAllergies,
        remarksText: latestRemarks,
        dobIso: latestDob,
        inferredCanton: latestCanton,
        detectedLanguage: latestLang,
        appendSpread: appendMode,
      });
    } catch {
      setUploadNotice("Upload failed — check image/PDF format or use offline B1–B5 fixtures.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
      if (appendInputRef.current) appendInputRef.current.value = "";
    }
  };

  const getSpreadImageForDose = (dose: NormalizedDose): string | null => {
    if (activeFixture) {
      return (
        activeFixture.spreadImages[dose.spreadIndex ?? 0] ??
        activeFixture.spreadImages[0] ??
        null
      );
    }
    const idx = dose.spreadIndex ?? 0;
    return uploadedSpreads[idx] ?? Object.values(uploadedSpreads)[0] ?? null;
  };

  const inferPresetKeyForDose = (dose: NormalizedDose): string => {
    const match = EDITABLE_ANTIGEN_PRESETS.find(
      (p) =>
        p.tokens.length === dose.tokens.length &&
        p.tokens.every((t) => dose.tokens.includes(t))
    );
    return match?.key ?? "__keep__";
  };

  const handleConfirmRow = (dose: NormalizedDose) => {
    const chosenDate = editingDates[dose.id] ?? dose.dateIso ?? null;
    const chosenKey = editingPresetKeys[dose.id];
    const preset = chosenKey
      ? EDITABLE_ANTIGEN_PRESETS.find((p) => p.key === chosenKey)
      : undefined;
    const patch: Partial<NormalizedDose> = {
      dateIso: chosenDate,
      pharmacistConfirmed: true,
      needsPharmacistVerification: false,
    };
    if (preset) {
      patch.tokens = preset.tokens;
      patch.vaccineId = preset.vaccineId;
      patch.isLive = preset.isLive;
      patch.adjuvant = preset.adjuvant;
      patch.subtypeAmbiguous = false;
      patch.frDtpPertussisUnknown = false;
    }
    onUpdateDose(dose.id, patch, `Confirmed (${dose.id})`);
  };

  const handleCreateManualDose = () => {
    const preset =
      EDITABLE_ANTIGEN_PRESETS.find((p) => p.key === manualPresetKey) ??
      EDITABLE_ANTIGEN_PRESETS[0];
    const id = `manual-${Date.now().toString(36)}`;
    onAddManualDose({
      id,
      rawLabelReadOnly: `Manual Entry (${preset.label})`,
      tokens: preset.tokens,
      vaccineId: preset.vaccineId,
      isLive: preset.isLive,
      adjuvant: preset.adjuvant,
      dateIso: manualDate || null,
      dateRaw: manualDate ? formatChDate(manualDate) : null,
      datePrecision: manualDate ? "day" : "missing",
      expiryDateQuarantined: null,
      isCrossedOut: false,
      isPassiveIg: false,
      needsPharmacistVerification: false,
      pharmacistConfirmed: true,
      entryProvenance: "verified_stamped",
      legibility: "clear",
      guardWarnings: [],
      subtypeAmbiguous: false,
      frDtpPertussisUnknown: false,
    });
    setShowManualAdd(false);
  };

  return (
    <section
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        if (e.dataTransfer.files?.length) {
          void processFiles(e.dataTransfer.files, false);
        }
      }}
      className="no-print space-y-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs"
    >
      {/* Top Controls: B1-B5 Instant Selector + Live Multi-Spread Upload */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
            <BookOpen className="h-3.5 w-3.5 text-sky-600" />
            <span>{t.bookletSelectLabel}</span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold normal-case ${
                ocrHealth?.liveVisionAvailable
                  ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                  : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
              }`}
            >
              <Sparkles className="h-2.5 w-2.5" />
              {ocrHealth?.liveVisionAvailable ? c.liveVisionReady : c.offlineFixtureMode}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BOOKLETS_B1_B5_PACK.booklets.map((b) => {
              const isSelected = activeBookletId === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setUploadNotice(null);
                    setUploadedSpreads({});
                    setNextSpreadIdx(0);
                    onLoadFixture(b.id);
                  }}
                  className={`rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-all ${
                    isSelected
                      ? "border-sky-600 bg-sky-600 text-white shadow-xs"
                      : "border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-300 hover:bg-sky-50"
                  }`}
                >
                  <span className="font-bold">{b.id}</span> ·{" "}
                  {b.patientSummary.displayName.replace(" (Fictional)", "")} (
                  {b.patientSummary.ageOnRefDate}
                  {b.patientSummary.sex}, {b.patientSummary.canton})
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Photo/PDF Upload + Surgical Cover PII Mask + Manual Dose */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2 lg:border-t-0 lg:pt-0">
          <button
            type="button"
            onClick={() => setPrivacyMask((p) => !p)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              privacyMask
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-slate-200 bg-slate-50 text-slate-600"
            }`}
            title="Masks ONLY Cover Page 1 Name & Street locally in Canvas (preserves DOB, PLZ/City, Allergies, and all vaccination spreads)"
          >
            {privacyMask ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            Cover PII Mask {privacyMask ? "ON" : "OFF"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={(e) => e.target.files && void processFiles(e.target.files, false)}
            className="hidden"
          />
          <input
            ref={cameraFallbackRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => {
              if (e.target.files?.length) {
                setCameraOpen(false);
                void processFiles(e.target.files, cameraAppendMode);
              }
            }}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => handleOpenCamera(false)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-bold text-white shadow-2xs hover:bg-sky-700 disabled:opacity-50"
          >
            <Camera className="h-3.5 w-3.5" />
            {cam.useCameraBtn}
          </button>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5 text-sky-600" />
            )}
            {t.uploadOwnLabel}
          </button>

          {!activeFixture && Object.keys(uploadedSpreads).length > 0 && (
            <>
              <input
                ref={appendInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,application/pdf"
                onChange={(e) => e.target.files && void processFiles(e.target.files, true)}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => handleOpenCamera(true)}
                className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50"
              >
                <Camera className="h-3.5 w-3.5" />
                {cam.appendCameraBtn}
              </button>
              <button
                type="button"
                disabled={uploading}
                onClick={() => appendInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 disabled:opacity-50"
              >
                {c.appendSpreadBtn}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setShowManualAdd((s) => !s)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Plus className="h-3.5 w-3.5" />
            {c.addManualDoseBtn.replace(/^\+\s*/, "")}
          </button>
        </div>
      </div>

      {/* Inline Manual Dose Adder */}
      {showManualAdd && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs">
          <span className="font-bold text-sky-950">{c.addManualDoseBtn}:</span>
          <input
            type="date"
            value={manualDate}
            onChange={(e) => setManualDate(e.target.value)}
            className="rounded-lg border border-sky-300 bg-white px-2 py-1 text-xs"
          />
          <select
            value={manualPresetKey}
            onChange={(e) => setManualPresetKey(e.target.value)}
            className="rounded-lg border border-sky-300 bg-white px-2 py-1 font-mono text-xs font-bold text-slate-900"
          >
            {EDITABLE_ANTIGEN_PRESETS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleCreateManualDose}
            className="rounded-lg bg-sky-600 px-3 py-1 font-bold text-white hover:bg-sky-700"
          >
            Add
          </button>
          <button
            type="button"
            onClick={() => setShowManualAdd(false)}
            className="rounded-lg px-2 py-1 text-slate-600 hover:bg-slate-200/70"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Upload / API Key Status Notice */}
      {uploadNotice && (
        <div className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs text-sky-950">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
          <div className="flex-1">{uploadNotice}</div>
          <button
            type="button"
            onClick={() => setUploadNotice(null)}
            className="text-sky-600 hover:text-sky-900"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Active Fixture Metadata + Spread Thumbnails */}
      {activeFixture && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-xs font-bold text-white">
                  {activeFixture.id}
                </span>
                <span className="text-sm font-bold text-slate-900">
                  {activeFixture.patientSummary.displayName}
                </span>
                <span className="text-xs text-slate-600">
                  DOB {formatChDate(activeFixture.patientSummary.dob)} (Age{" "}
                  {activeFixture.patientSummary.ageOnRefDate} on 05.12.2026) ·{" "}
                  {activeFixture.patientSummary.city} ({activeFixture.patientSummary.canton})
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeFixture.plantedTraps.map((trap, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-900 ring-1 ring-amber-200/80"
                  >
                    <AlertTriangle className="h-3 w-3 shrink-0 text-amber-600" />
                    {trap}
                  </span>
                ))}
              </div>
            </div>

            {/* Spread Preview Thumbnails */}
            <div className="flex shrink-0 items-center gap-2">
              {activeFixture.spreadImages.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setZoomSpreadUrl(imgUrl)}
                  className="group relative h-14 w-20 overflow-hidden rounded-lg border border-slate-300 bg-white shadow-2xs transition-transform hover:scale-105"
                  title={`Inspect spread ${idx + 1}`}
                >
                  <img
                    src={imgUrl}
                    alt={`${activeFixture.id} spread ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-1 bottom-1 rounded bg-slate-900/75 px-1 text-[9px] font-bold text-white">
                    p.{idx * 2 + 1}-{idx * 2 + 2}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Unverified Rows Amber Banner */}
      {unverifiedCount > 0 && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-950">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>{unverifiedCount}</strong> {t.verifyRowBanner}
          </span>
        </div>
      )}

      {/* Cropped-Row HITL Verification Strip */}
      {doses.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full min-w-[860px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                <th className="px-3 py-2">Booklet Crop (Visual Proof)</th>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Raw Entry (Read-Only Proof)</th>
                <th className="px-3 py-2">Generic Tokens (CH VACD)</th>
                <th className="px-3 py-2">Safety Guards &amp; HITL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {doses.map((dose) => {
                const spreadImg = getSpreadImageForDose(dose);
                const needsHitl = dose.needsPharmacistVerification && !dose.pharmacistConfirmed;
                return (
                  <tr
                    key={dose.id}
                    className={
                      needsHitl
                        ? "bg-amber-50/80"
                        : dose.isCrossedOut || dose.isPassiveIg
                        ? "bg-slate-50/80 opacity-75"
                        : "bg-white hover:bg-slate-50/50"
                    }
                  >
                    {/* Calibrated Wide Cropped Row Visual Strip */}
                    <td className="px-3 py-2">
                      {spreadImg && dose.rowBox2d ? (
                        <button
                          type="button"
                          onClick={() => setZoomSpreadUrl(spreadImg)}
                          className="group relative block h-11 w-56 overflow-hidden rounded-md border border-slate-300 bg-amber-50/40 shadow-2xs"
                          title="Click to inspect full booklet spread"
                        >
                          <RowCropPreview imageUrl={spreadImg} box={dose.rowBox2d} />
                          <span className="absolute right-1 bottom-0.5 hidden rounded bg-slate-900/80 p-0.5 text-white group-hover:block">
                            <ZoomIn className="h-3 w-3" />
                          </span>
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-400">Manual / PDF</span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="px-3 py-2 font-mono">
                      <div
                        className={`font-bold ${
                          dose.isCrossedOut ? "line-through text-slate-400" : "text-slate-900"
                        }`}
                      >
                        {dose.dateIso ? formatChDate(dose.dateIso) : dose.dateRaw ?? "?"}
                      </div>
                      {dose.dateRaw && dose.dateIso && dose.dateRaw !== formatChDate(dose.dateIso) && (
                        <div className="text-[10px] text-slate-500">raw: {dose.dateRaw}</div>
                      )}
                      {dose.expiryDateQuarantined && (
                        <span className="mt-0.5 inline-block rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">
                          EXP {dose.expiryDateQuarantined} ignored
                        </span>
                      )}
                    </td>

                    {/* Raw Read-Only Proof Column (HMG Art. 32/55 quarantine) */}
                    <td className="px-3 py-2">
                      <div
                        className={`font-medium ${
                          dose.isCrossedOut ? "line-through text-slate-400" : "text-slate-700"
                        }`}
                      >
                        {dose.rawLabelReadOnly}
                      </div>
                      {dose.sectionHeaderRaw && (
                        <div className="text-[10px] text-slate-400">
                          Table: {dose.sectionHeaderRaw}
                        </div>
                      )}
                      {dose.pass2Alternative && (
                        <div className="mt-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900">
                          Pass-2 alt: {dose.pass2Alternative}
                        </div>
                      )}
                    </td>

                    {/* Generic Normalized Tokens */}
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        {dose.tokens.map((tok, i) => (
                          <span
                            key={i}
                            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                              dose.isPassiveIg
                                ? "bg-red-100 text-red-800"
                                : tok === "UNRECOGNIZED"
                                ? "bg-amber-200 text-amber-950"
                                : "bg-sky-100 text-sky-900"
                            }`}
                          >
                            {tok}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Guards & Full HITL Controls */}
                    <td className="px-3 py-2">
                      <div className="space-y-1.5">
                        {dose.guardWarnings.map((w, i) => (
                          <div key={i} className="text-[11px] leading-snug text-amber-900">
                            • {w}
                          </div>
                        ))}
                        {needsHitl ? (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            <input
                              type="date"
                              value={editingDates[dose.id] ?? dose.dateIso ?? ""}
                              onChange={(e) =>
                                setEditingDates((prev) => ({
                                  ...prev,
                                  [dose.id]: e.target.value,
                                }))
                              }
                              className="rounded border border-amber-400 bg-white px-1.5 py-0.5 text-[11px]"
                            />
                            <select
                              aria-label="Override generic antigen"
                              value={editingPresetKeys[dose.id] ?? inferPresetKeyForDose(dose)}
                              onChange={(e) =>
                                setEditingPresetKeys((prev) => ({
                                  ...prev,
                                  [dose.id]: e.target.value,
                                }))
                              }
                              className="rounded border border-amber-400 bg-white px-1 py-0.5 font-mono text-[11px] font-bold text-slate-900"
                            >
                              <option value="__keep__">Keep parsed ({dose.tokens.join("+")})</option>
                              {EDITABLE_ANTIGEN_PRESETS.map((p) => (
                                <option key={p.key} value={p.key}>
                                  {p.label}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => handleConfirmRow(dose)}
                              className="inline-flex items-center gap-1 rounded-md bg-amber-600 px-2 py-1 text-[11px] font-bold text-white hover:bg-amber-700"
                            >
                              <Check className="h-3 w-3" />
                              {t.confirmRowBtn}
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3 w-3" />
                              {t.confirmedLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateDose(
                                  dose.id,
                                  { isCrossedOut: !dose.isCrossedOut },
                                  "Toggled Crossed-Out"
                                )
                              }
                              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                dose.isCrossedOut
                                  ? "bg-amber-200 text-amber-950"
                                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                              }`}
                            >
                              {c.crossedOutToggle}
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteDose(dose.id)}
                              className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 hover:bg-red-50 hover:text-red-700"
                              title={c.deleteRowBtn}
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-500">
          Select one of the 5 official booklets (<strong>B1–B5</strong>) above for instant offline
          cropped-row extraction, drag &amp; drop booklet photos / PDF spreads, or add doses manually.
        </div>
      )}

      {/* Live Webcam Booklet Scanner Modal */}
      {cameraOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setCameraOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Camera className="h-4 w-4 text-sky-600" />
                <h3 className="text-sm font-bold text-slate-900">{cam.modalTitle}</h3>
              </div>
              <button
                type="button"
                onClick={() => setCameraOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 p-5">
              <p className="text-xs text-slate-600">{cam.alignHint}</p>

              {cameraError ? (
                <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
                  <p className="font-medium">{cameraError}</p>
                  <button
                    type="button"
                    onClick={() => cameraFallbackRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-700"
                  >
                    <Camera className="h-3.5 w-3.5" />
                    {cam.fallbackBtn}
                  </button>
                </div>
              ) : (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-950">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="h-full w-full object-cover"
                  />
                  {/* Framing guide */}
                  <div className="pointer-events-none absolute inset-4 rounded-xl border-2 border-dashed border-white/60" />
                  {!cameraReady && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 text-xs font-semibold text-white">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Starting camera…
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setCameraFacing((f) => (f === "environment" ? "user" : "environment"))
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {cam.flipBtn}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCameraOpen(false)}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {cam.cancelBtn}
                  </button>
                  {!cameraError && (
                    <button
                      type="button"
                      disabled={!cameraReady}
                      onClick={handleCaptureWebcamFrame}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-sky-700 disabled:opacity-40"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      {cam.captureBtn}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full Spread Lightbox Modal */}
      {zoomSpreadUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          onClick={() => setZoomSpreadUrl(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomSpreadUrl(null)}
              className="absolute top-4 right-4 rounded-full bg-slate-900/80 p-1.5 text-white hover:bg-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={zoomSpreadUrl}
              alt="Vaccination booklet spread full preview"
              className="max-h-[82vh] w-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
}

/**
 * Calibrated CSS viewport crop directly from the high-res booklet spread using rowBox2d [ymin, xmin, ymax, xmax] (0..1000).
 */
function RowCropPreview({
  imageUrl,
  box,
}: {
  imageUrl: string;
  box: [number, number, number, number];
}) {
  const [ymin, xmin, ymax, xmax] = box;
  const bw = Math.max(80, xmax - xmin);
  const bh = Math.max(36, ymax - ymin);
  const bgSizeX = (1000 / bw) * 100;
  const bgSizeY = (1000 / bh) * 100;
  const posX = bw >= 1000 ? 0 : (xmin / (1000 - bw)) * 100;
  const posY = bh >= 1000 ? 0 : (ymin / (1000 - bh)) * 100;

  return (
    <div
      className="h-full w-full"
      style={{
        backgroundImage: `url(${imageUrl})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${bgSizeX}% ${bgSizeY}%`,
        backgroundPosition: `${posX}% ${posY}%`,
      }}
    />
  );
}
