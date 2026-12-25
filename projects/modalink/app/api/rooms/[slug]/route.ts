import { ApiError, handle, parseJson, requireProfile } from "@/lib/api";
import { getRepo } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { RoomSettingsInput } from "@/lib/schemas/community";

export const PATCH = handle(async (req: Request, ctx: RouteContext<"/api/rooms/[slug]">) => {
  const profile = await requireProfile();
  if (!rateLimit(`room-settings:${profile.id}`, 20, 60_000)) throw new ApiError("limit_reached", "Biroz kuting va qayta urinib ko‘ring.");
  const { slug } = await ctx.params;
  const repo = getRepo();
  const room = await repo.getConversationBySlug(slug);
  if (!room || room.kind !== "room" || room.created_by !== profile.id) throw new ApiError("not_found", "Xona topilmadi.");
  const input = await parseJson(req, RoomSettingsInput);
  const updated = await repo.updateRoom(room.id, profile.id, { title_uz: input.title_uz, description_uz: input.description_uz || null });
  if (!updated) throw new ApiError("not_found", "Xona topilmadi.");
  return Response.json({ room: { slug, title_uz: updated.title_uz, description_uz: updated.description_uz } });
});
