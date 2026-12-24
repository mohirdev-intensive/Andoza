import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { structured, translateToEnglish } from "@/lib/ai/gemini";
import { generateImage } from "@/lib/ai/replicate";

const http = vi.fn<typeof fetch>();
const sketch = Buffer.from("synthetic test image");

beforeEach(() => {
  http.mockReset();
  vi.stubGlobal("fetch", http);
  vi.stubEnv("GEMINI_API_KEY", "test-gemini");
  vi.stubEnv("REPLICATE_API_TOKEN", "test-replicate");
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

function geminiReply(text: string) {
  return Response.json({ candidates: [{ finishReason: "STOP", content: { parts: [{ text }] } }] });
}

describe("Gemini", () => {
  it("sends translation to Gemini and skips blank input", async () => {
    http.mockResolvedValue(geminiReply("Black atlas dress"));
    await expect(translateToEnglish("   ")).resolves.toBe("");
    await expect(translateToEnglish("Qora atlas ko‘ylak")).resolves.toBe("Black atlas dress");
    expect(http).toHaveBeenCalledOnce();
    expect(http.mock.calls[0][0]).toContain("/gemini-3.5-flash-lite:generateContent");
    expect(http.mock.calls[0][1]?.headers).toMatchObject({ "x-goog-api-key": "test-gemini" });
  });

  it("sends inline image data and rejects output that fails the schema", async () => {
    http.mockResolvedValueOnce(geminiReply('{"tags":["atlas"]}')).mockResolvedValueOnce(geminiReply('{"tags":42}'));
    const schema = z.object({ tags: z.array(z.string()) });
    await expect(structured(schema, "Describe clothing", "Read the image", { images: [sketch] })).resolves.toEqual({ tags: ["atlas"] });
    expect(JSON.parse(String(http.mock.calls[0][1]?.body))).toMatchObject({
      contents: [{ parts: [{ text: "Read the image" }, { inlineData: { mimeType: "image/png", data: sketch.toString("base64") } }] }],
      generationConfig: { responseMimeType: "application/json", responseJsonSchema: { type: "object" } },
    });
    await expect(structured(schema, "Describe clothing", "Read the image")).rejects.toMatchObject({ code: "ai_failed" });
  });
});

describe("Replicate", () => {
  it("creates a single prediction with the sketch and downloads the PNG without credentials", async () => {
    const output = "https://replicate.delivery/example/render.png";
    http.mockResolvedValueOnce(Response.json({ id: "example", status: "succeeded", output }))
      .mockResolvedValueOnce(new Response(new Uint8Array(sketch)));
    await expect(generateImage("A tailored coat", [sketch])).resolves.toEqual({ png: sketch, model: "google/nano-banana-2" });
    expect(http.mock.calls[0][0]).toBe("https://api.replicate.com/v1/models/google/nano-banana-2/predictions");
    expect(JSON.parse(String(http.mock.calls[0][1]?.body))).toMatchObject({
      input: { image_input: [`data:image/png;base64,${sketch.toString("base64")}`], output_format: "png" },
    });
    expect(String(http.mock.calls[1][0])).toBe(output);
    expect(http.mock.calls[1][1]?.headers).toBeUndefined();
  });

  it("reports a billing rejection without submitting another prediction", async () => {
    http.mockResolvedValue(Response.json({}, { status: 402 }));
    await expect(generateImage("A tailored coat")).rejects.toMatchObject({ message_uz: expect.stringContaining("billing") });
    expect(http).toHaveBeenCalledOnce();
  });
});
