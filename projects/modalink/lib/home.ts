import "server-only";
/**
 * Signed-in home dashboard ("Bosh sahifa", docs/bosh-sahifa/TUZILMA.md): what a designer or a
 * business should do today. Built only from existing tables — no new columns.
 */
import { conversationsFor } from "@/lib/chat";
import { getRepo } from "@/lib/data";
import { toWorkCards } from "@/lib/data/dto";
import { STAGE_UZ } from "@/lib/schemas/platform";
import { isPortfolioUpload } from "@/lib/slug";
import type { Application, ApplicationStage, Offer, Profile, Work } from "@/lib/data/types";

const DAY = 86400_000;
const daysLeft = (iso: string | null, now = new Date()) => (iso ? Math.max(0, Math.ceil((new Date(iso).getTime() - now.getTime()) / DAY)) : null);

async function nextFair(now = new Date()) {
  const events = await getRepo().listEvents();
  const upcoming = events.filter((e) => e.starts_at && e.starts_at >= now.toISOString()).sort((a, b) => a.starts_at!.localeCompare(b.starts_at!));
  const e = upcoming[0] ?? null;
  return e ? { slug: e.slug, title: e.title_uz ?? "Yarmarka", starts_at: e.starts_at, venue: e.venue_uz, registration_open: e.registration_open, id: e.id } : null;
}

async function inbox(userId: string) {
  const items = await conversationsFor(userId, ["direct", "offer", "room"]);
  return { unread: items.reduce((s, c) => s + c.unread, 0), items: items.slice(0, 3) };
}

// ---------------------------------------------------------------- designer

export async function designerHome(me: Profile) {
  const repo = getRepo();
  const [works, conversations, notifications, applications] = await Promise.all([
    repo.listWorksByOwner(me.id),
    conversationsFor(me.id),
    repo.listNotifications(me.id, 30, "stage_change"),
    repo.listApplications({ designerId: me.id }),
  ]);

  // Both repositories return owned works ordered by their last update.
  const draft = works.find((work) => work.status === "draft" && !isPortfolioUpload(work));
  const published = works
    .filter((work) => work.status === "published" && work.visibility === "public" && work.slug)
    .sort((a, b) => (b.published_at ?? b.created_at).localeCompare(a.published_at ?? a.created_at))
    .slice(0, 3);
  const cards = await toWorkCards(draft ? [draft, ...published] : published);
  const unread = conversations.filter((item) => item.unread > 0);

  const applicationsByHref = new Map(applications.map((item) => [`/takliflar/${item.offer_id}`, item]));
  const notification = notifications.find((item) => item.href && applicationsByHref.has(item.href));
  const application = notification?.href ? applicationsByHref.get(notification.href) : undefined;
  const offer = application ? await repo.getOffer(application.offer_id) : null;

  return {
    kind: "designer" as const,
    firstName: me.full_name.split(" ")[0],
    handle: me.handle,
    draft: draft ? cards[0] : null,
    published: draft ? cards.slice(1) : cards,
    unread: {
      count: unread.reduce((total, item) => total + item.unread, 0),
      single: unread.length === 1 && unread[0].unread === 1 ? { id: unread[0].id, title: unread[0].title } : null,
    },
    application: notification && application && offer
      ? { id: notification.id, offerId: offer.id, title: offer.title_uz, stage: STAGE_UZ[application.stage] }
      : null,
  };
}

// ---------------------------------------------------------------- business

