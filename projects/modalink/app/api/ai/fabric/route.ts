import { ApiError, handle, parseJson, requireOwnedWork } from "@/lib/api";
import { lookOf } from "@/lib/ai/base-look";
import { demoFabric } from "@/lib/ai/demo";
import { generateImage } from "@/lib/ai/replicate";
import { fabricNamedPrompt, fabricPrompt } from "@/lib/ai/prompts";
import { loadOwnVersion, runAiJob, saveGeneratedVersion } from "@/lib/ai/run";
import { getRepo } from "@/lib/data";
import { toVersionDTOs } from "@/lib/data/dto";
import { dataUrlToBuffer, normaliseUpload } from "@/lib/images";
import { FabricInput } from "@/lib/schemas/api";
import { FABRICS } from "@/lib/tags-dict";

export const maxDuration = 300;

/** POST /api/ai/fabric — F4: fabric chip or uploaded print applied to the current render. */
export const POST = handle(async (req: Request) => {
  const input = await parseJson(req, FabricInput);
  const { profile, work } = await requireOwnedWork(input.work_id);
  const { version: base, png: basePng } = await loadOwnVersion(work, input.base_version_id);
  if (base.kind === "sketch") throw new ApiError("validation", "Avval render qiling.");
  const fabric = input.fabric ? FABRICS.find((f) => f.uz === input.fabric || f.en === input.fabric) : undefined;
  const print = input.print_image ? await normaliseUpload(dataUrlToBuffer(input.print_image), { max: 1024 }) : null;
  const label = print ? "print" : fabric?.uz ?? input.fabric ?? "";

  const { value: version, warning_uz } = await runAiJob({ profile, work, task: "fabric", cost: 1 }, async (demo) => {
    if (demo) {
      const { png, look } = await demoFabric(lookOf(base), fabric?.uz, !!print);
      const v = await saveGeneratedVersion({ profile, work, png, kind: "fabric", parentId: base.id, promptUz: label, promptEn: null, params: { look, fabric: label }, model: "demo" });
      return { value: v, model: "demo" };
    }
    const res = print
      ? await generateImage(fabricPrompt(), [basePng, print])
      : await generateImage(fabricNamedPrompt(fabric?.en ?? input.fabric ?? "linen"), [basePng]);
    const v = await saveGeneratedVersion({
      profile, work, png: res.png, kind: "fabric", parentId: base.id, promptUz: label, promptEn: print ? fabricPrompt() : fabricNamedPrompt(fabric?.en ?? ""),
      params: { fabric: label }, model: res.model,
    });
    return { value: v, model: res.model };
  });

  await getRepo().updateWork(work.id, { current_version_id: version.id });
  const [dto] = await toVersionDTOs([version]);
  return Response.json({ version: dto, warning_uz }, { status: 201 });
});
