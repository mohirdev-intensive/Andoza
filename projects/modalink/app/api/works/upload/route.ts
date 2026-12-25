import { createHash } from "node:crypto";
import { ApiError, handle, parseJson, requireOwnedWork, requireRole } from "@/lib/api";
import { getRepo } from "@/lib/data";
import { MAX_UPLOAD, normaliseUpload } from "@/lib/images";
import { rateLimit } from "@/lib/rate-limit";
import { PortfolioUploadDetails } from "@/lib/schemas/api";
import { isPortfolioUpload, makeSlug } from "@/lib/slug";

/** Keep the work private until storage and its cover version have both been written. */
export const POST = handle(async (request: Request) => {
  const profile = await requireRole("designer");
  if (!rateLimit(`portfolio-upload:${profile.id}`, 10, 60_000)) {
    throw new ApiError("limit_reached", "Juda ko'p yuklash so'rovi. Bir daqiqadan keyin urinib ko'ring.");
  }
  if (Number(request.headers.get("content-length")) > MAX_UPLOAD + 64 * 1024) {
    throw new ApiError("validation", "Rasm 10 MB dan oshmasligi kerak.");
  }
  const form = await request.formData().catch(() => {
    throw new ApiError("validation", "Rasm fayli topilmadi.");
  });
  const { id, title, description } = PortfolioUploadDetails.parse({
    id: form.get("id"), title: form.get("title"), description: form.get("description") ?? undefined,
  });
  const file = form.get("file");
  if (!(file instanceof File) || !file.size || file.size > MAX_UPLOAD) {
    throw new ApiError("validation", "10 MB gacha bo'lgan bitta PNG yoki JPG rasm yuklang.");
  }

  const repo = getRepo();
  const checkWork = (work: NonNullable<Awaited<ReturnType<typeof repo.getWork>>>) => {
    if (work.owner_id !== profile.id || !isPortfolioUpload(work)) throw new ApiError("conflict", "Bu yuklashni qayta ishlatib bo'lmaydi.");
    return work;
  };
  const existing = await repo.getWork(id);
  if (existing && checkWork(existing).status === "published") return Response.json({ url: `/w/${existing.slug}` });

  const png = await normaliseUpload(Buffer.from(await file.arrayBuffer()));
  const work = existing ?? await repo.createWork(profile.id, title, { id, slug: makeSlug(title, `upload-${id}`) }).catch(async (error) => {
    const concurrent = await repo.getWork(id);
    if (!concurrent) throw error;
    return checkWork(concurrent);
  });
  if (work.status === "published") return Response.json({ url: `/w/${work.slug}` });

  // A retry with the same request ID resumes the draft. Distinct images never overwrite each other.
  const hash = createHash("sha256").update(png).digest("hex");
  const imagePath = `${profile.id}/${id}/${hash}.png`;
  let version = await repo.getVersion(id);
  if (!version) {
    await repo.putFile(imagePath, png, "image/png");
    version = await repo.createVersion({
      id, work_id: id, image_path: imagePath, kind: "render", parent_id: null,
      prompt_uz: null, prompt_en: null, params: null, model: "upload",
    }).catch(async (error) => {
      const concurrent = await repo.getVersion(id);
      if (!concurrent) throw error;
      return concurrent;
    });
  }
  if (version.work_id !== id || version.image_path !== imagePath) {
    throw new ApiError("conflict", "Bu yuklashga boshqa rasm bog'langan. Rasmni qayta tanlang.");
  }
  const published = await repo.getWork(id);
  if (published?.status === "published") return Response.json({ url: `/w/${published.slug}` });
  await repo.updateWork(id, {
    title, description: description || null, visibility: "public", status: "published",
    cover_version_id: version.id, current_version_id: version.id, story_version_ids: [version.id],
    published_at: new Date().toISOString(),
  });
  return Response.json({ url: `/w/${work.slug}` }, { status: 201 });
});

export const PATCH = handle(async (request: Request) => {
  const input = await parseJson(request, PortfolioUploadDetails);
  const { work } = await requireOwnedWork(input.id, { ownerOnly: true });
  if (!isPortfolioUpload(work) || work.status !== "published") throw new ApiError("not_found", "Portfolio ishi topilmadi.");
  if (!rateLimit(`portfolio-edit:${work.owner_id}`, 20, 60_000)) {
    throw new ApiError("limit_reached", "Juda ko'p tahrirlash so'rovi. Keyinroq urinib ko'ring.");
  }
  await getRepo().updateWork(work.id, { title: input.title, description: input.description || null });
  return Response.json({ url: `/w/${work.slug}` });
});
