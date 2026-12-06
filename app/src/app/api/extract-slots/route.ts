import { NextResponse } from "next/server";
import { z } from "zod";
import { CantonCodeSchema, LocaleSchema, VaccineIdSchema } from "@/data/schemas";
import { extractSlotsOffline, type SlotExtractionResponse } from "@/lib/ocr/slotFallback";
import {
  generateGeminiJsonWithCascade,
  getSlotExtractorModelCandidates,
} from "@/lib/ocr/providers";
import type { PatientFacts } from "@/engine/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RequestSchema = z.object({
  query: z.string().min(1).max(2000),
  locale: LocaleSchema.optional(),
});

const LlmSlotSchema = z.object({
  age: z.number().int().min(0).max(115).nullable().optional(),
  dobIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  lastDtpaDateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  lastCovidInfectionDateIso: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
  pharmacyCanton: CantonCodeSchema.nullable().optional(),
  exposureCantons: z.array(CantonCodeSchema).optional(),
  policyEffectiveDate: z.enum(["2026-12-05", "2027-01-01"]).nullable().optional(),
  pregnant: z.boolean().nullable().optional(),
  pregnancyWeeks: z.number().min(1).max(44).nullable().optional(),
  eddMonth: z.number().int().min(1).max(12).nullable().optional(),
  priorMaternalRsv: z.boolean().nullable().optional(),
  immunodeficiency: z.boolean().nullable().optional(),
  severeImmunodeficiency: z.boolean().optional(),
  autoimmuneDisease: z.boolean().nullable().optional(),
  chronicRiskFactor: z.boolean().nullable().optional(),
  rsvVeryHighRisk18to64: z.boolean().optional(),
  ckdStage: z.enum(["none", "stage_3", "stage_4_5", "dialysis"]).optional(),
  anticoagulation: z.boolean().optional(),
  acuteFeverOrContraindication: z.boolean().optional(),
  hasVaccinationRecord: z.boolean().nullable().optional(),
  cocooningInfantContact: z.boolean().optional(),
  woundInjury: z.boolean().optional(),
  dirtyWound: z.boolean().optional(),
  wantsPolioCombination: z.boolean().optional(),
  wantsHighDoseFlu: z.boolean().optional(),
  menBSingleCasePep: z.boolean().optional(),
  vaccineFocus: z.array(VaccineIdSchema).optional(),
  detectedLocale: LocaleSchema.optional(),
  extractedLabels: z.array(z.string()).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = RequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const { query } = parsed.data;
    const offline = extractSlotsOffline(query);
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json<SlotExtractionResponse>(offline, {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      });
    }

    try {
      const prompt = [
        "Extract ONLY explicitly stated patient/pharmacy facts from this Swiss pharmacy counter question into JSON.",
        "NEVER guess unmentioned fields (leave null/omitted). NEVER give medical advice or vaccine brand names.",
        "Distinguish pharmacyCanton (where the pharmacy is located) vs exposureCantons (all cantons where patient lives/hikes/travels for FSME).",
        "If fractional gestational weeks are given (e.g. 36+3 SSW), return pregnancyWeeks as decimal 36.43.",
        "Return strict JSON matching keys: age, dobIso (YYYY-MM-DD if DOB stated), lastDtpaDateIso (YYYY-MM-DD if last tetanus/dTpa stated), lastCovidInfectionDateIso (YYYY-MM-DD if stated), pharmacyCanton (2-letter CH code), exposureCantons (array), policyEffectiveDate ('2026-12-05'|'2027-01-01'), pregnant, pregnancyWeeks, eddMonth (1-12), priorMaternalRsv, immunodeficiency, severeImmunodeficiency, autoimmuneDisease, chronicRiskFactor, rsvVeryHighRisk18to64, ckdStage ('none'|'stage_3'|'stage_4_5'|'dialysis'), anticoagulation, acuteFeverOrContraindication, hasVaccinationRecord, cocooningInfantContact, woundInjury, dirtyWound, wantsPolioCombination, wantsHighDoseFlu, menBSingleCasePep, vaccineFocus (array from influenza,covid19,fsme,herpes_zoster,dtpa,pneumococcal,meningococcal,rsv), detectedLocale ('de'|'fr'|'it'|'en'), extractedLabels (short generic summary tags, NEVER include vaccine brand names!).",
        `Question: ${query}`,
      ].join("\n");

      const gen = await generateGeminiJsonWithCascade({
        apiKey,
        candidates: getSlotExtractorModelCandidates(),
        promptText: prompt,
        thinkingLevel: "MINIMAL",
      });

      const jsonObj = JSON.parse(gen.text.replace(/```json|```/g, "").trim() || "{}");
      const llm = LlmSlotSchema.safeParse(jsonObj);

      if (llm.success) {
        const mergedPatch: Partial<PatientFacts> = { ...offline.patch };
        const d = llm.data;
        if (d.dobIso && !mergedPatch.dobIso) {
          mergedPatch.dobIso = d.dobIso;
        }
        if (d.age !== undefined && d.age !== null && !mergedPatch.dobIso) {
          mergedPatch.age = d.age;
          mergedPatch.dobIso = null;
        }
        if (d.lastDtpaDateIso && !mergedPatch.lastDtpaDateIso) {
          mergedPatch.lastDtpaDateIso = d.lastDtpaDateIso;
        }
        if (d.lastCovidInfectionDateIso && !mergedPatch.lastCovidInfectionDateIso) {
          mergedPatch.lastCovidInfectionDateIso = d.lastCovidInfectionDateIso;
        }
        if (d.pharmacyCanton) mergedPatch.pharmacyCanton = d.pharmacyCanton;
        if (d.exposureCantons && d.exposureCantons.length > 0) mergedPatch.exposureCantons = d.exposureCantons;
        if (d.policyEffectiveDate) mergedPatch.policyEffectiveDate = d.policyEffectiveDate;
        if (d.pregnant !== undefined && d.pregnant !== null) mergedPatch.pregnant = d.pregnant;
        // Preserve offline fractional SSW precision if offline parsed a decimal like 36.43
        if (
          d.pregnancyWeeks !== undefined &&
          d.pregnancyWeeks !== null &&
          mergedPatch.pregnancyWeeks === undefined
        ) {
          mergedPatch.pregnancyWeeks = d.pregnancyWeeks;
        }
        if (d.eddMonth !== undefined && d.eddMonth !== null) mergedPatch.eddMonth = d.eddMonth;
        if (d.priorMaternalRsv !== undefined && d.priorMaternalRsv !== null) mergedPatch.priorMaternalRsv = d.priorMaternalRsv;
        if (d.immunodeficiency !== undefined && d.immunodeficiency !== null) mergedPatch.immunodeficiency = d.immunodeficiency;
        if (d.severeImmunodeficiency) mergedPatch.severeImmunodeficiency = true;
        if (d.autoimmuneDisease !== undefined && d.autoimmuneDisease !== null) mergedPatch.autoimmuneDisease = d.autoimmuneDisease;
        if (d.chronicRiskFactor !== undefined && d.chronicRiskFactor !== null) mergedPatch.chronicRiskFactor = d.chronicRiskFactor;
        if (d.rsvVeryHighRisk18to64) mergedPatch.rsvVeryHighRisk18to64 = true;
        if (d.ckdStage && d.ckdStage !== "none") mergedPatch.ckdStage = d.ckdStage;
        if (d.anticoagulation) mergedPatch.anticoagulation = true;
        if (d.acuteFeverOrContraindication) mergedPatch.acuteFeverOrContraindication = true;
        if (d.hasVaccinationRecord !== undefined && d.hasVaccinationRecord !== null) mergedPatch.hasVaccinationRecord = d.hasVaccinationRecord;
        if (d.cocooningInfantContact) mergedPatch.cocooningInfantContact = true;
        if (d.woundInjury) mergedPatch.woundInjury = true;
        if (d.dirtyWound) mergedPatch.dirtyWound = true;
        if (d.wantsPolioCombination) mergedPatch.wantsPolioCombination = true;
        if (d.wantsHighDoseFlu) mergedPatch.wantsHighDoseFlu = true;
        if (d.menBSingleCasePep) mergedPatch.menBSingleCasePep = true;
        if (d.vaccineFocus && d.vaccineFocus.length > 0) mergedPatch.vaccineFocus = d.vaccineFocus;

        const mergedLabels = Array.from(
          new Set([...(d.extractedLabels ?? []), ...offline.extractedLabels])
        );

        return NextResponse.json<SlotExtractionResponse>(
          {
            mode: "live_gemini",
            modelUsed: gen.modelUsed,
            patch: mergedPatch,
            extractedLabels: mergedLabels,
            detectedLocale: d.detectedLocale ?? offline.detectedLocale,
          },
          { status: 200, headers: { "Cache-Control": "no-store" } }
        );
      }
    } catch {
      // Graceful fallback to deterministic offline extraction
    }

    return NextResponse.json<SlotExtractionResponse>(offline, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json({ error: "Slot extraction failed" }, { status: 500 });
  }
}
