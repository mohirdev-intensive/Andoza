"use client";
/** Client views: community feed, idea rooms, contests. Design v2: prototype 07, 08, 09. */
import { CalendarDays, Check, Heart, ImageIcon, Layers, Plus, Star, Trophy, Users } from "lucide-react";
import Link from "next/link";
import { Fragment, Suspense, useEffect, useState } from "react";
import { ChatView } from "@/components/chat/chat-view";
import { FinalizeButton, JudgeSelect, VoteButton } from "@/components/community/contest";
import { PostCard } from "@/components/community/post-card";
import { AiMixer, JoinRoomButton, SharedProject } from "@/components/community/room-actions";
import { CommunityNav } from "@/components/community/side-nav";
import { ReplyDialog } from "@/components/offers/reply-dialog";
import { PageData } from "@/components/page-data";
import { buttonVariants } from "@/components/ui/button-variants";
import { AIBox, AvatarStack, Breadcrumbs, EmptyState, Face, LinkTabs, Media, PageHeader, Pill, ProgressBar, SectionHeader, Spark } from "@/components/ui/ml";
import { toast } from "@/components/ui/toast";
import { siteUrl } from "@/lib/api-client";
import { MAX_VOTES_PER_CONTEST } from "@/lib/contest";
import type { PageDataOf } from "@/lib/page-data/loaders";
import { supabaseEnabled } from "@/lib/supabase/env";
import { cn, formatDate } from "@/lib/utils";
import { dayMonthUz } from "@/lib/work-meta";
import { splitAccent } from "./discovery";

function Nav() {
  return (
    <Suspense>
      <CommunityNav />
    </Suspense>
  );
}

function CommunitySection({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div className="page-rise mx-auto flex w-full min-w-0 max-w-[960px] flex-col gap-5">
      <PageHeader title={title} sub={subtitle} />
      <Nav />
      {children}
    </div>
  );
}

const FILTERS = [
  { key: "all", label: "Siz uchun" },
  { key: "following", label: "Kuzatayotganlarim" },
  { key: "seeking", label: "Hamkor izlayapti" },
  { key: "wip", label: "Jarayondagi ishlar" },
] as const;

type CommunityData = PageDataOf<"community">;

function Recommendation({ item }: { item: CommunityData["suggestions"][number] }) {
  const { profile, work } = item;
  return (
    <article className="ml-card overflow-hidden p-3" data-testid="collab-suggestions">
      <header className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3">
        <Link href={`/d/${profile.handle}`} className="flex min-w-0 items-center gap-3 hover:underline">
          <Face name={profile.full_name} src={profile.avatar_url} size={40} className="shrink-0" />
          <span className="min-w-0">
            <span className="block break-words text-[15px] font-bold">{profile.full_name}</span>
            {profile.city && <span className="block text-footnote text-grey-1">{profile.city}</span>}
          </span>
        </Link>
        <Pill tone="violet" size="sm"><Spark className="size-3.5" /> AI tavsiyasi</Pill>
      </header>
      {work.cover_url && (
        <Link href={`/w/${work.slug}`} className="block" aria-label={work.title}>
          <Media src={work.cover_url} alt="" className="aspect-[4/3] rounded-button sm:aspect-[936/436]" position="center 30%" sizes="(max-width: 1100px) 100vw, 936px" />
        </Link>
      )}
      <footer className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3">
        <h2 className="min-w-0 break-words text-title2">{work.title}</h2>
        <Link href={`/w/${work.slug}`} className={buttonVariants({ variant: "secondary", size: "md" })}>Ishni ko‘rish →</Link>
      </footer>
    </article>
  );
}

const DEMO_NEWS = {
  'Toshkentda 24–25 yanvar kunlari "Yosh dizaynerlar yarmarkasi" bo\'lib o\'tadi — 64 stend va 30+ brend.': {
    title: "Yosh dizaynerlar yarmarkasi", detail: "64 ta stend va 30 dan ortiq brend bir joyda.", meta: "Toshkent · 24–25-yanvar",
    image: "/media/hero/yarmarka.webp", href: "/yarmarka", action: "Yarmarkani ko‘rish",
  },
  "Ikat Atelier yozgi atlas kapsulasi uchun dizaynerlar qidirmoqda: byudjet 50–120 mln so'm.": {
    title: "Yozgi atlas kapsulasi uchun dizaynerlar qidirilmoqda", detail: "Byudjet 50–120 mln so‘m.", meta: "Ikat Atelier",
    image: "/media/hero/taklif.webp", href: "/t/ikat-atelier", action: "Brend profilini ko‘rish",
  },
} satisfies Record<string, { title: string; detail: string; meta: string; image: string; href: string; action: string }>;

