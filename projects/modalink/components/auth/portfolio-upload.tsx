"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useAppRouter } from "@/components/page-data";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/misc";
import { Media } from "@/components/ui/ml";
import { apiFetch } from "@/lib/api-client";

type Editing = { id: string; title: string; description: string | null; cover: string | null };

export function PortfolioUpload({ editing }: { editing: Editing | null }) {
  const router = useAppRouter();
  const uploadId = useRef<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || (!editing && !file)) return;
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") ?? "").trim();
    const description = String(data.get("description") ?? "").trim();
    if (!title) return setError("Ish nomini kiriting.");

    setBusy(true);
    setError("");
    try {
      const id = editing?.id ?? (uploadId.current ??= crypto.randomUUID());
      data.set("id", id);
      const result = await apiFetch("/api/works/upload", editing ? {
        method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, title, description }),
      } : { method: "POST", body: data });
      const payload = await result.json();
      if (!result.ok) throw new Error(payload.error?.message_uz ?? "Ish saqlanmadi.");
      router.push(payload.url);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Ish saqlanmadi. Qaytadan urinib ko'ring.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="ml-card space-y-5 p-5 sm:p-7">
      <fieldset disabled={busy} className="space-y-5">
        <div>
          <Label htmlFor="portfolio-title">Ish nomi</Label>
          <Input id="portfolio-title" name="title" defaultValue={editing?.title} required maxLength={80} />
        </div>
        <div>
          <Label htmlFor="portfolio-description">Tavsif</Label>
          <textarea id="portfolio-description" name="description" defaultValue={editing?.description ?? ""} maxLength={600} rows={4} className="w-full rounded-input border border-line bg-white p-3 text-subhead" />
        </div>
        {!editing && (
          <div>
            <Label htmlFor="portfolio-image">Ish rasmi</Label>
            <input id="portfolio-image" name="file" type="file" accept="image/png,image/jpeg" required aria-describedby="portfolio-image-help" className="block w-full rounded-input border border-line p-3 text-subhead" onChange={(event) => {
              uploadId.current = null;
              setPreview(null);
              setError("");
              const chosen = event.target.files?.[0];
              if (chosen && (!/^image\/(png|jpeg)$/.test(chosen.type) || chosen.size > 10 * 1024 * 1024)) {
                event.target.value = "";
                setFile(null);
                setError("10 MB gacha bo'lgan PNG yoki JPG rasm tanlang.");
              } else {
                setFile(chosen ?? null);
                if (chosen) setPreview(URL.createObjectURL(chosen));
              }
            }} />
            <p id="portfolio-image-help" className="mt-2 text-[13px] text-grey-1">PNG yoki JPG, 10 MB gacha. Shu rasm muqova bo‘ladi.</p>
          </div>
        )}
        {(preview || editing?.cover) && <Media src={preview ?? editing?.cover} alt="Ish muqovasi" className="aspect-video rounded-xl" imgClassName="object-contain" />}
      </fieldset>
      {error && <p role="alert" className="rounded-lg bg-terracotta-soft p-3 text-[14px] text-terracotta-2">{error}</p>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-[14px] font-semibold text-violet-2">Bosh sahifaga qaytish</Link>
        <Button type="submit" variant="primary" loading={busy} disabled={!file && !editing}>{editing ? "Saqlash" : "Portfolioga nashr qilish"}</Button>
      </div>
    </form>
  );
}
