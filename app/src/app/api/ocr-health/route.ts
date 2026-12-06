import { NextResponse } from "next/server";
import {
  getAnthropicPass2Candidates,
  getPass1ModelCandidates,
  getPass2GeminiCandidates,
} from "@/lib/ocr/providers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export interface OcrHealthResponse {
  liveVisionAvailable: boolean;
  geminiConfigured: boolean;
  anthropicConfigured: boolean;
  pass1Target: string;
  pass2Target: string;
}

export async function GET() {
  const geminiConfigured = Boolean(process.env.GEMINI_API_KEY?.trim());
  const anthropicConfigured = Boolean(process.env.ANTHROPIC_API_KEY?.trim());
  const pass1Target = getPass1ModelCandidates()[0] ?? "gemini-4-hydrogen";
  const pass2Target = anthropicConfigured
    ? getAnthropicPass2Candidates()[0] ?? "claude-sonnet-5-5"
    : getPass2GeminiCandidates()[0] ?? "gemini-4-neon";

  return NextResponse.json<OcrHealthResponse>(
    {
      liveVisionAvailable: geminiConfigured,
      geminiConfigured,
      anthropicConfigured,
      pass1Target,
      pass2Target,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
