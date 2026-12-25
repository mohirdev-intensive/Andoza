import { z } from "zod";
import { ApiError, handle, parseJson, requireProfile } from "@/lib/api";
import { getRepo } from "@/lib/data";
import { rateLimit } from "@/lib/rate-limit";
import { RoomSettingsInput } from "@/lib/schemas/community";

const CreateRoomInput = RoomSettingsInput.extend({ request_id: z.string().uuid() });

export const POST = handle(async (req: Request) => {
  const profile = await requireProfile();
  if (!rateLimit(`room-create:${profile.id}`, 8, 60_000)) throw new ApiError("limit_reached", "Biroz kuting va qayta urinib ko‘ring.");
  const input = await parseJson(req, CreateRoomInput);
  const repo = getRepo();
  const slug = `xona-${input.request_id}`;
  let room = await repo.getConversationBySlug(slug);
  if (!room) {
    // Stable slug lets the same submission recover if membership or the response fails.
    const fields = {
      kind: "room" as const,
      slug,
      title_uz: input.title_uz,
      description_uz: input.description_uz || null,
      offer_id: null,
      pinned: null,
      created_by: profile.id,
    };
    try {
      room = await repo.createConversation(fields, []);
    } catch (error) {
      room = await repo.getConversationBySlug(slug);
      if (!room) throw error;
    }
  }
  if (room.kind !== "room" || room.created_by !== profile.id) throw new ApiError("not_found", "Xona topilmadi.");
  await repo.addConversationMember(room.id, profile.id);
  return Response.json({ room: { slug, title_uz: room.title_uz, description_uz: room.description_uz } }, { status: 201 });
});
