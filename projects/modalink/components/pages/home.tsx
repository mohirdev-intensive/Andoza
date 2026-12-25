"use client";
/** Signed-in home dashboard ("Bosh sahifa"): designer and business variants (docs/bosh-sahifa/TUZILMA.md). */
import { ArrowRight, Building2, Calendar, Check, ClipboardList, Clock, LayoutGrid, MapPin, MessageCircle, PenLine, Trophy, Upload, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageData, useAppRouter } from "@/components/page-data";
import { useNewProject } from "@/components/studio/home/new-project-dialog";
import { buttonVariants } from "@/components/ui/button-variants";
import { EmptyState, Face, Media, Spark } from "@/components/ui/ml";
import { apiFetch } from "@/lib/api-client";
import type { BusinessHome, DesignerHome } from "@/lib/home";
import { OFFER_TYPE_UZ, type OfferType } from "@/lib/schemas/platform";
import { cn, timeAgoUz } from "@/lib/utils";

const SW = 1.75;
const LAVENDER = "border-[#E4DAF6] bg-gradient-to-br from-[#F1EBFC] to-[#FBF9F5]";
const TYPE_TONE: Partial<Record<OfferType, string>> = { freelance: "bg-terracotta-soft text-terracotta-2", internship: "bg-sage-soft text-sage-2", contest: "bg-violet-soft text-violet-2" };
const MONTHS = ["YAN", "FEV", "MAR", "APR", "MAY", "IYN", "IYL", "AVG", "SEN", "OKT", "NOY", "DEK"];
const WEEKDAYS = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
const MONTHS_LONG = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

const today = (d = new Date()) => `${WEEKDAYS[d.getDay()]}, ${d.getDate()}-${MONTHS_LONG[d.getMonth()]}`;

export function HomePage() {
  return <PageData name="home">{(d) => (d.kind === "business" ? <BusinessView d={d} /> : <DesignerView d={d} />)}</PageData>;
}

// ------------------------------------------------------------------ shared bits

