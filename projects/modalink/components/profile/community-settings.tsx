"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { Composer } from "@/components/community/composer";
import { PageData, useAppRouter } from "@/components/page-data";
import { ContestPage } from "@/components/pages/community";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import { Input, Label, Textarea } from "@/components/ui/misc";
import { LinkTabs, PageHeader, Pill } from "@/components/ui/ml";
import { toast } from "@/components/ui/toast";
import { patchJson, postJson } from "@/lib/editor/api";
import type { PageDataOf } from "@/lib/page-data/loaders";

type Settings = PageDataOf<"profile-community">;
type Room = Settings["rooms"][number];
type Contest = Settings["contests"][number];

const PROFILE_COMMUNITY = "/profil/hamjamiyat";
const sections = [
  { key: "post", label: "Post yozish" },
  { key: "xonalar", label: "G‘oya xonalari" },
  { key: "tanlovlar", label: "Tanlovlar" },
] as const;

function RoomForm({ room, onSaved }: { room?: Room; onSaved: () => void }) {
  const uid = useId();
  const [title, setTitle] = useState(room?.title_uz ?? "");
  const [description, setDescription] = useState(room?.description_uz ?? "");
  const [busy, setBusy] = useState(false);
  const requestId = useRef<string | null>(null);
  const router = useAppRouter();

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const fields = { title_uz: title, description_uz: description };
      if (room) await patchJson(`/api/rooms/${room.slug}`, fields);
      else {
        requestId.current ??= crypto.randomUUID();
        await postJson("/api/rooms", { ...fields, request_id: requestId.current });
      }
      toast.success(room ? "Xona sozlamalari saqlandi" : "Xona yaratildi");
      router.refresh();
      onSaved();
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="ml-card grid gap-3 p-5">
      <h2 className="text-title2">{room ? "Xona sozlamalari" : "G‘oya xonasi yaratish"}</h2>
      <Label htmlFor={`${uid}-title`}>Xona nomi</Label>
      <Input id={`${uid}-title`} value={title} onChange={(event) => setTitle(event.target.value)} required minLength={3} maxLength={100} />
      <Label htmlFor={`${uid}-description`}>Tavsif</Label>
      <Textarea id={`${uid}-description`} value={description} onChange={(event) => setDescription(event.target.value)} rows={3} maxLength={800} />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="primary" loading={busy} disabled={busy}>{room ? "Sozlamalarni saqlash" : "Xona yaratish"}</Button>
        <Button type="button" variant="secondary" onClick={onSaved} disabled={busy}>Bekor qilish</Button>
      </div>
    </form>
  );
}

