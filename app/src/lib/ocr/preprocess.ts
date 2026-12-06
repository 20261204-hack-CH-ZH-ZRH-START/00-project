/**
 * Client-side Vaccination Booklet Preprocessor (RAM-only, RGB-preserving, Zero Server Persistence).
 * - Never binarizes (preserves blue doctor ink vs black printed lines vs pastel sticker borders).
 * - Surgical Cover Privacy Mask (ONLY applied on spreadIndex === 0!):
 *   Obscures Name + Vorname and Street on Cover Page 1 while preserving Geburtsdatum (DOB),
 *   PLZ/Ort (Canton inference), and right-hand Allergien / Bemerkungen.
 *   Never touches vaccination dose spreads (spreadIndex >= 1).
 * - Supports direct PDF passthrough (application/pdf) as well as JPG/PNG/WebP images.
 */

export interface PreprocessedSpread {
  dataUrl: string;
  base64: string;
  mimeType: "image/jpeg" | "application/pdf";
  width: number;
  height: number;
  wasSplit: boolean;
  privacyMasked: boolean;
  halves?: { side: "left" | "right"; base64: string; dataUrl: string }[];
}

/**
 * Pixel-calibrated normalized coordinates on 2-page Swiss yellow/white booklet cover spread (p1-2):
 * - Name + Vorname sits at x: 0.19..0.47, y: 0.235..0.326
 * - Geburtsdatum sits at y: 0.365..0.415 (UNMASKED so age calculation works!)
 * - Strasse sits at x: 0.19..0.47, y: 0.432..0.482
 * - PLZ / Ort sits at y: 0.490..0.545 (UNMASKED so canton inference works!)
 * - Right page (x >= 0.50) holds Allergien & Bemerkungen (UNMASKED for safety alerts!)
 */
export const COVER_PII_MASK_RECTS = {
  nameBlock: { xmin: 0.19, ymin: 0.235, xmax: 0.47, ymax: 0.326 },
  streetBlock: { xmin: 0.19, ymin: 0.432, xmax: 0.47, ymax: 0.482 },
} as const;

export function computeCoverMaskBoxes(
  width: number,
  height: number,
  spreadIndex: number,
  applyPrivacyMask: boolean
): { x: number; y: number; w: number; h: number }[] {
  if (!applyPrivacyMask || spreadIndex !== 0 || width <= 0 || height <= 0) {
    return [];
  }
  const isTwoPageLandscape = width / height > 1.15;
  const xScale = isTwoPageLandscape ? 1 : 2;
  return [COVER_PII_MASK_RECTS.nameBlock, COVER_PII_MASK_RECTS.streetBlock].map((r) => {
    const x0 = Math.min(0.95, r.xmin * xScale);
    const x1 = Math.min(0.97, r.xmax * xScale);
    return {
      x: Math.round(width * x0),
      y: Math.round(height * r.ymin),
      w: Math.max(10, Math.round(width * (x1 - x0))),
      h: Math.max(8, Math.round(height * (r.ymax - r.ymin))),
    };
  });
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export async function preprocessBookletImage(
  file: File,
  options: { applyPrivacyMask?: boolean; maxEdgePx?: number; spreadIndex?: number } = {}
): Promise<PreprocessedSpread> {
  const { applyPrivacyMask = false, maxEdgePx = 1920, spreadIndex = 0 } = options;

  if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
    const buf = await file.arrayBuffer();
    const base64 = arrayBufferToBase64(buf);
    return {
      dataUrl: `data:application/pdf;base64,${base64}`,
      base64,
      mimeType: "application/pdf",
      width: 0,
      height: 0,
      wasSplit: false,
      privacyMasked: false,
    };
  }

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxEdgePx / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  ctx.drawImage(bitmap, 0, 0, width, height);

  const maskBoxes = computeCoverMaskBoxes(width, height, spreadIndex, applyPrivacyMask);
  if (maskBoxes.length > 0) {
    for (const mb of maskBoxes) {
      ctx.fillStyle = "#334155";
      ctx.fillRect(mb.x, mb.y, mb.w, mb.h);
      ctx.fillStyle = "#f8fafc";
      ctx.font = `bold ${Math.max(11, Math.round(mb.h * 0.34))}px system-ui, sans-serif`;
      ctx.fillText("PII MASKED (nDSG)", mb.x + 8, mb.y + Math.round(mb.h * 0.62));
    }
  }

  const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
  const base64 = dataUrl.split(",")[1] ?? "";

  const isWideSpread = width / height > 1.25;
  let halves: { side: "left" | "right"; base64: string; dataUrl: string }[] | undefined;

  if (isWideSpread) {
    const overlap = Math.round(width * 0.02);
    const halfW = Math.round(width / 2) + overlap;

    const makeHalf = (sx: number): { base64: string; dataUrl: string } => {
      const c = document.createElement("canvas");
      c.width = halfW;
      c.height = height;
      const cctx = c.getContext("2d")!;
      cctx.drawImage(canvas, sx, 0, halfW, height, 0, 0, halfW, height);
      const url = c.toDataURL("image/jpeg", 0.9);
      return { dataUrl: url, base64: url.split(",")[1] ?? "" };
    };

    halves = [
      { side: "left", ...makeHalf(0) },
      { side: "right", ...makeHalf(width - halfW) },
    ];
  }

  bitmap.close();
  return {
    dataUrl,
    base64,
    mimeType: "image/jpeg",
    width,
    height,
    wasSplit: isWideSpread,
    privacyMasked: maskBoxes.length > 0,
    halves,
  };
}