function Card({ title, sub, href, linkLabel = "Hammasi", badge, className, children, ...rest }: { title?: ReactNode; sub?: ReactNode; href?: string; linkLabel?: string; badge?: ReactNode; className?: string; children: ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <section className={cn("rounded-[20px] border border-line bg-white p-5 shadow-[0_1px_2px_#0000000a] md:px-[22px]", className)} {...rest}>
      {title ? (
        <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <h2 className="serif text-[21px] leading-tight">{title}</h2>
          {badge}
          {sub ? <span className="text-[12.5px] text-grey-2">{sub}</span> : null}
          {href ? (
            <Link href={href} className="ml-auto inline-flex items-center gap-1 text-[12.5px] font-bold text-violet hover:text-violet-2">
              {linkLabel} <ArrowRight className="size-3.5" strokeWidth={SW} aria-hidden />
            </Link>
          ) : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

const AiTag = ({ children = "AI tanladi" }: { children?: ReactNode }) => (
  <span className="inline-flex items-center gap-1 rounded-[7px] bg-violet-soft px-2 py-[3px] text-[11px] font-extrabold text-violet">
    <Spark className="size-3" spin={false} /> {children}
  </span>
);

function Hello({ title, name, text, actions }: { title: string; name: string; text: ReactNode; actions: ReactNode }) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-5 pt-1">
      <div>
        <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-grey-2">{today()}</span>
        <h1 className="mt-1.5 text-[clamp(30px,4vw,42px)] leading-[1.1]">
          {title}, <em>{name}</em>
        </h1>
        <p className="mt-2 text-[15px] text-grey-1 [&_b]:text-ink">{text}</p>
      </div>
      <div className="flex flex-wrap gap-2.5">{actions}</div>
    </section>
  );
}

function FairRow({ fair, line }: { fair: { slug: string; title: string; starts_at: string | null }; line: ReactNode }) {
  const d = fair.starts_at ? new Date(fair.starts_at) : null;
  return (
    <Link href={`/yarmarka/${fair.slug}`} className="mt-3.5 flex items-center gap-3 rounded-[14px] border border-[#ECE6F7] bg-white p-2.5 pr-3 hover:border-violet-line">
      <span className="grid h-[52px] w-12 shrink-0 place-content-center rounded-[10px] border border-line bg-ivory text-center text-[10px] font-extrabold tracking-[0.08em] text-terracotta">
        <b className="serif text-[21px] leading-none tracking-normal text-ink">{d ? String(d.getDate()).padStart(2, "0") : "—"}</b>
        {d ? MONTHS[d.getMonth()] : ""}
      </span>
      <span className="min-w-0">
        <b className="block truncate text-[13.5px]">{fair.title}</b>
        <span className="flex items-center gap-1 text-[12px] text-grey-1">{line}</span>
      </span>
    </Link>
  );
}

// ------------------------------------------------------------------ designer

function DesignerView({ d }: { d: DesignerHome }) {
  const showNew = useNewProject((s) => s.show);
  const router = useAppRouter();
  const portfolio = `/d/${d.handle}?tab=ishlar`;
  const application = d.application;
  const unreadHref = d.unread.single ? `/xabarlar/${d.unread.single.id}` : "/xabarlar?filtr=oqilmagan";

  async function acknowledgeApplication(id: string) {
    try {
      const result = await apiFetch("/api/notifications/read", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: [id] }),
        keepalive: true,
      });
      if (result.ok) router.refresh();
    } catch {
      // The offer link still works if the notification cannot be acknowledged.
    }
  }

  return (
    <div data-testid="home-designer" className="page-rise mx-auto w-full max-w-[1280px] space-y-6 pb-8 pt-3 md:space-y-8">
      <header className="flex flex-wrap items-center justify-between gap-4 md:pb-3 md:pt-4">
        <div>
          <h1 className="serif text-[clamp(26px,4vw,44px)] font-bold leading-tight">Xush kelibsiz, {d.firstName}</h1>
          <p className="mt-2 text-[14px] text-grey-1 sm:text-[15px]">Ishlaringiz, xabarlaringiz va arizalaringiz.</p>
        </div>
        <div className="flex w-full gap-3 sm:w-auto">
          <Link href="/profil/ishlar?usul=qolda" className={buttonVariants({ variant: "primary", size: "md", className: "flex-1 whitespace-nowrap" })}>
            <Upload className="size-4" strokeWidth={SW} aria-hidden /> Ish yuklash
          </Link>
          <button type="button" onClick={() => showNew()} className={buttonVariants({ variant: "secondary", size: "md", className: "flex-1 whitespace-nowrap" })}>
            <PenLine className="size-4" strokeWidth={SW} aria-hidden /> Yangi eskiz
          </button>
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card data-testid="home-draft" className="grid min-h-[204px] grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-center gap-4 p-3 sm:min-h-[260px] sm:gap-7 sm:p-4">
          {d.draft?.cover_url ? (
            <Media src={d.draft.cover_url} alt="" className="min-h-[164px] self-stretch rounded-xl bg-ivory sm:min-h-[226px]" imgClassName="object-contain" sizes="(max-width: 768px) 40vw, 320px" />
          ) : (
            <div className="grid min-h-[164px] self-stretch place-items-center rounded-xl bg-violet-soft/45 sm:min-h-[226px]" aria-hidden>
              <span className="grid size-12 place-items-center rounded-full bg-violet-soft text-violet-2"><PenLine className="size-5" strokeWidth={SW} /></span>
            </div>
          )}
          <div className="min-w-0 py-2">
            {d.draft ? (
              <>
                <span className="inline-block rounded-lg bg-violet-soft px-2 py-1 text-[11px] font-bold text-violet-2">Oxirgi qoralama</span>
                <h2 className="serif mt-3 break-words text-[20px] leading-tight sm:text-[28px]">{d.draft.title}</h2>
                <p className="mt-2 text-[13px] text-grey-1">Tahrirlangan: {timeAgoUz(d.draft.updated_at)}</p>
                <Link href={`/studio/${d.draft.id}`} className={buttonVariants({ variant: "primary", size: "md", className: "mt-4" })}>Davom etish</Link>
              </>
            ) : (
              <>
                <h2 className="serif text-[18px] leading-tight sm:text-[26px]">Hali qoralama yo&apos;q</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-grey-1 sm:text-[14px]">Studio&apos;da saqlagan eskizlaringiz shu yerda chiqadi.</p>
              </>
            )}
          </div>
        </Card>

        <Card title="Yangiliklar">
          <div className="divide-y divide-line">
            <ActivityRow
              icon={<MessageCircle className="size-4" strokeWidth={SW} aria-hidden />}
              title={d.unread.count ? `${d.unread.count} ta o'qilmagan xabar` : "Yangi xabar yo'q"}
              detail={d.unread.single?.title ?? "O'qilmagan suhbatlarni ochish"}
              href={d.unread.count ? unreadHref : undefined}
            />
            <ActivityRow
              icon={<ClipboardList className="size-4" strokeWidth={SW} aria-hidden />}
              title={application ? "Arizada yangilik" : "Arizalarda yangilik yo'q"}
              detail={application ? `${application.title} · ${application.stage}` : undefined}
              href={application ? `/takliflar/${application.offerId}#my-application` : undefined}
              onClick={application ? () => void acknowledgeApplication(application.id) : undefined}
            />
          </div>
        </Card>
      </div>

      <Link href={portfolio} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 md:hidden">
        <span><b className="serif block text-[21px]">Portfolio</b><span className="mt-1 block text-[13px] text-grey-1">{d.published.length ? "Nashr etilgan ishlar" : "Portfolio hali bo‘sh"}</span></span>
        <ArrowRight className="size-4 shrink-0 text-violet-2" strokeWidth={SW} aria-hidden />
      </Link>
      <section aria-labelledby="home-portfolio" className="hidden space-y-4 md:block">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="home-portfolio" className="serif text-[23px] sm:text-[27px]">Portfolio</h2>
          <Link href={portfolio} className="inline-flex items-center gap-1 text-[13px] font-bold text-violet-2">
            Portfolioni ochish <ArrowRight className="size-4" strokeWidth={SW} aria-hidden />
          </Link>
        </div>
        {d.published.length ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {d.published.map((work) => (
              <Link key={work.id} href={`/w/${work.slug}`} className="lift block overflow-hidden rounded-2xl border border-line bg-white p-2.5">
                <Media src={work.cover_url} alt="" className="aspect-[16/9] rounded-xl bg-ivory" imgClassName="object-contain" sizes="(max-width: 640px) 90vw, 30vw" />
                <span className="block p-2">
                  <b className="block truncate text-[15px]">{work.title}</b>
                  <span className="text-[12px] text-grey-1">Nashr etilgan</span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState title="Portfolio hali bo‘sh" text="Nashr etilgan ishlaringiz shu yerda ko‘rinadi." className="bg-white" />
        )}
      </section>
    </div>
  );
}

function ActivityRow({ icon, title, detail, href, onClick }: { icon: ReactNode; title: string; detail?: string; href?: string; onClick?: () => void }) {
  const layout = "flex items-center gap-3 rounded-lg py-3.5";
  const contents = (
    <>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-violet-soft text-violet-2">{icon}</span>
      <span className="min-w-0 flex-1">
        <b className="block text-[14px]">{title}</b>
        {detail && href ? <span className="block truncate text-[13px] text-violet-2">{detail}</span> : null}
      </span>
      {href ? <ArrowRight className="size-4 shrink-0 text-violet-2" strokeWidth={SW} aria-hidden /> : null}
    </>
  );
  return href
    ? <Link href={href} onClick={onClick} className={cn(layout, "hover:bg-ivory/70")}>{contents}</Link>
    : <div className={layout}>{contents}</div>;
}

// ------------------------------------------------------------------ business

const STAGE_COLORS = ["bg-violet", "bg-[#BCA6F2]", "bg-sage", "bg-terracotta"];
const STAGE_LABELS = ["Yangi", "Ko'rib chiqildi", "Suhbat", "Tanlandi"];

function BusinessView({ d }: { d: BusinessHome }) {
  if (!d.org)
    return (
      <div className="mx-auto w-full max-w-[640px] py-16">
        <EmptyState title="Kompaniya sahifangizni yarating" text="Takliflar e'lon qilish va dizaynerlarni topish uchun avval tashkilotni qo'shing." action={<Link href="/tashkilot/yangi" className={buttonVariants({ variant: "dark", size: "md" })}>Tashkilot qo&apos;shish</Link>} />
      </div>
    );
  const k = d.kpis;
  const kpis = [
    { icon: Building2, label: "Faol takliflar", value: k.active, sub: k.closingSoon ? `${k.closingSoon} tasi 3 kunda yopiladi` : "muddatlar yaqin emas", href: "/takliflar" },
    { icon: Users, label: "Yangi javoblar", value: k.fresh, sub: k.freshDay ? `+${k.freshDay} oxirgi kunda` : "ko'rib chiqilmagan", href: "/takliflar", hi: true },
    { icon: Calendar, label: "Suhbatlar", value: k.interviews, sub: k.unread ? `${k.unread} ta o'qilmagan xabar` : "barchasi o'qilgan", href: "/xabarlar" },
    { icon: Check, label: "Ishga olingan", value: k.selected, sub: `bu oy ${k.selectedMonth} ta`, href: "/takliflar" },
  ];
  return (
    <div className="page-rise mx-auto flex w-full max-w-[1280px] flex-col gap-5 py-2 pb-8" data-testid="home-business">
      <Hello
        title="Xush kelibsiz"
        name={d.org.name}
        text={k.fresh ? <>Takliflaringizga <b>{k.fresh} ta yangi javob</b> keldi{d.recommended.length ? <>, AI yana <b>{d.recommended.length} ta mos dizayner</b> topdi</> : null}.</> : <>Yangi javoblar hozircha yo&apos;q. Katalogdan mos dizaynerlarni qidirib ko&apos;ring.</>}
        actions={
          <>
            <Link href="/katalog" className={buttonVariants({ variant: "secondary", size: "md" })}><LayoutGrid className="size-4" strokeWidth={SW} aria-hidden /> Katalogda izlash</Link>
            <Link href="/takliflar/yangi?tur=contest" className={buttonVariants({ variant: "secondary", size: "md" })}><Trophy className="size-4" strokeWidth={SW} aria-hidden /> Tanlov e&apos;lon qilish</Link>
            <Link href="/takliflar/yangi" className={buttonVariants({ variant: "ai", size: "md" })}><Spark className="size-4" spin={false} /> AI bilan taklif yozish</Link>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((x) => (
          <Link key={x.label} href={x.href} className={cn("lift rounded-[18px] border px-[18px] py-4", x.hi ? LAVENDER : "border-line bg-white")}>
            <span className={cn("flex items-center gap-1.5 text-[12.5px] font-semibold", x.hi ? "text-violet-2" : "text-grey-1")}><x.icon className="size-4" strokeWidth={SW} aria-hidden /> {x.label}</span>
            <b className="serif mt-1 block text-[34px] leading-tight">{x.value}</b>
            <em className={cn("text-[12px] not-italic", x.hi ? "text-violet" : "text-grey-2")}>{x.sub}</em>
          </Link>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card
          title="Faol takliflaringiz"
          badge={<span className="hidden items-center gap-1.5 text-[11px] text-grey-2 md:flex">{STAGE_LABELS.map((l, i) => <span key={l} className="inline-flex items-center gap-1"><i className={cn("ml-1.5 size-[9px] rounded-[3px]", STAGE_COLORS[i])} />{l}</span>)}</span>}
          href="/takliflar"
          linkLabel="Barchasi"
        >
          {d.offers.length ? (
            <div className="flex flex-col">
              {d.offers.map((o, idx) => {
                const total = o.stages.reduce((s, n) => s + n, 0);
                return (
                  <div key={o.id} className={cn("grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[1.5fr_1.3fr_70px_80px_auto]", idx && "border-t border-line")}>
                    <div className="min-w-0"><b className="block truncate text-[14.5px]">{o.title}</b><span className={cn("mt-1 inline-block rounded-md px-[7px] py-0.5 text-[10.5px] font-extrabold", TYPE_TONE[o.type as OfferType] ?? "bg-ivory-2 text-grey-1")}>{OFFER_TYPE_UZ[o.type as OfferType]}</span></div>
                    <div className="col-span-2 flex h-2.5 gap-[3px] sm:col-span-1" title={STAGE_LABELS.map((l, i) => `${l}: ${o.stages[i]}`).join(", ")}>
                      {total ? o.stages.map((n, i) => (n ? <i key={i} className={cn("rounded", STAGE_COLORS[i])} style={{ flex: n }} /> : null)) : <i className="flex-1 rounded bg-ivory-2" />}
                    </div>
                    <span><b className="serif text-xl">{o.fresh}</b> <span className="text-[11px] font-semibold text-grey-2">yangi</span></span>
                    <span className="flex items-center gap-1 text-[12px] text-grey-1">{o.days_left != null ? <><Clock className="size-3.5" strokeWidth={SW} aria-hidden /> {o.days_left} kun</> : "—"}</span>
                    <Link href={`/takliflar/${o.id}`} className={buttonVariants({ variant: "secondary", size: "sm" })}>Ko&apos;rish</Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState title="Faol taklif yo'q" text="Kimni qidirayotganingizni oddiy so'z bilan yozing: AI uni brief'ga aylantiradi va mos dizaynerlarni topadi." action={<Link href="/takliflar/yangi" className={buttonVariants({ variant: "ai", size: "md" })}><Spark className="size-4" spin={false} /> AI bilan taklif yozish</Link>} />
          )}
          {d.tip ? (
            <p className="mt-3.5 flex items-start gap-1.5 rounded-[10px] border border-[#EDE5FB] bg-[#FAF7FF] px-2.5 py-2 text-[12px] text-grey-1"><Spark className="mt-0.5 size-3.5 shrink-0 text-violet" spin={false} /><span><b className="text-violet-2">AI maslahati:</b> &ldquo;{d.tip.title}&rdquo; taklifiga budjet oralig&apos;ini qo&apos;shsangiz, dizaynerlar tezroq javob beradi.</span></p>
          ) : null}
        </Card>

        <Card title="Siz uchun dizaynerlar" badge={<AiTag>AI</AiTag>}>
          {d.recommended.length ? (
            <div className="flex flex-col">
              {d.recommended.map((r, i) => (
                <Link key={r.handle} href={`/d/${r.handle}`} className={cn("flex items-center gap-3 py-2.5 hover:bg-ivory/60", i && "border-t border-line")}>
                  <Face name={r.name} src={r.avatar_url} size={42} />
                  <span className="min-w-0 flex-1">
                    <b className="block truncate text-[13.5px]">{r.name}</b>
                    <span className="block truncate text-[11.5px] text-grey-2">{[r.city, r.open ? "Ishga tayyor" : null].filter(Boolean).join(" · ") || r.offer}</span>
                    {r.why ? <span className="mt-0.5 flex items-start gap-1 text-[11.5px] text-violet-2"><Spark className="mt-0.5 size-3 shrink-0" spin={false} /><span className="line-clamp-2">{r.why}</span></span> : null}
                  </span>
                  <b className="serif shrink-0 text-xl text-violet">{Math.round(r.score)}%</b>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-grey-1">Taklif e&apos;lon qilganingizdan so&apos;ng AI mos dizaynerlarni shu yerda ko&apos;rsatadi.</p>
          )}
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card title="Yangi javoblar" sub="Ishlari bilan birga" href="/takliflar" linkLabel={`Hammasi (${k.fresh})`}>
          {d.responses.length ? (
            <div className="grid gap-3.5 sm:grid-cols-3">
              {d.responses.map((r) => (
                <div key={r.id} className="min-w-0 rounded-2xl border border-line p-3">
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <Face name={r.designer?.name ?? "?"} src={r.designer?.avatar_url} size={36} />
                    <span className="min-w-0"><b className="block truncate text-[13.5px]">{r.designer?.name}</b><span className="block truncate text-[11.5px] text-grey-2">{r.offer} · {timeAgoUz(r.created_at)}</span></span>
                  </div>
                  <div className="grid h-[110px] grid-cols-3 gap-[5px]">
                    {[0, 1, 2].map((i) => <Media key={i} src={r.works[i]?.cover_url ?? null} alt={r.works[i]?.title ?? ""} className="h-full rounded-[9px]" sizes="120px" />)}
                  </div>
                  <Link href={`/takliflar/${r.offer_id}`} className={cn(buttonVariants({ variant: "dark", size: "sm" }), "mt-2.5 w-full")}>Javobni ko&apos;rish</Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[13px] text-grey-1">Ko&apos;rib chiqilmagan javoblar yo&apos;q.</p>
          )}
        </Card>

        <Card title="Yarmarka va tanlovlar" className={LAVENDER}>
          {d.fair ? <FairRow fair={d.fair} line={<><MapPin className="size-3" strokeWidth={SW} aria-hidden /> {d.fair.registered ? "Stendingiz ro'yxatda" : "Hali ro'yxatdan o'tmagansiz"}</>} /> : null}
          {d.contests.map((c) => (
            <Link key={c.id} href={`/hamjamiyat/tanlovlar/${c.id}`} className="mt-3 flex items-center gap-3 rounded-[14px] border border-[#ECE6F7] bg-white p-3 hover:border-violet-line">
              <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-violet-soft text-violet"><Trophy className="size-[18px]" strokeWidth={SW} aria-hidden /></span>
              <span className="min-w-0"><b className="block truncate text-[13.5px]">{c.title}</b><span className="text-[12px] text-grey-1">{c.entries} ishtirokchi</span></span>
            </Link>
          ))}
          {!d.fair && !d.contests.length ? <p className="text-[13px] text-grey-1">Yaqin yarmarka yoki tanlovingiz yo&apos;q.</p> : null}
          {d.fair?.designers ? <p className="mt-4 flex items-start gap-2 rounded-[10px] border border-[#E4DAF6] bg-white px-3 py-2 text-[12px] text-violet-2"><Spark className="mt-0.5 size-3.5 shrink-0" spin={false} /> Yarmarkada {d.fair.designers} ta dizayner qatnashadi. Uchrashuv vaqtlarini oldindan belgilang.</p> : null}
        </Card>
      </div>
    </div>
  );
}