function RoomSettings({ rooms }: { rooms: Settings["rooms"] }) {
  const [form, setForm] = useState<string | null>(null);
  const current = rooms.find((room) => room.slug === form);
  return (
    <section className="grid gap-4" aria-label="G‘oya xonalari boshqaruvi">
      {form === null ? (
        <Button variant="primary" className="justify-self-start" onClick={() => setForm("new")}>G‘oya xonasi yaratish</Button>
      ) : <RoomForm key={form} room={current} onSaved={() => setForm(null)} />}
      {rooms.length ? (
        <ul className="grid gap-3">
          {rooms.map((room) => (
            <li key={room.slug} className="ml-card flex flex-wrap items-start justify-between gap-3 p-4">
              <div className="min-w-0">
                <h2 className="break-words text-title2">{room.title_uz}</h2>
                {room.description_uz && <p className="break-words text-footnote text-grey-1">{room.description_uz}</p>}
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/hamjamiyat/xonalar/${room.slug}`} className={buttonVariants({ variant: "secondary", size: "md" })}>Xonani ochish</Link>
                <Button variant="secondary" onClick={() => setForm(room.slug)}>Xona sozlamalari</Button>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="text-body text-grey-1">Siz hali xona yaratmagansiz.</p>}
    </section>
  );
}

function ContestForm({ contest, onSaved }: { contest?: Contest; onSaved: () => void }) {
  const uid = useId();
  const [judge, setJudge] = useState(Math.round((contest?.judge_weight ?? 0.6) * 100));
  const [busy, setBusy] = useState(false);
  const requestId = useRef<string | null>(null);
  const router = useAppRouter();
  const closeDate = contest?.submissions_close_at
    ? new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tashkent", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(contest.submissions_close_at))
    : "";

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const input = {
      title_uz: fields.get("title_uz"),
      description_uz: fields.get("description_uz"),
      deliverables_uz: fields.get("deliverables_uz"),
      prize_uz: fields.get("prize_uz"),
      close_date: fields.get("close_date"),
      judge_percent: judge,
    };
    setBusy(true);
    try {
      if (contest) await patchJson(`/api/profile/contests/${contest.id}`, input);
      else {
        requestId.current ??= crypto.randomUUID();
        await postJson("/api/profile/contests", { ...input, request_id: requestId.current });
      }
      toast.success("Tanlov qoralamasi saqlandi");
      router.refresh();
      onSaved();
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="ml-card grid gap-3 p-5">
      <h2 className="text-title2">{contest ? "Tanlov sozlamalari" : "Yangi tanlov"}</h2>
      <Label htmlFor={`${uid}-title`}>Tanlov nomi</Label>
      <Input id={`${uid}-title`} name="title_uz" defaultValue={contest?.brief.title_uz} required minLength={3} maxLength={140} />
      <Label htmlFor={`${uid}-description`}>Tanlov shartlari</Label>
      <Textarea id={`${uid}-description`} name="description_uz" defaultValue={contest?.brief.description_uz} rows={3} required minLength={3} maxLength={2000} />
      <Label htmlFor={`${uid}-deliverables`}>Topshiriladigan ish</Label>
      <Input id={`${uid}-deliverables`} name="deliverables_uz" defaultValue={contest?.brief.deliverables_uz} required minLength={3} maxLength={400} />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor={`${uid}-prize`}>Sovrin</Label>
          <Input id={`${uid}-prize`} name="prize_uz" defaultValue={contest?.prize_uz ?? ""} maxLength={200} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${uid}-close`}>Topshirish muddati</Label>
          <Input id={`${uid}-close`} name="close_date" type="date" defaultValue={closeDate} required />
        </div>
      </div>
      <Label htmlFor={`${uid}-judge`}>Hakamlar {judge}% · Hamjamiyat {100 - judge}%</Label>
      <input id={`${uid}-judge`} type="range" className="w-full accent-violet" value={judge} min={0} max={100} onChange={(event) => setJudge(Number(event.target.value))} />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" variant="primary" loading={busy} disabled={busy}>Qoralamani saqlash</Button>
        <Button type="button" variant="secondary" onClick={onSaved} disabled={busy}>Bekor qilish</Button>
      </div>
    </form>
  );
}

function ContestSettings({ contests }: { contests: Settings["contests"] }) {
  const [form, setForm] = useState<string | null>(null);
  const [publishing, setPublishing] = useState<string | null>(null);
  const router = useAppRouter();
  const current = contests.find((contest) => contest.id === form);

  async function publish(id: string) {
    if (publishing) return;
    setPublishing(id);
    try {
      await postJson(`/api/profile/contests/${id}`, {});
      toast.success("Tanlov e’lon qilindi");
      router.refresh();
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setPublishing(null);
    }
  }

  return (
    <section className="grid gap-4" aria-label="Tanlovlarni boshqarish">
      {form === null ? <Button variant="primary" className="justify-self-start" onClick={() => setForm("new")}>Yangi tanlov</Button>
        : <ContestForm key={form} contest={current} onSaved={() => setForm(null)} />}
      {contests.length ? (
        <ul className="grid gap-3">
          {contests.map((contest) => (
            <li key={contest.id} className="ml-card flex flex-wrap items-start justify-between gap-3 p-4">
              <div className="min-w-0">
                <Pill tone={contest.status === "open" ? "sage" : "neutral"} size="sm">{contest.status === "draft" ? "Qoralama" : contest.status === "open" ? "E’lon qilingan" : "Yakunlangan"}</Pill>
                <h2 className="mt-1 break-words text-title2">{contest.brief.title_uz}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {contest.status === "draft" ? (
                  <>
                    <Button variant="secondary" onClick={() => setForm(contest.id)} disabled={publishing !== null}>Tanlov sozlamalari</Button>
                    <Button variant="primary" onClick={() => publish(contest.id)} loading={publishing === contest.id} disabled={publishing !== null}>E’lon qilish</Button>
                  </>
                ) : contest.status === "open" ? (
                  <Link href={`${PROFILE_COMMUNITY}?bolim=tanlovlar&id=${contest.id}&rejim=baholash`} className={buttonVariants({ variant: "secondary", size: "md" })}>Arizalarni boshqarish</Link>
                ) : <Link href={`/hamjamiyat/tanlovlar/${contest.id}`} className={buttonVariants({ variant: "secondary", size: "md" })}>Natijalarni ko‘rish</Link>}
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="text-body text-grey-1">Tashkilotingiz hali tanlov yaratmagan.</p>}
    </section>
  );
}

export function CommunitySettingsPage() {
  return (
    <PageData name="profile-community">
      {({ section, profile, hasOrg, works, rooms, contests }, query) => (
        <div className="page-rise mx-auto grid w-full max-w-[960px] min-w-0 gap-5">
          <PageHeader title="Hamjamiyat boshqaruvi" />
          <LinkTabs label="Hamjamiyat boshqaruvi" active={section} items={sections.filter((tab) => tab.key !== "tanlovlar" || profile.role === "business").map((tab) => ({ ...tab, href: `${PROFILE_COMMUNITY}?bolim=${tab.key}` }))} />
          {section === "post" && <section aria-labelledby="create-post" className="grid gap-3"><h2 id="create-post" className="text-title2">Post yaratish</h2><Composer works={works} me={profile} /></section>}
          {section === "xonalar" && <RoomSettings rooms={rooms} />}
          {section === "tanlovlar" && (hasOrg ? (
            query.rejim === "baholash" && contests.some((contest) => contest.id === query.id && contest.status !== "draft")
              ? <ContestPage manage />
              : <ContestSettings contests={contests} />
          ) : <p className="ml-card p-5 text-body">{profile.role === "business" ? <Link href="/tashkilot/yangi" className="font-semibold text-violet-2 hover:underline">Avval tashkilot yarating</Link> : "Tanlovni tashkilot a’zolari boshqaradi."}</p>)}
        </div>
      )}
    </PageData>
  );
}