export async function businessHome(me: Profile) {
  const repo = getRepo();
  const now = new Date();
  const [m] = await repo.listMemberships(me.id);
  const org = m ? await repo.getOrg(m.org_id) : null;
  const firstName = me.full_name.split(" ")[0];
  if (!org) return { kind: "business" as const, firstName, org: null };

  const [offersAll, mail, fair] = await Promise.all([repo.listOffers({ orgId: org.id }), inbox(me.id), nextFair(now)]);
  const active = offersAll.filter((o) => o.status === "open" || o.status === "in_progress");
  const appsBy = new Map<string, Application[]>(await Promise.all(offersAll.map(async (o) => [o.id, await repo.listApplications({ offerId: o.id })] as const)));
  const allApps = [...appsBy.values()].flat();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const yesterday = new Date(now.getTime() - DAY).toISOString();

  const kpis = {
    active: active.length,
    closingSoon: active.filter((o) => (daysLeft(o.submissions_close_at ?? o.deadline, now) ?? 99) <= 3).length,
    fresh: allApps.filter((a) => a.stage === "new").length,
    freshDay: allApps.filter((a) => a.stage === "new" && a.created_at >= yesterday).length,
    interviews: allApps.filter((a) => a.stage === "interview").length,
    unread: mail.unread,
    selected: allApps.filter((a) => a.stage === "selected").length,
    selectedMonth: allApps.filter((a) => a.stage === "selected" && a.created_at >= monthStart).length,
  };

  const offerRows = active.slice(0, 4).map((o) => {
    const a = appsBy.get(o.id) ?? [];
    const st = (s: ApplicationStage) => a.filter((x) => x.stage === s).length;
    return { id: o.id, title: o.title_uz, type: o.type, days_left: daysLeft(o.submissions_close_at ?? o.deadline, now), stages: [st("new"), st("reviewed"), st("interview"), st("selected")], fresh: st("new"), noBudget: o.type !== "contest" && o.budget_uzs == null };
  });
  const tipOffer = offerRows.find((r) => r.noBudget);

  // AI tavsiyasi: best matched designers across active offers who have not applied yet
  const matchRows = (await Promise.all(active.map((o) => repo.listOfferMatches({ offerId: o.id })))).flat();
  const appliedBy = new Set(allApps.map((a) => `${a.offer_id}:${a.designer_id}`));
  const best = new Map<string, (typeof matchRows)[number]>();
  for (const r of matchRows) if (!appliedBy.has(`${r.offer_id}:${r.designer_id}`) && (best.get(r.designer_id)?.score ?? -1) < r.score) best.set(r.designer_id, r);
  const top = [...best.values()].sort((a, b) => b.score - a.score).slice(0, 4);
  const topProfiles = new Map((await repo.listProfiles(top.map((t) => t.designer_id))).map((p) => [p.id, p]));
  const recommended = top.flatMap((t) => {
    const p = topProfiles.get(t.designer_id);
    return p ? [{ handle: p.handle, name: p.full_name, avatar_url: p.avatar_url, city: p.city, open: p.open_to.length > 0, score: t.score, why: t.why_uz, offer: active.find((o) => o.id === t.offer_id)?.title_uz ?? null }] : [];
  });

  // Yangi javoblar with up to 3 attached works
  const freshApps = allApps.filter((a) => a.stage === "new").sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 3);
  const freshProfiles = new Map((await repo.listProfiles(freshApps.map((a) => a.designer_id))).map((p) => [p.id, p]));
  const responses = await Promise.all(
    freshApps.map(async (a) => {
      const works = (await Promise.all(a.work_ids.slice(0, 3).map((id) => repo.getWork(id)))).filter((w): w is Work => !!w);
      const p = freshProfiles.get(a.designer_id);
      return { id: a.id, offer_id: a.offer_id, offer: offersAll.find((o) => o.id === a.offer_id)?.title_uz ?? "", created_at: a.created_at, designer: p ? { name: p.full_name, handle: p.handle, avatar_url: p.avatar_url } : null, works: (await toWorkCards(works)).map((w) => ({ id: w.id, title: w.title, cover_url: w.cover_url })) };
    }),
  );

  const participants = fair ? await repo.listParticipants(fair.id) : [];
  const contests = offersAll.filter((o: Offer) => o.type === "contest" && o.status !== "draft").slice(0, 2).map((o) => ({ id: o.id, title: o.title_uz, entries: appsBy.get(o.id)?.length ?? 0, closes: o.submissions_close_at ?? o.deadline }));

  return {
    kind: "business" as const,
    firstName,
    org: { name: org.name, slug: org.slug, logo_url: org.logo_url },
    kpis,
    offers: offerRows,
    tip: tipOffer ? { title: tipOffer.title, id: tipOffer.id } : null,
    recommended,
    responses,
    fair: fair ? { slug: fair.slug, title: fair.title, starts_at: fair.starts_at, venue: fair.venue, registered: participants.some((p) => p.org_id === org.id), designers: participants.filter((p) => p.role === "designer").length } : null,
    contests,
  };
}

export type DesignerHome = Awaited<ReturnType<typeof designerHome>>;
export type BusinessHome = Awaited<ReturnType<typeof businessHome>>;
