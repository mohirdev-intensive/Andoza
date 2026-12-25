import { z } from "zod";
import { ApiError, handle, parseJson, requireMyOrg } from "@/lib/api";
import { getRepo } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { ContestSettingsInput, contestSettings } from "@/lib/schemas/community";

const CreateContestInput = ContestSettingsInput.extend({ request_id: z.string().uuid() });

export const POST = handle(async (req: Request) => {
  const { profile, org } = await requireMyOrg();
  if (!rateLimit(`profile-contest-create:${profile.id}`, 8, 60_000)) throw new ApiError("limit_reached", "Biroz kuting va qayta urinib ko‘ring.");
  const input = await parseJson(req, CreateContestInput);
  const repo = getRepo();
  let contest = await repo.getOffer(input.request_id);
  if (!contest) {
    try {
      contest = await repo.createOffer({
        ...contestSettings(input),
        id: input.request_id,
        org_id: org.id,
        created_by: profile.id,
        type: "contest",
        status: "draft",
        tags: null,
        tags_uz: null,
        budget_uzs: null,
        location_uz: null,
        banner_path: null,
        published_at: null,
      });
    } catch (error) {
      contest = await repo.getOffer(input.request_id);
      if (!contest) throw error;
    }
  }
  if (contest.org_id !== org.id || contest.type !== "contest") throw new ApiError("not_found", "Tanlov topilmadi.");
  return Response.json({ id: contest.id }, { status: 201 });
});