function NewsList({ posts }: { posts: CommunityData["posts"] }) {
  return (
    <CommunitySection title="Yangiliklar" subtitle="Moda tadbirlari va brendlarning yangi e’lonlari.">
      {posts.length ? (
        <div className="grid gap-4">
          {posts.map((post, index) => {
            const featured = index === 0;
            const presentation = post.body_uz && Object.hasOwn(DEMO_NEWS, post.body_uz) ? DEMO_NEWS[post.body_uz as keyof typeof DEMO_NEWS] : null;
            const image = post.images[0] ?? presentation?.image;
            return (
              <article key={post.id} className={cn("ml-card grid gap-4 p-4 sm:p-5", image && (featured ? "sm:grid-cols-[1.25fr_1fr]" : "sm:grid-cols-[1fr_minmax(180px,30%)]"))} id={`post-${post.id}`}>
                <div className="flex min-w-0 flex-col justify-center gap-3 sm:px-1">
                  <p className="text-footnote font-bold text-violet-2">{presentation?.meta ?? formatDate(post.created_at)}</p>
                  {presentation ? (
                    <>
                      <h2 className={cn("break-words text-title2", featured && "sm:text-title")}>{presentation.title}</h2>
                      <p className="text-body text-grey-1">{presentation.detail}</p>
                      <Link href={presentation.href} className={cn(buttonVariants({ variant: featured ? "primary" : "secondary", size: "md" }), "self-start")}>{presentation.action} →</Link>
                    </>
                  ) : <p className="whitespace-pre-wrap break-words text-body">{post.body_uz}</p>}
                </div>
                {image && <Media src={image} alt="" priority={featured} className="aspect-[16/9] rounded-button sm:aspect-[5/3]" sizes={featured ? "(max-width: 640px) 100vw, 426px" : "(max-width: 640px) 100vw, 276px"} />}
              </article>
            );
          })}
        </div>
      ) : <EmptyState title="Hali yangilik yo‘q" text="Yangi e’lonlar shu yerda ko‘rinadi." />}
    </CommunitySection>
  );
}

export function CommunityPage() {
  return (
    <PageData name="community">
      {({ news, filter, meId, posts, suggestions }) => news ? <NewsList posts={posts} /> : (
        <CommunitySection title="Lenta" subtitle="Portfolio ishlari va sizga mos tavsiyalar.">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav aria-label="Lenta filtri" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <Link
                  key={f.key}
                  href={f.key === "all" ? "/hamjamiyat" : `/hamjamiyat?filter=${f.key}`}
                  aria-current={filter === f.key ? "page" : undefined}
                  className={cn("inline-flex min-h-9 items-center rounded-pill border px-3 text-footnote font-semibold", filter === f.key ? "border-violet-line bg-violet-soft text-violet-2" : "border-line bg-white hover:bg-ivory")}
                >
                  {f.label}
                </Link>
              ))}
            </nav>
            {meId && <Link href="/profil/hamjamiyat?bolim=post" className={buttonVariants({ variant: "primary", size: "lg" })}><Plus className="size-4" aria-hidden /> Post yaratish</Link>}
          </div>
          {posts.length || suggestions.length ? (
            <div className="flex flex-col gap-4">
              {posts.length ? posts.map((post, i) => {
                const suggestion = i === 0 ? suggestions[0] : i === 4 ? suggestions[1] : undefined;
                return (
                  <Fragment key={post.id}>
                    <div id={`post-${post.id}`}><PostCard post={post} meId={meId} /></div>
                    {suggestion && <Recommendation item={suggestion} />}
                  </Fragment>
                );
              }) : suggestions.map((item) => <Recommendation key={item.id} item={item} />)}
            </div>
          ) : <EmptyState title="Hali post yo‘q" text="Bu filtrga mos postlar shu yerda ko‘rinadi." />}
        </CommunitySection>
      )}
    </PageData>
  );
}

const DEFAULT_ROOM_COVER = "/media/moodboard/1.webp";

