import { NextResponse } from "next/server";
import { z } from "zod";
import { LocaleSchema, type BookletRowFixture, type CantonCode, type Locale } from "@/data/schemas";
import { normalizeBookletRow } from "@/engine/neutrality";
import type { NormalizedDose } from "@/engine/types";
import {
  generateAnthropicPass2WithCascade,
  generateGeminiJsonWithCascade,
  getAnthropicPass2Candidates,
  getPass1ModelCandidates,
  getPass2GeminiCandidates,
} from "@/lib/ocr/providers";
import { inferCantonFromPostalCity } from "@/lib/ocr/slotFallback";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RequestSchema = z.object({
  imageBase64: z.string().min(100).max(16_000_000),
  mimeType: z
    .enum(["image/jpeg", "image/png", "image/webp", "application/pdf"])
    .default("image/jpeg"),
  languageHint: LocaleSchema.default("de"),
  dobIso: z.string().nullable().optional(),
  spreadIndex: z.number().int().min(0).default(0),
});

const RawRowSchema = z.object({
  sectionHeaderRaw: z.string().default("Andere Impfungen"),
  administrationDateRaw: z.string().nullable().default(null),
  vaccineTextRaw: z.string().default(""),
  expiryDateRaw: z.string().nullable().default(null),
  lotNumberRaw: z.string().nullable().default(null),
  dateColumnNote: z.string().nullable().default(null),
  isSticker: z.boolean().default(false),
  isCrossedOut: z.boolean().default(false),
  entryProvenance: z
    .enum([
      "verified_stamped",
      "signed_no_stamp",
      "unsigned_unstamped",
      "transcribed_recopie",
      "patient_reported_lt_pat",
    ])
    .default("verified_stamped"),
  legibility: z.enum(["clear", "partial", "illegible"]).default("clear"),
  uncertaintyReason: z.string().nullable().default(null),
  rowBox2d: z
    .tuple([z.number(), z.number(), z.number(), z.number()])
    .default([100, 50, 200, 950]),
});

const Pass1ResponseSchema = z.object({
  patientDobIso: z.string().nullable().optional(),
  patientPostalCity: z.string().nullable().optional(),
  detectedLanguage: LocaleSchema.nullable().optional(),
  allergiesText: z.string().nullable().optional(),
  remarksText: z.string().nullable().optional(),
  rows: z.array(RawRowSchema).default([]),
});

export interface ParseBookletApiResponse {
  status: "ok" | "api_key_missing" | "error";
  mode?: "gemini_only" | "gemini_plus_claude_pass2" | "gemini_plus_neon_pass2";
  pass1Model?: string;
  pass2Model?: string | null;
  pass2ReverifiedCount?: number;
  patientDobIso?: string | null;
  patientPostalCity?: string | null;
  inferredCanton?: CantonCode | null;
  detectedLanguage?: Locale | null;
  allergiesText?: string | null;
  remarksText?: string | null;
  doses?: NormalizedDose[];
  message?: string;
}

