import "server-only";
import { setTimeout as wait } from "node:timers/promises";
import { z } from "zod";
import { ApiError } from "@/lib/api-error";
import { AI_TIMEOUT_MS, MODELS } from "./config";

const api = "https://api.replicate.com/v1";
const predictionSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+$/i),
  status: z.enum(["starting", "processing", "succeeded", "failed", "canceled", "aborted"]),
  output: z.string().nullish(),
});

export async function generateImage(prompt: string, images: Buffer[] = []) {
  const token = process.env.REPLICATE_API_TOKEN?.trim();
  if (!token) throw new ApiError("ai_failed", "Tasvir xizmati sozlanmagan (REPLICATE_API_TOKEN yo'q).");
  const signal = AbortSignal.timeout(AI_TIMEOUT_MS);

  async function request(path: string, body?: object) {
    const response = await fetch(`${api}${path}`, {
      method: body ? "POST" : "GET",
      redirect: "error",
      signal,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body ? { "Content-Type": "application/json", Prefer: "wait=10", "Cancel-After": "85s" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (response.status === 402) throw new ApiError("ai_failed", "Replicate balansi yoki billing sozlamasini tekshiring.");
    if (response.status === 429) throw new ApiError("ai_failed", "Tasvir xizmati band. Keyinroq urinib ko'ring.");
    if (!response.ok) {
      console.warn("[replicate] HTTP", response.status);
      throw new ApiError("ai_failed", "Render chiqmadi, qaytadan urinib ko'ring.");
    }
    return predictionSchema.parse(await response.json());
  }

  try {
    let prediction = await request(`/models/${MODELS.image}/predictions`, {
      input: {
        prompt,
        image_input: images.map((png) => `data:image/png;base64,${png.toString("base64")}`),
        aspect_ratio: "1:1",
        resolution: "1K",
        output_format: "png",
      },
    });
    while (prediction.status === "starting" || prediction.status === "processing") {
      await wait(1500, undefined, { signal });
      prediction = await request(`/predictions/${prediction.id}`);
    }
    if (prediction.status !== "succeeded" || !prediction.output) {
      throw new ApiError("ai_failed", "Render chiqmadi, qaytadan urinib ko'ring.");
    }
    const url = new URL(prediction.output);
    if (url.protocol !== "https:" || url.port || url.username || url.password ||
        !(url.hostname === "replicate.delivery" || url.hostname.endsWith(".replicate.delivery"))) {
      throw new ApiError("ai_failed", "Render faylini yuklab bo'lmadi.");
    }
    const image = await fetch(url, { redirect: "error", signal });
    if (!image.ok) throw new ApiError("ai_failed", "Render faylini yuklab bo'lmadi.");
    return { png: Buffer.from(await image.arrayBuffer()), model: MODELS.image };
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (signal.aborted) throw new ApiError("ai_timeout", "AI juda uzoq javob berdi. Qaytadan urinib ko'ring.");
    throw new ApiError("ai_failed", "Render chiqmadi, qaytadan urinib ko'ring.");
  }
}