export function RoomsPage() {
  return (
    <PageData name="rooms">
      {({ rooms }) => (
        <CommunitySection title="G‘oya xonalari" subtitle="Mavzuni tanlang va birga loyiha ustida ishlang.">
          {rooms.length ? (
            <ul className="grid gap-4 sm:grid-cols-2" data-testid="rooms">
              {rooms.map((room, index) => (
                <li key={room.id} className="ml-card flex min-w-0 flex-col p-3">
                  <Media src={room.cover ?? DEFAULT_ROOM_COVER} alt="" priority={index === 0} className="aspect-[3/1] rounded-button" sizes="(max-width: 640px) 100vw, 444px" />
                  <div className="flex flex-1 flex-col gap-2 px-2 pt-3">
                    <h2 className="break-words text-title2">{room.title}</h2>
                    {room.description && <p className="break-words text-body text-grey-1">{room.description}</p>}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                      <p className="text-footnote text-grey-1">{room.members} a’zo{room.unread > 0 && ` · ${room.unread} yangi`}</p>
                      <Link href={`/hamjamiyat/xonalar/${room.slug}`} aria-label={`${room.title} — xonani ochish`} className={cn(buttonVariants({ variant: "secondary", size: "md" }), "text-violet-2")}>Xonani ochish →</Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : <EmptyState title="Hali xona yo‘q" text="Yangi xonalar shu yerda ko‘rinadi." />}
        </CommunitySection>
      )}
    </PageData>
  );
}

// ---------- /hamjamiyat/xonalar/[slug] — prototype 08 g'oya xonasi ----------

export function RoomPage() {
  return <PageData name="room" route="/hamjamiyat/xonalar/[slug]">{(d) => <RoomView {...d} />}</PageData>;
}

function RoomView({ slug, room, memberCount, viewer, joined, messages, pinnedWorks, partners, myWorks, members }: PageDataOf<"room">) {
  const [tab, setTab] = useState("asosiy");
  const [strip, setStrip] = useState<"eskiz" | "mato" | "ref">("eskiz");
  const pin = room.pinned ?? {};
  const tasks = pin.tasks ?? [];
  const done = tasks.filter((t) => t.done).length;
  const title = room.title_uz ?? slug;
  const [lead, accent] = splitAccent(title);
  const moodboard = pin.moodboard?.length ? pin.moodboard : pinnedWorks.map((w) => w.cover_url ?? "").filter(Boolean);
  const stripWorks = strip === "eskiz" ? pinnedWorks : strip === "mato" ? pinnedWorks.slice().reverse() : pinnedWorks.slice(2).concat(pinnedWorks.slice(0, 2));
  const mixerWorks = [...pinnedWorks, ...myWorks.filter((w) => !pinnedWorks.some((p) => p.id === w.id))].slice(0, 9).map((w) => ({ id: w.id, title: w.title, cover_url: w.cover_url }));

  const about = (
    <div className="ml-card p-5">
      <h3 className="text-[17px]">Loyiha haqida</h3>
      <p className="mt-2 text-[13.5px] text-grey-1">{pin.about_uz ?? room.description_uz}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(pin.tags ?? []).map((t) => (
          <Pill key={t}>{t}</Pill>
        ))}
      </div>
    </div>
  );
  const taskCard = (
    <div className="ml-card p-5">
      <h3 className="text-[17px]">Loyiha bosqichlari</h3>
      {tasks.length ? (
        <>
          <p className="mt-2 flex justify-between text-[12.5px] text-grey-1">
            <span>
              {done} / {tasks.length} bajarildi
            </span>
            <b className="text-ink">{Math.round((done / tasks.length) * 100)}%</b>
          </p>
          <ProgressBar value={(done / tasks.length) * 100} className="mt-1.5" label="Loyiha bosqichlari" />
          <ul className="mt-4 space-y-3">
            {tasks.map((t) => (
              <li key={t.title_uz} className="flex items-center gap-3 text-[13.5px]">
                <span className={cn("grid size-5 shrink-0 place-items-center rounded-full border-2", t.done ? "border-sage bg-sage text-white" : "border-line-2")}>{t.done && <Check className="size-3" strokeWidth={3} aria-hidden />}</span>
                <span className={cn("flex-1", t.done && "text-grey-1")}>{t.title_uz}</span>
                <span className="text-[12px] text-grey-1">{t.due}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-2 text-[13px] text-grey-1">Vazifalar hali qo&apos;shilmagan.</p>
      )}
    </div>
  );
  const membersCard = (
    <div className="ml-card p-5">
      <h3 className="text-[17px]">
        Ishtirokchilar <span className="text-grey-1">{memberCount}</span>
      </h3>
      <ul className="mt-3 space-y-3">
        {members.slice(0, 5).map((m, i) => (
          <li key={m.id}>
            <Link href={`/d/${m.handle}`} className="flex items-center gap-3 rounded-[10px] hover:bg-ivory">
              <Face name={m.full_name} src={m.avatar_url} size={34} />
              <span className="min-w-0">
                <b className="block truncate text-[13.5px]">{m.full_name}</b>
                <span className="text-[12px] text-grey-1">{i === 0 ? "Loyiha yetakchisi" : (m.title ?? "Dizayner")}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  const moodCard = (
    <div className="ml-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-[17px]">
          <ImageIcon className="size-5" strokeWidth={1.6} aria-hidden /> Moodboard
        </h3>
        {joined && (
          <button type="button" onClick={() => setTab("mixer")} className={buttonVariants({ variant: "secondary", size: "sm" })}>
            <Plus className="size-4" strokeWidth={1.8} aria-hidden /> AI bilan to&apos;ldirish
          </button>
        )}
      </div>
      <div className="grid h-[290px] grid-cols-[1.1fr_1fr_1fr_34px] grid-rows-2 gap-2.5">
        {moodboard.slice(0, 5).map((src, i) => (
          <Media key={src + i} src={src} alt="" className={cn("zoom-img rounded-[12px]", i === 0 && "row-span-2", i === 2 && "row-span-2")} sizes="200px" />
        ))}
        <div className="row-span-2 flex flex-col gap-1.5" aria-label="Palitra" role="img">
          {(pin.palette ?? []).map((h) => (
            <span key={h} title={h} className="flex-1 rounded-[9px]" style={{ background: h }} />
          ))}
        </div>
      </div>
    </div>
  );
  const stripCard = (
    <div className="ml-card p-5">
      <div className="mb-3 flex gap-2" role="group" aria-label="Fayllar">
        {(
          [
            ["eskiz", "Eskizlar"],
            ["mato", "Matolar"],
            ["ref", "Referenslar"],
          ] as const
        ).map(([k, l]) => (
          <button key={k} type="button" aria-pressed={strip === k} onClick={() => setStrip(k)} className={cn("h-7 rounded-pill px-3 text-[12.5px] font-semibold", strip === k ? "bg-obsidian text-white" : "bg-ivory-2 text-grey-1")}>
            {l} <span className="opacity-70">{pinnedWorks.length}</span>
          </button>
        ))}
      </div>
      {stripWorks.length ? (
        <div className="grid grid-cols-5 gap-2">
          {stripWorks.slice(0, 5).map((w) => (
            <Link key={w.id} href={`/w/${w.slug}`} aria-label={w.title} className="zoom-img block overflow-hidden rounded-[10px]">
              <Media src={w.cover_url} alt="" className="aspect-[4/5]" sizes="120px" />
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-[13px] text-grey-1">Hali fayl yo&apos;q.</p>
      )}
    </div>
  );
  const mixerCard = joined ? (
    <AIBox title="AI Mixer">
      <p className="mb-3 mt-1 text-[12.5px] text-grey-1">G&apos;oyalarni birlashtiring — birinchisining silueti, ikkinchisining rangi va matosi. Natija suhbatda chiqadi.</p>
      <AiMixer slug={slug} works={mixerWorks} />
    </AIBox>
  ) : (
    <AIBox title="AI Mixer">
      <p className="mt-1 text-[12.5px] text-grey-1">Xonaga qo&apos;shiling — ikki ishni aralashtirib, yangi variant yaratasiz.</p>
    </AIBox>
  );
  const chat = (
    <section className="ml-card flex h-[calc(100dvh-220px)] min-h-[520px] flex-col overflow-hidden" aria-labelledby="chat-h">
      <header className="flex items-center gap-2 border-b border-line px-5 py-3.5">
        <h2 id="chat-h" className="sans flex flex-1 items-center gap-2 text-[17px] font-bold">
          <Users className="size-4" strokeWidth={1.8} aria-hidden /> Guruh suhbati
        </h2>
        <Pill tone="sage" size="sm">
          {Math.max(1, Math.round(memberCount / 3))} onlayn
        </Pill>
      </header>
      {joined && viewer ? (
        <ChatView key={room.id} conversationId={room.id} meId={viewer.id} initial={messages} myWorks={myWorks} realtime={supabaseEnabled()} />
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-violet-soft text-violet">
            <Users className="size-6" strokeWidth={1.6} aria-hidden />
          </span>
          <p className="text-[13.5px] text-grey-1">Xona suhbatini o&apos;qish va yozish uchun qo&apos;shiling.</p>
          {viewer ? (
            <JoinRoomButton slug={slug} />
          ) : (
            <Link href={`/kirish?next=/hamjamiyat/xonalar/${slug}`} className={buttonVariants({ variant: "primary" })}>
              Kirish
            </Link>
          )}
        </div>
      )}
    </section>
  );

  return (
    <div className="page-rise flex flex-col gap-5">
      <title>{`# ${slug} · Andoza`}</title>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <Breadcrumbs items={[{ label: "Hamjamiyat", href: "/hamjamiyat" }, { label: "G'oya xonalari", href: "/hamjamiyat/xonalar" }, { label: title }]} />
          <h1 className="mt-1 text-[34px] leading-tight md:text-[40px]">
            {lead}
            <em>{accent}</em>
          </h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[14px] text-grey-1">
            <span className="sr-only">#{slug}</span>
            {room.description_uz} ·
            <Pill tone="sage" size="sm">
              <span className="ready-dot size-[7px] rounded-full bg-sage" aria-hidden /> Ochiq xona
            </Pill>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <AvatarStack people={members.map((m) => ({ name: m.full_name, src: m.avatar_url }))} max={4} size={34} extra={0} />
          <span className="text-[13px] text-grey-1">{memberCount} ishtirokchi</span>
          <button
            type="button"
            className={buttonVariants({ variant: "secondary", size: "md" })}
            onClick={async () => {
              await navigator.clipboard?.writeText(siteUrl(`/hamjamiyat/xonalar/${slug}`)).catch(() => undefined);
              toast.success("Taklif havolasi nusxalandi");
            }}
          >
            <Plus className="size-4" strokeWidth={1.8} aria-hidden /> Taklif etish
          </button>
          {joined && viewer?.role === "designer" ? (
            <button type="button" onClick={() => setTab("loyiha")} className={buttonVariants({ variant: "primary", size: "md" })}>
              <Spark className="size-4" /> Birgalikda loyiha
            </button>
          ) : (
            !joined && viewer && <JoinRoomButton slug={slug} />
          )}
        </div>
      </div>

      <LinkTabs
        label="Xona bo'limlari"
        active={tab}
        items={[
          { key: "asosiy", label: "Asosiy", onClick: () => setTab("asosiy") },
          { key: "suhbat", label: "Guruh suhbati", onClick: () => setTab("suhbat") },
          { key: "fayllar", label: "Fayllar", onClick: () => setTab("fayllar") },
          { key: "vazifalar", label: "Vazifalar", onClick: () => setTab("vazifalar") },
          {
            key: "mixer",
            label: (
              <span className="inline-flex items-center gap-1 text-violet-2">
                <Spark className="size-3.5" /> AI Mixer
              </span>
            ),
            onClick: () => setTab("mixer"),
          },
        ]}
      />

      {tab === "asosiy" && (
        <div className="grid items-start gap-5 xl:grid-cols-[250px_1fr_320px]">
          <aside className="stagger flex flex-col gap-4">
            {about}
            {taskCard}
            {membersCard}
          </aside>
          <div className="flex min-w-0 flex-col gap-4">
            {moodCard}
            {stripCard}
            {mixerCard}
          </div>
          {chat}
        </div>
      )}
      {tab === "suhbat" && chat}
      {tab === "fayllar" && (
        <div className="grid gap-4 lg:grid-cols-2">
          {moodCard}
          {stripCard}
        </div>
      )}
      {tab === "vazifalar" && (
        <div className="grid gap-4 md:grid-cols-2">
          {taskCard}
          {membersCard}
        </div>
      )}
      {tab === "mixer" && <div className="max-w-[720px]">{mixerCard}</div>}
      {tab === "loyiha" && joined && viewer?.role === "designer" && (
        <div className="ml-card max-w-[560px] p-5">
          <h3 className="text-[17px]">Birgalikdagi loyiha</h3>
          <p className="mb-3 mt-1 text-[13px] text-grey-1">Ikki dizayner uchun umumiy Studio ishi: hamkoringiz ko&apos;radi va o&apos;z versiyasini qo&apos;shadi.</p>
          <SharedProject slug={slug} members={partners} />
        </div>
      )}
    </div>
  );
}

// ---------- /hamjamiyat/tanlovlar ----------

export function ContestsPage() {
  return (
    <PageData name="contests">
      {({ contests }) => {
        const active = contests.filter((contest) => contest.status === "open");
        const completed = contests.filter((contest) => contest.status === "judged");
        return (
          <CommunitySection title="Tanlovlar" subtitle="Brendlar e’lon qilgan dizayn tanlovlari va ularning natijalari.">
            {active.length ? active.map((contest, index) => (
              <article key={contest.id} className="ml-card grid gap-4 p-4 sm:p-5 md:grid-cols-[1.1fr_1fr]" data-testid="contest-banner">
                <div className="flex min-w-0 flex-col items-start justify-center gap-3 sm:px-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Pill tone={contest.accepting ? "sage" : "neutral"} size="sm">{contest.accepting ? "Qabul ochiq" : "Qabul yakunlangan"}</Pill>
                    {contest.org && <span className="text-footnote text-grey-1">{contest.org.name}</span>}
                  </div>
                  <h2 className="break-words text-title sm:text-[32px]">{contest.title_uz}</h2>
                  {contest.brief.description_uz && <p className="break-words text-body text-grey-1">{contest.brief.description_uz}</p>}
                  <dl className="flex w-full flex-wrap gap-x-8 gap-y-2 border-t border-line pt-3">
                    <div><dt className="text-footnote text-grey-1">Topshirish muddati</dt><dd className="font-bold">{formatDate(contest.submissions_close_at ?? contest.deadline)}</dd></div>
                    {contest.prize_uz && <div><dt className="text-footnote text-grey-1">Bosh sovrin</dt><dd className="break-words font-bold">{contest.prize_uz}</dd></div>}
                  </dl>
                  <Link href={`/hamjamiyat/tanlovlar/${contest.id}`} className={buttonVariants({ variant: "primary", size: "lg" })}>Tanlovni ko‘rish →</Link>
                </div>
                <Media src="/media/hero/tanlov.webp" alt="" priority={index === 0} className="aspect-[3/2] rounded-button" position="right center" sizes="(max-width: 768px) 100vw, 426px" />
              </article>
            )) : <EmptyState title="Hozircha faol tanlov yo‘q" />}
            <section className="grid gap-3" aria-labelledby="completed-contests">
              <h2 id="completed-contests" className="text-title2">Yakunlangan tanlovlar</h2>
              {completed.length ? completed.map((contest) => (
                <Link key={contest.id} href={`/hamjamiyat/tanlovlar/${contest.id}`} className="ml-card flex flex-wrap items-center justify-between gap-2 p-4 font-semibold hover:underline">
                  <span className="min-w-0 break-words">{contest.title_uz}</span>
                  <span className="text-footnote text-violet-2">Natijalarni ko‘rish →</span>
                </Link>
              )) : <p className="ml-card p-5 text-body text-grey-1">Hozircha natija e’lon qilinmagan.</p>}
            </section>
          </CommunitySection>
        );
      }}
    </PageData>
  );
}

// ---------- /hamjamiyat/tanlovlar/[id] — prototype 09 tanlov ----------

function Countdown({ to }: { to: string | null }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const t = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(t);
    };
  }, []);
  const left = to && now != null ? Math.max(0, new Date(to).getTime() - now) : 0;
  const parts = [
    [Math.floor(left / 86400_000), "kun"],
    [Math.floor((left / 3600_000) % 24), "soat"],
    [Math.floor((left / 60_000) % 60), "daqiqa"],
    [Math.floor((left / 1000) % 60), "soniya"],
  ] as const;
  return (
    <div className="flex gap-5" role="timer" aria-label="Qolgan vaqt">
      {parts.map(([n, l]) => (
        <div key={l} className="text-center">
          <span className="serif block text-[30px] leading-none tabular-nums">{String(n).padStart(2, "0")}</span>
          <span className="text-[12px] text-grey-1">{l}</span>
        </div>
      ))}
    </div>
  );
}

const CONTEST_TABS = [
  { key: "ishlar", label: "Barchasi" },
  { key: "reyting", label: "Ko'p ovoz" },
  { key: "mening", label: "Mening ishim" },
] as const;

export function ContestPage({ manage = false }: { manage?: boolean } = {}) {
  return (
    <PageData name="contest" route={manage ? undefined : "/hamjamiyat/tanlovlar/[id]"}>
      {(data) => !manage || data.isMember ? <ContestView {...data} manage={manage} /> : <EmptyState title="Tanlov topilmadi" />}
    </PageData>
  );
}

function ContestView(d: PageDataOf<"contest"> & { manage: boolean }) {
  const { id, tab, offer, viewer, apps, isMember } = d;
  const designers = new Map(d.designers.map((p) => [p.id, p]));
  const works = new Map(d.works.map((w) => [w.id, w]));
  const open = offer.status === "open";
  const contestHref = d.manage ? `/profil/hamjamiyat?bolim=tanlovlar&id=${id}&rejim=baholash` : `/hamjamiyat/tanlovlar/${id}`;
  const judgePct = Math.round(offer.judge_weight * 100);
  const maxVotes = Math.max(1, ...apps.map((a) => a.vote_count));
  const score = (a: (typeof apps)[number]) => {
    if (a.final_score != null) return Math.round(a.final_score <= 1 ? a.final_score * 100 : a.final_score * 10);
    const j = ((a.judge_avg ?? 0) / 10) * judgePct;
    const v = (a.vote_count / maxVotes) * (100 - judgePct);
    return Math.round(j + v);
  };
  const ranked = [...apps].sort((a, b) => score(b) - score(a));
  const winner = offer.status === "judged" ? [...apps].sort((a, b) => (b.final_score ?? 0) - (a.final_score ?? 0))[0] : null;
  const list = tab === "reyting" ? [...apps].sort((a, b) => b.vote_count - a.vote_count) : tab === "mening" ? apps.filter((a) => a.designer_id === viewer?.id) : ranked;
  const [lead, accent] = splitAccent(offer.title_uz);

  return (
    <div className="page-rise flex flex-col gap-5">
      <title>{`${offer.title_uz} · Andoza`}</title>
      <section className="on-dark relative isolate overflow-hidden rounded-card bg-obsidian text-white" aria-labelledby="contest-h" data-testid="contest-hero">
        <div className="kb absolute inset-y-0 left-[38%] right-0 -z-10">
          <Media src="/media/hero/tanlov.webp" alt="" className="h-full w-full" sizes="70vw" priority />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-obsidian from-35% via-obsidian/70 to-transparent" aria-hidden />
        <div className="max-w-[620px] p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="terracotta">
              <Trophy className="size-3.5" strokeWidth={1.8} aria-hidden /> Biznes tanlovi{d.orgName ? ` · ${d.orgName}` : ""}
            </Pill>
            {d.myMatchScore != null && (
              <span aria-label={`Uslubingizga: ${d.myMatchScore}% mos`}>
                <Pill tone="violet">
                  <Spark className="size-3" /> Uslubingizga {d.myMatchScore}% mos
                </Pill>
              </span>
            )}
          </div>
          <h1 id="contest-h" className="mt-4 text-[40px] leading-[1.08] md:text-[46px]">
            {lead}
            <em>{accent}</em>
          </h1>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13.5px] text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4" strokeWidth={1.7} aria-hidden /> {dayMonthUz(offer.submissions_close_at ?? offer.deadline)} gacha
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="size-4" strokeWidth={1.7} aria-hidden /> {apps.length} ta loyiha
            </span>
            {offer.prize_uz && (
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="size-4" strokeWidth={1.7} aria-hidden /> {offer.prize_uz}
              </span>
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {open && viewer?.role === "designer" && !d.hasApplied && (
              <>
                <Link href={`/studio?for_offer=${id}`} className={buttonVariants({ variant: "primary", size: "lg" })}>
                  Loyiha topshirish →
                </Link>
                <ReplyDialog offerId={id} contest works={d.myWorks} />
              </>
            )}
            <a href="#shartlar" className={buttonVariants({ variant: "on-dark", size: "lg" })}>
              Qoidalar
            </a>
            {isMember && open && (d.manage
              ? <FinalizeButton offerId={id} />
              : <Link href={`/profil/hamjamiyat?bolim=tanlovlar&id=${id}&rejim=baholash`} className={buttonVariants({ variant: "on-dark", size: "lg" })}>Profilda boshqarish</Link>
            )}
          </div>
        </div>
      </section>

      {winner && designers.get(winner.designer_id) && (
        <div className="ml-card flex items-center gap-3 p-4" data-testid="contest-winner">
          <span className="grid size-10 place-items-center rounded-full bg-terracotta-soft text-terracotta">
            <Trophy className="size-5" strokeWidth={1.75} aria-hidden />
          </span>
          <p className="text-[14px]">
            G&apos;olib: <strong>{designers.get(winner.designer_id)!.full_name}</strong> · yakuniy ball {(winner.final_score ?? 0).toFixed(2)}
          </p>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr_1fr]" id="shartlar">
        <div className="ml-card flex items-center gap-3 p-5">
          <Star className="size-5 text-violet" strokeWidth={1.7} aria-hidden />
          <div className="min-w-[120px] flex-1">
            <b className="block text-[15px]">Baholash tizimi</b>
            <span className="text-[12.5px] text-grey-1">Yakuniy natija ikki manbadan</span>
          </div>
          <span className="rounded-[12px] border border-violet-line bg-violet-soft px-3 py-2 text-center">
            <b className="block text-[15px] text-violet-2">{judgePct}%</b>
            <span className="text-[12px] text-grey-1">Hakamlar</span>
          </span>
          <span className="text-grey-2">+</span>
          <span className="rounded-[12px] border border-[#cfe0d6] bg-sage-soft px-3 py-2 text-center">
            <b className="block text-[15px] text-sage-2">{100 - judgePct}%</b>
            <span className="text-[12px] text-grey-1">Ommaviy ovoz</span>
          </span>
        </div>
        <div className="ml-card p-5">
          <p className="eyebrow">{open ? "Topshirish yakunlanishiga" : "Tanlov yakunlangan"}</p>
          <div className="mt-2">
            <Countdown to={open ? offer.submissions_close_at : null} />
          </div>
        </div>
        <div className="ml-card flex items-center gap-4 p-5">
          <AvatarStack people={d.judges.map((j) => ({ name: j.full_name, src: j.avatar_url }))} max={3} size={36} extra={0} />
          <div>
            <b className="block text-[14px]">{d.judges.length} hakam</b>
            <span className="text-[12.5px] text-grey-1">
              {d.orgName} jamoasi · har bir foydalanuvchi {MAX_VOTES_PER_CONTEST} tagacha ovoz beradi
            </span>
          </div>
        </div>
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_300px]">
        <section aria-label="Topshirilgan ishlar" className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Tanlov bo'limlari" className="inline-flex gap-0.5 rounded-button bg-ivory-2 p-1">
              {CONTEST_TABS.map((t) => (
                <Link
                  key={t.key}
                  href={`${contestHref}${d.manage ? "&" : "?"}tab=${t.key}`}
                  scroll={false}
                  aria-current={tab === t.key ? "page" : undefined}
                  className={cn("rounded-[9px] px-3.5 py-[7px] text-[13px] font-semibold", tab === t.key ? "bg-white shadow-[0_1px_3px_rgba(0,0,0,.08)]" : "text-grey-1 hover:text-ink")}
                >
                  {t.label}
                  {t.key === "ishlar" ? ` ${apps.length}` : ""}
                </Link>
              ))}
            </nav>
            <span className="text-[12.5px] text-grey-1">Topshiriq: {offer.brief.deliverables_uz}</span>
          </div>
          {list.length ? (
            <ul className="stagger grid auto-rows-fr items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="entries">
              {list.map((a, i) => {
                const dz = designers.get(a.designer_id);
                const w = works.get(a.work_ids[0]);
                const own = viewer?.id === a.designer_id;
                const voted = d.myVoteIds.includes(a.id);
                const jPts = Math.round(((a.judge_avg ?? 0) / 10) * judgePct);
                const vPts = Math.round((a.vote_count / maxVotes) * (100 - judgePct));
                const reason = !viewer
                  ? "Ovoz berish uchun kiring"
                  : viewer.role !== "designer"
                    ? "Ovozni dizaynerlar beradi"
                    : own
                      ? "O'z ishingizga ovoz berib bo'lmaydi"
                      : !voted && d.myVoteIds.length >= MAX_VOTES_PER_CONTEST
                        ? "Ovozlar tugadi"
                        : !open
                          ? "Ovoz berish yopilgan"
                          : null;
                return (
                  <li key={a.id}>
                    <article className="ml-card lift flex h-full flex-col overflow-hidden" data-testid="entry">
                      {w && (
                        <Link href={`/w/${w.slug}`} aria-label={w.title} className="zoom-img relative block">
                          <Media src={w.cover_url} alt="" className="aspect-[5/6]" sizes="300px" position="center 25%" />
                          <Pill tone="dark" className="absolute left-3 top-3">
                            #{String(i + 1).padStart(2, "0")}
                          </Pill>
                          <Pill tone="white" className="absolute right-3 top-3">
                            <Heart className="size-3" strokeWidth={2} aria-hidden /> {a.vote_count}
                          </Pill>
                        </Link>
                      )}
                      <div className="flex flex-1 flex-col gap-2 p-4">
                        <p className="truncate text-[15px] font-bold">
                          {tab === "reyting" ? `${i + 1}. ` : ""}
                          {w?.title}
                        </p>
                        <p className="flex items-center gap-2 truncate text-[12.5px] text-grey-1">
                          {dz && <Face name={dz.full_name} src={dz.avatar_url} size={20} />} {dz?.full_name}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          <Pill tone="violet" size="sm">
                            <Star className="size-3" strokeWidth={2} aria-hidden /> Hakamlar {jPts}/{judgePct}
                          </Pill>
                          <Pill tone="sage" size="sm">
                            <Users className="size-3" strokeWidth={2} aria-hidden /> Ovoz {vPts}/{100 - judgePct}
                          </Pill>
                        </div>
                        <p className="mt-1 flex items-baseline justify-between text-[12.5px] text-grey-1">
                          Yakuniy natija
                          <span>
                            <b className="serif text-[26px] text-ink">{score(a)}</b>/100
                          </span>
                        </p>
                        <div className="mt-auto">
                          <VoteButton applicationId={a.id} initialCount={a.vote_count} initialVoted={voted} disabledReason={reason} />
                        </div>
                        {d.manage && isMember && open && <JudgeSelect applicationId={a.id} initial={d.myScores.find((s) => s.application_id === a.id)?.score ?? null} />}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState title={tab === "mening" ? "Siz hali ish topshirmagansiz" : "Hali ish topshirilmagan"} text="Studio'da ish yarating va bir bosishda topshiring." icon={<Trophy className="size-5" strokeWidth={1.7} />} />
          )}
        </section>

        <aside className="ml-card p-5">
          <SectionHeader
            title={
              <span className="sans flex items-center gap-2 text-[17px] font-bold">
                <Trophy className="size-4 text-terracotta" strokeWidth={1.8} aria-hidden /> Joriy reyting — Top 5
              </span>
            }
          />
          <ol className="space-y-3">
            {ranked.slice(0, 5).map((a, i) => {
              const w = works.get(a.work_ids[0]);
              return (
                <li key={a.id} className="flex items-center gap-3">
                  <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-bold", i === 0 ? "bg-[#F3E3B5] text-[#7A5A12]" : i === 1 ? "bg-ivory-2" : i === 2 ? "bg-terracotta-soft text-terracotta-2" : "bg-ivory")}>{i + 1}</span>
                  <Media src={w?.cover_url} alt="" className="size-9 shrink-0 rounded-[8px]" sizes="36px" />
                  <span className="min-w-0 flex-1 truncate text-[13.5px] font-semibold">&ldquo;{w?.title}&rdquo;</span>
                  <b className="text-[14px]">{score(a)}</b>
                </li>
              );
            })}
          </ol>
          <Link href={`${contestHref}${d.manage ? "&" : "?"}tab=reyting`} scroll={false} className={cn(buttonVariants({ variant: "secondary", size: "md" }), "mt-5 w-full")}>
            To&apos;liq reyting →
          </Link>
          <div className="mt-5 border-t border-line pt-4">
            <p className="text-[13px] font-bold">Topshiriq</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12.5px] text-grey-1">
              <li>{offer.brief.deliverables_uz}</li>
              {offer.brief.garment_type && <li>Kiyim turi: {offer.brief.garment_type}</li>}
              {offer.brief.fabric.length > 0 && <li>Mato: {offer.brief.fabric.join(", ")}</li>}
              <li>Bitta nashr qilingan ish topshiriladi.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
