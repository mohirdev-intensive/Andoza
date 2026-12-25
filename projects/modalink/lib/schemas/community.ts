import { z } from "zod";

export const RoomSettingsInput = z.object({
  title_uz: z.string().trim().min(3).max(100),
  description_uz: z.string().trim().max(800),
});

export const ContestSettingsInput = z.object({
  title_uz: z.string().trim().min(3).max(140),
  description_uz: z.string().trim().min(3).max(2000),
  deliverables_uz: z.string().trim().min(3).max(400),
  prize_uz: z.string().trim().max(200),
  close_date: z.iso.date(),
  judge_percent: z.number().int().min(0).max(100),
});

export function contestSettings(input: z.infer<typeof ContestSettingsInput>) {
  return {
    title_uz: input.title_uz,
    raw_request: input.description_uz,
    brief: {
      type: "contest" as const,
      title_uz: input.title_uz,
      description_uz: input.description_uz,
      deliverables_uz: input.deliverables_uz,
      garment_type: "",
      fabric: [],
      budget_uzs: null,
      deadline: input.close_date,
      location_uz: "",
    },
    deadline: input.close_date,
    prize_uz: input.prize_uz || null,
    submissions_close_at: new Date(`${input.close_date}T23:59:59+05:00`).toISOString(),
    judge_weight: input.judge_percent / 100,
  };
}