const PASS1_SYSTEM_PROMPT = `You are a Swiss vaccination booklet OCR transcriber. Transcribe ONLY what is literally printed, stamped, stuck, or handwritten on the page.
CRITICAL SAFETY RULES:
1. NEVER confuse a sticker's expiry date (EXP / Verfall / Utilisable jusqu'à / Scad.) with the administration date! Put EXP strictly in expiryDateRaw and administration date in administrationDateRaw.
2. NEVER guess blurred, smudged, or truncated handwriting! If a digit or letters are unclear, transcribe '?' or '..' (e.g. '?.06.2013', 'Dukor.. 2x'), set legibility='partial' or 'illegible', and explain why in uncertaintyReason.
3. Keep Roman numeral months verbatim (e.g. '19.II.16') and set legibility='partial' if ambiguous with digits.
4. Transcribe cross-section entries literally (e.g., if a COVID vaccine sticker appears inside the Grippe table, keep sectionHeaderRaw='Grippe' and vaccineTextRaw literally as printed).
5. Preserve provenance cues: 'lt. Pat.' / 'rif. paz.' -> patient_reported_lt_pat, 'recopié' / 'copiato' -> transcribed_recopie, crossed-out lines -> isCrossedOut=true.
6. If Cover Page 1 is visible, extract patientDobIso (YYYY-MM-DD), patientPostalCity (ONLY PLZ + city, NEVER name or street!), allergiesText, remarksText, and detectedLanguage ('de'|'fr'|'it'|'en').
7. Return rowBox2d as [ymin, xmin, ymax, xmax] normalized 0..1000 for each row.
8. Output strict JSON: { patientDobIso, patientPostalCity, detectedLanguage, allergiesText, remarksText, rows: [...] }. Never give clinical recommendations.`;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = RequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json<ParseBookletApiResponse>(
        { status: "error", message: "Invalid image/PDF payload or parameters." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY?.trim();
    if (!geminiKey) {
      return NextResponse.json<ParseBookletApiResponse>(
        {
          status: "api_key_missing",
          message:
            "Live Vision OCR activates automatically once GEMINI_API_KEY is set in app/.env.local. Until then, use any of the 5 official test booklets (B1–B5) above or add doses manually — everything runs 100% locally with real booklet crops and the deterministic engine.",
        },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    const { imageBase64, mimeType, languageHint, dobIso, spreadIndex } = parsed.data;

    const pass1Out = await generateGeminiJsonWithCascade({
      apiKey: geminiKey,
      candidates: getPass1ModelCandidates(),
      promptText: `${PASS1_SYSTEM_PROMPT}\nLanguage hint: ${languageHint}`,
      inlineMedia: { mimeType, data: imageBase64 },
      thinkingLevel: "LOW",
    });

    const pass1Json = JSON.parse(pass1Out.text.replace(/```json|```/g, "").trim() || "{}");
    const validated = Pass1ResponseSchema.safeParse(pass1Json);
    if (!validated.success) {
      return NextResponse.json<ParseBookletApiResponse>(
        { status: "error", message: "Vision Pass-1 returned unexpected schema." },
        { status: 502 }
      );
    }

    const rawRows = validated.data.rows;
    const effectiveDob = validated.data.patientDobIso ?? dobIso ?? null;
    const effectiveLang: Locale = validated.data.detectedLanguage ?? languageHint;
    const inferredCanton = inferCantonFromPostalCity(validated.data.patientPostalCity);

    const flaggedIndices = rawRows
      .map((r, i) => ({ r, i }))
      .filter(
        ({ r }) =>
          r.legibility !== "clear" ||
          Boolean(r.uncertaintyReason) ||
          (r.administrationDateRaw ?? "").includes("?") ||
          r.vaccineTextRaw.includes("..")
      )
      .map(({ i }) => i);

    const pass2Alternatives = new Map<number, string>();
    let mode: ParseBookletApiResponse["mode"] = "gemini_only";
    let pass2Model: string | null = null;

    if (flaggedIndices.length > 0) {
      const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();
      const targetCoords = flaggedIndices
        .map((idx) => `Row #${idx}: box_2d=${JSON.stringify(rawRows[idx].rowBox2d)}`)
        .join("\n");
      const blindPrompt = `Blind second-reader check (do NOT invent missing characters). For ONLY these row coordinates, transcribe literal date + vaccine text as JSON object { "<rowIndex>": "<date | vaccine text>" }:\n${targetCoords}`;

      if (anthropicKey) {
        try {
          const p2Anthropic = await generateAnthropicPass2WithCascade({
            apiKey: anthropicKey,
            candidates: getAnthropicPass2Candidates(),
            promptText: blindPrompt,
            mimeType,
            base64Data: imageBase64,
          });
          const cleaned = p2Anthropic.text.replace(/```json|```/g, "").trim();
          const mapObj = JSON.parse(cleaned) as Record<string, string>;
          for (const idx of flaggedIndices) {
            if (mapObj[String(idx)]) pass2Alternatives.set(idx, mapObj[String(idx)]);
          }
          pass2Model = p2Anthropic.modelUsed;
          mode = "gemini_plus_claude_pass2";
        } catch {
          // Fall back to Gemini Pass-2 cascade
        }
      }

      if (mode === "gemini_only") {
        try {
          const p2Gemini = await generateGeminiJsonWithCascade({
            apiKey: geminiKey,
            candidates: getPass2GeminiCandidates(),
            promptText: blindPrompt,
            inlineMedia: { mimeType, data: imageBase64, ultraHighRes: true },
            thinkingLevel: "LOW",
          });
          const mapObj = JSON.parse(
            p2Gemini.text.replace(/```json|```/g, "").trim() || "{}"
          ) as Record<string, string>;
          for (const idx of flaggedIndices) {
            if (mapObj[String(idx)]) pass2Alternatives.set(idx, mapObj[String(idx)]);
          }
          pass2Model = p2Gemini.modelUsed;
          mode = "gemini_plus_neon_pass2";
        } catch {
          // Keep Pass-1 results with abstention lock intact
        }
      }
    }

    const doses: NormalizedDose[] = rawRows.map((r, idx) => {
      const fixtureShape: BookletRowFixture = {
        id: `live-s${spreadIndex}-r${idx}`,
        spreadIndex,
        side: r.rowBox2d[1] >= 500 ? "right" : "left",
        rowIndex: idx,
        sectionHeaderRaw: r.sectionHeaderRaw,
        administrationDateRaw: r.administrationDateRaw,
        dateIso: null,
        datePrecision: "day",
        vaccineTextRaw: r.vaccineTextRaw,
        expiryDateRaw: r.expiryDateRaw,
        lotNumberRaw: r.lotNumberRaw,
        dateColumnNote: r.dateColumnNote,
        isSticker: r.isSticker,
        isCrossedOut: r.isCrossedOut,
        entryProvenance: r.entryProvenance,
        legibility: r.legibility,
        uncertaintyReason: r.uncertaintyReason,
        pass2Alternative: pass2Alternatives.get(idx),
        rowBox2d: r.rowBox2d,
      };
      return normalizeBookletRow(fixtureShape, effectiveLang, effectiveDob, "2026-12-05");
    });

    return NextResponse.json<ParseBookletApiResponse>(
      {
        status: "ok",
        mode,
        pass1Model: pass1Out.modelUsed,
        pass2Model,
        pass2ReverifiedCount: pass2Alternatives.size,
        patientDobIso: effectiveDob,
        patientPostalCity: validated.data.patientPostalCity ?? null,
        inferredCanton,
        detectedLanguage: validated.data.detectedLanguage ?? null,
        allergiesText: validated.data.allergiesText ?? null,
        remarksText: validated.data.remarksText ?? null,
        doses,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Vision extraction failed";
    return NextResponse.json<ParseBookletApiResponse>(
      { status: "error", message: msg },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
