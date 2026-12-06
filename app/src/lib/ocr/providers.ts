/**
 * Stateless Multi-Model Vision & Slot Provider Cascade (Zero Storage, 5-min RAM Model Cache).
 * Seamlessly resolves whichever Gemini / Anthropic model tier is available on the user's API key
 * once app/.env.local is populated, and retries cleanly without preview thinking/media flags on HTTP 400.
 */

const MODEL_CACHE_TTL_MS = 5 * 60 * 1000;
let cachedGeminiModels: { fetchedAt: number; names: Set<string> } | null = null;

async function getAvailableGeminiModelNames(apiKey: string): Promise<Set<string> | null> {
  const now = Date.now();
  if (cachedGeminiModels && now - cachedGeminiModels.fetchedAt < MODEL_CACHE_TTL_MS) {
    return cachedGeminiModels.names;
  }
  try {
    const { GoogleGenAI } = await import("@google/genai");
    const ai = new GoogleGenAI({ apiKey });
    const pager = await ai.models.list();
    const names = new Set<string>();
    for await (const m of pager) {
      if (m.name) {
        names.add(m.name.replace(/^models\//, ""));
      }
    }
    if (names.size > 0) {
      cachedGeminiModels = { fetchedAt: now, names };
      return names;
    }
  } catch {
    // If models.list is restricted on a scoped key, fall through to direct cascade
  }
  return null;
}

export function getPass1ModelCandidates(): string[] {
  const env = process.env.GEMINI_MODEL_PASS1?.trim();
  return Array.from(
    new Set(
      [
        env,
        "gemini-4-hydrogen",
        "gemini-3.8-flash",
        "gemini-3-flash-preview",
        "gemini-2.5-flash",
      ].filter((x): x is string => Boolean(x))
    )
  );
}

export function getPass2GeminiCandidates(): string[] {
  const envPrimary = process.env.GEMINI_MODEL_PASS2?.trim();
  const envFallback = process.env.GEMINI_MODEL_PASS2_FALLBACK?.trim();
  return Array.from(
    new Set(
      [
        envPrimary,
        envFallback,
        "gemini-4-neon",
        "gemini-3.1-pro-preview",
        "gemini-2.5-pro",
        "gemini-2.5-flash",
      ].filter((x): x is string => Boolean(x))
    )
  );
}

export function getSlotExtractorModelCandidates(): string[] {
  const env = process.env.SLOT_EXTRACTOR_MODEL?.trim();
  return Array.from(
    new Set(
      [
        env,
        "gemini-3.5-flash-lite",
        "gemini-3.1-flash-lite-preview",
        "gemini-2.5-flash-lite",
        "gemini-2.5-flash",
      ].filter((x): x is string => Boolean(x))
    )
  );
}

export function getAnthropicPass2Candidates(): string[] {
  const env = process.env.ANTHROPIC_MODEL_PASS2?.trim();
  return Array.from(
    new Set(
      [
        env,
        "claude-sonnet-5-5",
        "claude-sonnet-4-6",
        "claude-3-7-sonnet-latest",
      ].filter((x): x is string => Boolean(x))
    )
  );
}

export async function generateGeminiJsonWithCascade(params: {
  apiKey: string;
  candidates: string[];
  promptText: string;
  inlineMedia?: { mimeType: string; data: string; ultraHighRes?: boolean };
  thinkingLevel?: "MINIMAL" | "LOW";
}): Promise<{ text: string; modelUsed: string }> {
  const { GoogleGenAI } = await import("@google/genai");
  const ai = new GoogleGenAI({ apiKey: params.apiKey });
  const available = await getAvailableGeminiModelNames(params.apiKey);

  const ordered = available
    ? [
        ...params.candidates.filter((c) => available.has(c)),
        ...params.candidates.filter((c) => !available.has(c)),
      ]
    : params.candidates;

  let lastErr: unknown = null;

  for (const model of ordered) {
    // Attempt 1: with thinkingLevel + optional ULTRA_HIGH mediaResolution
    try {
      const parts: Record<string, unknown>[] = [{ text: params.promptText }];
      if (params.inlineMedia) {
        const mediaPart: Record<string, unknown> = {
          inlineData: { mimeType: params.inlineMedia.mimeType, data: params.inlineMedia.data },
        };
        if (params.inlineMedia.ultraHighRes) {
          mediaPart.mediaResolution = { level: "MEDIA_RESOLUTION_ULTRA_HIGH" };
        }
        parts.push(mediaPart);
      }

      const config: Record<string, unknown> = {
        temperature: 0,
        responseMimeType: "application/json",
      };
      if (params.thinkingLevel) {
        config.thinkingConfig = { thinkingLevel: params.thinkingLevel };
      }

      const res = await ai.models.generateContent({
        model,
        contents: [{ role: "user", parts: parts as never }],
        config: config as never,
      });
      return { text: res.text ?? "{}", modelUsed: model };
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isParamRejection =
        /400|INVALID_ARGUMENT|thinking|mediaResolution|not supported/i.test(msg);
      if (isParamRejection) {
        // Attempt 2 on same model: plain JSON generation without preview config flags
        try {
          const fallbackParts: Record<string, unknown>[] = [{ text: params.promptText }];
          if (params.inlineMedia) {
            fallbackParts.push({
              inlineData: { mimeType: params.inlineMedia.mimeType, data: params.inlineMedia.data },
            });
          }
          const res2 = await ai.models.generateContent({
            model,
            contents: [{ role: "user", parts: fallbackParts as never }],
            config: { temperature: 0, responseMimeType: "application/json" },
          });
          return { text: res2.text ?? "{}", modelUsed: model };
        } catch (err2) {
          lastErr = err2;
        }
      }
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error("All Gemini model candidates failed.");
}

export async function generateAnthropicPass2WithCascade(params: {
  apiKey: string;
  candidates: string[];
  promptText: string;
  mimeType: "image/jpeg" | "image/png" | "image/webp" | "application/pdf";
  base64Data: string;
}): Promise<{ text: string; modelUsed: string }> {
  const Anthropic = (await import("@anthropic-ai/sdk")).default;
  const client = new Anthropic({ apiKey: params.apiKey });

  const mediaBlock =
    params.mimeType === "application/pdf"
      ? {
          type: "document",
          source: { type: "base64", media_type: "application/pdf", data: params.base64Data },
        }
      : {
          type: "image",
          source: { type: "base64", media_type: params.mimeType, data: params.base64Data },
        };

  let lastErr: unknown = null;
  for (const model of params.candidates) {
    try {
      const msg = await client.messages.create({
        model,
        max_tokens: 1024,
        output_config: { effort: "low" } as never,
        messages: [
          {
            role: "user",
            content: [mediaBlock as never, { type: "text", text: params.promptText }],
          },
        ],
      } as never);
      const textBlock = msg.content.find((b) => b.type === "text");
      if (textBlock && "text" in textBlock) {
        return { text: textBlock.text, modelUsed: model };
      }
    } catch (err) {
      lastErr = err;
      try {
        const msg2 = await client.messages.create({
          model,
          max_tokens: 1024,
          messages: [
            {
              role: "user",
              content: [mediaBlock as never, { type: "text", text: params.promptText }],
            },
          ],
        });
        const textBlock = msg2.content.find((b) => b.type === "text");
        if (textBlock && "text" in textBlock) {
          return { text: textBlock.text, modelUsed: model };
        }
      } catch (err2) {
        lastErr = err2;
      }
    }
  }

  throw lastErr instanceof Error ? lastErr : new Error("Anthropic Pass-2 candidates failed.");
}
