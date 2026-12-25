import { ApiError, handle, parseJson, requireMyOrg } from "@/lib/api";
import { getRepo } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { ContestSettingsInput, contestSettings } from "@/lib/schemas/community";

type Context = RouteContext<"/api/profile/contests/[id]">;

async function ownedContest(ctx: Context) {
  const { profile, org } = await requireMyOrg();
  if (!rateLimit(`profile-contest-settings:${profile.id}`, 20, 60_000)) throw new ApiError("limit_reached", "Biroz kuting va qayta urinib ko‘ring.");
  const { id } = await ctx.params;
  const repo = getRepo();
  const contest = await repo.getOffer(id);
  if (!contest || contest.org_id !== org.id || contest.type !== "contest") throw new ApiError("not_found", "Tanlov topilmadi.");
  return { repo, contest };
}

export const PATCH = handle(async (req: Request, ctx: Context) => {
  const { repo, contest } = await ownedContest(ctx);
  const input = await parseJson(req, ContestSettingsInput);
  const fields = contestSettings(input);
  const updated = await repo.updateOfferDraft(contest.id, contest.org_id, {
    ...fields,
    brief: { ...contest.brief, title_uz: fields.title_uz, description_uz: fields.brief.description_uz, deliverables_uz: fields.brief.deliverables_uz, deadline: fields.deadline },
  });
  if (!updated) throw new ApiError("closed", "Tanlov e’lon qilingan. Sozlamalar qoralamada tahrirlanadi.");
  return Response.json({ id: updated.id });
});

export const POST = handle(async (_req: Request, ctx: Context) => {
  const { repo, contest } = await ownedContest(ctx);
  if (contest.status === "open") return Response.json({ id: contest.id });
  if (contest.status !== "draft") throw new ApiError("closed", "Bu tanlov yakunlangan.");
  if (!contest.submissions_close_at || Date.parse(contest.submissions_close_at) <= Date.now()) {
    throw new ApiError("validation", "Topshirish uchun kelajakdagi sanani tanlang.");
  }
  const updated = await repo.publishContestDraft(contest.id, contest.org_id, new Date().toISOString());
  if (!updated && (await repo.getOffer(contest.id))?.status !== "open") throw new ApiError("conflict", "Tanlov holati o‘zgardi. Sahifani yangilang.");
  return Response.json({ id: contest.id });
});
