import "server-only";

export const isDemoMode = () => process.env.DEMO_MODE === "true";

export const MODELS = {
  gemini: "gemini-3.5-flash-lite",
  image: "google/nano-banana-2",
} as const;

export const AI_TIMEOUT_MS = 90_000;
