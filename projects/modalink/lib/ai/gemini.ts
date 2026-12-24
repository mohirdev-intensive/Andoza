import "server-only";
import { z } from "zod";
import { ApiError } from "@/lib/api-error";
import { AnalyzeResult, SearchParse } from "@/lib/schemas/analyze";
import { BestWorks, BriefResult, CollaboratorSuggestions, type ExplainCandidate, MatchExplanations, OrgAutofill, PriceAdvice, RefineResult, ResponsesSummary } from "@/lib/schemas/platform";
import { AI_TIMEOUT_MS, MODELS } from "./config";
import { ANALYZE_SYSTEM, BRIEF_SYSTEM, briefUser, COLLAB_SYSTEM, EXPLAIN_FOR_DESIGNER_SYSTEM, EXPLAIN_SYSTEM, explainUser, ORG_AUTOFILL_SYSTEM, PICK_WORKS_SYSTEM, PRICE_SYSTEM, REFINE_SYSTEM, refineUser, searchPrompt, SUMMARIZE_SYSTEM, TRANSLATE_SYSTEM } from "./prompts";

const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${MODELS.gemini}:generateContent`;
const unavailable = "AI tahlili chiqmadi, qaytadan urinib ko'ring.";
const responseSchema = z.object({
  candidates: z.array(z.object({
    finishReason: z.string(),
    content: z.object({
      parts: z.array(z.object({ text: z.string().optional(), thought: z.boolean().optional() })),
    }).optional(),
  })).optional(),
});

async function generate(system: string, user: string, options: {
  maxTokens: number;
  images?: Buffer[];
  schema?: z.ZodType;
}) {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new ApiError("ai_failed", "AI xizmati sozlanmagan (GEMINI_API_KEY yo'q).");

  const parts = [
    { text: user },
    ...(options.images ?? []).map((png) => ({
      inlineData: { mimeType: "image/png", data: png.toString("base64") },
    })),
  ];
  const jsonSchema = options.schema ? z.toJSONSchema(options.schema, { target: "draft-7", io: "input" }) : undefined;
  if (jsonSchema) delete jsonSchema.$schema;
  const signal = AbortSignal.timeout(AI_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      redirect: "error",
      signal,
      body: JSON.stringify({
        systemInstruction: system ? { parts: [{ text: system }] } : undefined,
        contents: [{ role: "user", parts }],
        generationConfig: {
          maxOutputTokens: options.maxTokens,
          ...(jsonSchema ? { responseMimeType: "application/json", responseJsonSchema: jsonSchema } : {}),
        },
      }),
    });
    if (response.status === 429) throw new ApiError("ai_failed", "AI limiti vaqtincha tugadi. Keyinroq urinib ko'ring.");
    if (!response.ok) {
      console.warn("[gemini] HTTP", response.status);
      throw new ApiError("ai_failed", unavailable);
    }
    const candidate = responseSchema.parse(await response.json()).candidates?.[0];
    if (candidate?.finishReason !== "STOP") throw new ApiError("ai_failed", unavailable);
    const text = candidate.content?.parts.filter((part) => !part.thought).map((part) => part.text ?? "").join("").trim();
    if (!text) throw new ApiError("ai_failed", unavailable);
    return text;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (signal.aborted) throw new ApiError("ai_timeout", "AI juda uzoq javob berdi. Qaytadan urinib ko'ring.");
    throw new ApiError("ai_failed", unavailable);
  }
}

export async function translateToEnglish(textUz: string): Promise<string> {
  if (!textUz.trim()) return "";
  return generate(TRANSLATE_SYSTEM, textUz, { maxTokens: 400 });
}

export async function structured<T extends z.ZodType>(
  schema: T, system: string, user: string, options: { maxTokens?: number; images?: Buffer[] } = {},
): Promise<z.infer<T>> {
  const text = await generate(system, user, {
    schema, maxTokens: options.maxTokens ?? 3000, images: options.images,
  });
  try {
    return schema.parse(JSON.parse(text));
  } catch {
    throw new ApiError("ai_failed", unavailable);
  }
}

export function analyzeGarment(renderPng: Buffer, sketchPng?: Buffer | null): Promise<AnalyzeResult> {
  const images = sketchPng ? [renderPng, sketchPng] : [renderPng];
  const prompt = sketchPng
    ? "Analyze the garment in the first image. The second image is the designer's original sketch."
    : "Analyze the garment in the image.";
  return structured(AnalyzeResult, ANALYZE_SYSTEM, prompt, { images, maxTokens: 4000 });
}

export function parseSearchQuery(query: string): Promise<SearchParse> {
  return structured(SearchParse, "", searchPrompt(query), { maxTokens: 800 });
}

export const orgAutofill = (input: { siteText?: string; text?: string }) =>
  structured(
    OrgAutofill,
    ORG_AUTOFILL_SYSTEM,
    `${input.text ? `<request>${input.text}</request>\n` : ""}${input.siteText ? `<site>${input.siteText}</site>` : ""}`,
  );

export function structureBrief(input: { text: string; type: string; image?: Buffer | null }): Promise<BriefResult> {
  const today = new Date().toISOString().slice(0, 10);
  return structured(BriefResult, BRIEF_SYSTEM, briefUser({ ...input, today }), {
    maxTokens: 4000,
    images: input.image ? [input.image] : undefined,
  });
}

export const refineBrief = (p: { brief: unknown; question: string; answer: string }) => structured(RefineResult, REFINE_SYSTEM, refineUser(p));

export async function explainMatches(query: string, candidates: ExplainCandidate[], audience: "business" | "designer" = "business") {
  const slim = candidates.map((c) => ({
    id: c.id, city: c.city, open_to: c.open_to, style_summary: c.style_summary,
    works: c.works.map((w) => ({ title: w.title, style: w.tags?.style, garment: w.tags?.garment_type, fabric: w.tags?.fabric, colors: w.tags?.colors.map((x) => x.name_en), season: w.tags?.season })),
  }));
  return (await structured(MatchExplanations, audience === "designer" ? EXPLAIN_FOR_DESIGNER_SYSTEM : EXPLAIN_SYSTEM, explainUser({ query, candidates: slim }))).items;
}

export const summarizeResponses = (brief: unknown, responses: unknown) =>
  structured(ResponsesSummary, SUMMARIZE_SYSTEM, `Brief: ${JSON.stringify(brief)}\n<request>${JSON.stringify(responses)}</request>`);

export const pickBestWorks = (brief: unknown, works: unknown) =>
  structured(BestWorks, PICK_WORKS_SYSTEM, `Brief: ${JSON.stringify(brief)}\n<candidates>${JSON.stringify(works)}</candidates>`);

export const suggestCollaborators = async (me: unknown, candidates: unknown) =>
  (await structured(CollaboratorSuggestions, COLLAB_SYSTEM, `User: ${JSON.stringify(me)}\n<candidates>${JSON.stringify(candidates)}</candidates>`)).items;

export const suggestPrice = (input: { service: string; baseline: unknown; refs: unknown; designer: unknown }) =>
  structured(
    PriceAdvice,
    PRICE_SYSTEM,
    `Baseline: ${JSON.stringify(input.baseline)}\nDesigner: ${JSON.stringify(input.designer)}\n<request>${input.service}</request>\n<references>${JSON.stringify(input.refs)}</references>`,
  );
