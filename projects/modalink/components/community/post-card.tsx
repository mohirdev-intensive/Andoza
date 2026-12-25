"use client";
import { apiFetch , siteUrl } from "@/lib/api-client";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Link2, MessageCircle, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/misc";
import { toast } from "@/components/ui/toast";
import type { PostDTO } from "@/lib/community";
import { Media } from "@/components/ui/ml";
import { cn, timeAgoUz } from "@/lib/utils";

/** Spec §8 PollPost: "Qaysi biri yaxshiroq?" with option images and live percentages. */
export function PollPost({ post, signedIn }: { post: PostDTO; signedIn: boolean }) {
  const [poll, setPoll] = useState(post.poll!);
  const [mine, setMine] = useState<number | null>(post.my_vote);
  const total = Object.values(poll.votes).reduce((a, b) => a + b, 0);
  async function vote(i: number) {
    if (!signedIn) return toast.info("Ovoz berish uchun kiring.");
    const res = await apiFetch(`/api/posts/${post.id}/poll-vote`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ option_idx: i }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return toast.error(data.error?.message_uz ?? "Ovoz berilmadi");
    setPoll(data.poll);
    setMine(i);
  }
  const textOnly = poll.options.every((_, i) => !post.poll_images[i]);
  if (textOnly)
    return (
      <div className="mt-3 space-y-2" role="group" aria-label="So'rovnoma" data-testid="poll">
        {poll.options.map((o, i) => {
          const n = poll.votes[i] ?? 0;
          const pct = total ? Math.round((n / total) * 100) : 0;
          return (
            <button key={i} type="button" onClick={() => vote(i)} aria-pressed={mine === i} className={cn("relative flex h-11 w-full items-center justify-between overflow-hidden rounded-[11px] border px-3.5 text-left text-[13.5px] transition-colors", mine === i ? "border-violet" : "border-line hover:border-line-2")}>
              {mine != null && <span className={cn("bar-grow absolute inset-y-0 left-0", mine === i ? "bg-violet-soft" : "bg-ivory")} style={{ width: `${pct}%` }} aria-hidden />}
              <span className={cn("relative", mine === i && "font-bold")}>{o.label}</span>
              <span className="relative font-bold" data-testid="poll-pct">{mine != null ? `${pct}%` : ""}</span>
            </button>
          );
        })}
        <p className="text-[12px] text-grey-1">{total} ovoz{mine == null ? " · ovoz bering, natija ko'rinadi" : ""}</p>
      </div>
    );
  return (
    <div className={cn("mt-3 grid gap-2", poll.options.length > 2 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2")} role="group" aria-label="So'rovnoma" data-testid="poll">
      {poll.options.map((o, i) => {
        const n = poll.votes[i] ?? 0;
        const pct = total ? Math.round((n / total) * 100) : 0;
        return (
          <button key={i} type="button" onClick={() => vote(i)} aria-pressed={mine === i} className={cn("pressable overflow-hidden rounded-[12px] border-2 bg-ivory-2 text-left", mine === i ? "border-violet" : "border-transparent")}>
            {post.poll_images[i] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.poll_images[i]!} alt={`Variant ${o.label}`} className="aspect-square w-full object-cover" />
            )}
            <span className="flex items-center justify-between bg-surface px-2 py-1.5 text-footnote">
              <span className="font-semibold">{o.label}</span>
              <span data-testid="poll-pct">{mine != null ? `${pct}%` : "Ovoz berish"}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function PostMedia({ post }: { post: PostDTO }) {
  const [index, setIndex] = useState(0);
  const media = [
    ...post.images.map((src) => ({ src, title: "", href: null })),
    ...post.works.map((work) => ({ src: work.cover_url, title: work.title, href: `/w/${work.slug}` })),
  ];
  if (!media.length) return null;
  const current = Math.min(index, media.length - 1);
  const item = media[current];
  const picture = item.src ? (
    <Media src={item.src} alt={item.title || `Post rasmi ${current + 1}`} className="aspect-[4/3] rounded-button sm:aspect-[936/436]" position="center 25%" sizes="(max-width: 1100px) 100vw, 936px" />
  ) : <span className="flex min-h-11 items-center rounded-button bg-ivory px-4 font-semibold">{item.title}</span>;
  return (
    <div className="relative mt-3" aria-label="Post rasmlari">
      {item.href ? <Link href={item.href} className="block" aria-label={item.title}>{picture}</Link> : picture}
      {media.length > 1 && (
        <>
          <span className="pointer-events-none absolute right-3 top-3 rounded-pill bg-obsidian/80 px-3 py-1 text-footnote text-white" aria-live="polite">{current + 1} / {media.length}</span>
          {current > 0 && <button type="button" aria-label="Oldingi rasm" className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white shadow-card" onClick={() => setIndex(current - 1)}><ChevronLeft className="size-5" aria-hidden /></button>}
          {current < media.length - 1 && <button type="button" aria-label="Keyingi rasm" className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white shadow-card" onClick={() => setIndex(current + 1)}><ChevronRight className="size-5" aria-hidden /></button>}
        </>
      )}
    </div>
  );
}

/** Spec §8 PostCard: post / seeking partner / WIP poll / news; like, one-level comments, share, write. */
export function PostCard({ post, meId }: { post: PostDTO; meId: string | null }) {
  const router = useRouter();
  const [liked, setLiked] = useState(post.liked);
  const [likes, setLikes] = useState(post.like_count);
  const [comments, setComments] = useState<{ id: string; body_uz: string; author: { full_name: string; handle: string } | null }[] | null>(null);
  const [count, setCount] = useState(post.comment_count);
  const [draft, setDraft] = useState("");

  async function like() {
    if (!meId) return toast.info("Yoqtirish uchun kiring.");
    setLiked(!liked);
    setLikes((n) => n + (liked ? -1 : 1));
    const res = await apiFetch(`/api/posts/${post.id}/like`, { method: "POST" });
    if (res.ok) {
      const d = await res.json();
      setLiked(d.liked);
      setLikes(d.count);
    }
  }
  async function openComments() {
    if (comments) return setComments(null);
    const res = await apiFetch(`/api/posts/${post.id}/comments`);
    setComments(res.ok ? (await res.json()).comments : []);
  }
  async function comment(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    const res = await apiFetch(`/api/posts/${post.id}/comments`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ body_uz: draft }) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) return toast.error(d.error?.message_uz ?? "Izoh qo'shilmadi");
    setComments((c) => [...(c ?? []), d.comment]);
    setCount((n) => n + 1);
    setDraft("");
  }
  async function write() {
    if (!meId) return router.push("/kirish?next=/hamjamiyat");
    const res = await apiFetch("/api/conversations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "direct", to_profile_id: post.author!.id }) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) return toast.error(d.error?.message_uz ?? "Suhbat ochilmadi");
    router.push(`/xabarlar/${d.conversation.id}`);
  }

  return (
    <article className="ml-card min-w-0 p-3 sm:p-4" data-testid="post">
      <header className="flex flex-wrap items-center gap-2 sm:gap-3">
        {post.author && <Avatar name={post.author.full_name} src={post.author.avatar_url} size={40} />}
        <div className="min-w-0 flex-1">
          {post.author && (
            <Link href={`/d/${post.author.handle}`} className="break-words text-[14.5px] font-bold hover:underline">
              {post.author.full_name}
            </Link>
          )}
          <p className="text-footnote text-grey-1">{[post.author?.city, timeAgoUz(post.created_at)].filter(Boolean).join(" · ")}</p>
        </div>
        {post.kind === "seeking_partner" && (
          <span className="inline-flex min-h-7 items-center gap-1 rounded-pill bg-sage-soft px-2.5 text-[12px] font-bold text-sage-2">
            <Users className="size-3.5" strokeWidth={1.75} aria-hidden /> Hamkor izlayapti
          </span>
        )}
        {post.kind === "wip_poll" && <span className="rounded-pill bg-violet-soft px-2.5 py-1 text-[12px] font-bold text-violet-2">So&apos;rovnoma</span>}
        {post.author && post.author.id !== meId && (
          <Button size="sm" variant="secondary" onClick={write}>Yozish</Button>
        )}
      </header>
      <PostMedia post={post} />
      {post.poll && (
        <div className="mt-3">
          <p className="whitespace-pre-wrap break-words text-body">{post.body_uz}</p>
          <PollPost post={post} signedIn={!!meId} />
        </div>
      )}
      <footer className="mt-3 flex flex-wrap items-center gap-1 border-t border-line pt-2">
        <button type="button" onClick={like} aria-pressed={liked} aria-label={liked ? "Yoqtirishni bekor qilish" : "Yoqtirish"} className="pressable inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-footnote hover:bg-ivory">
          <motion.span key={likes} initial={{ scale: 0.97 }} animate={{ scale: 1 }} className="inline-flex items-center gap-1.5">
            <Heart className={cn("size-4", liked ? "fill-terracotta text-terracotta" : "text-terracotta")} strokeWidth={1.75} aria-hidden /> <span className="text-terracotta-2">{likes}</span>
          </motion.span>
        </button>
        <button type="button" onClick={openComments} aria-expanded={!!comments} className="pressable inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-footnote hover:bg-ivory">
          <MessageCircle className="size-4" strokeWidth={1.75} aria-hidden /> {count} izoh
        </button>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard?.writeText(siteUrl(`/hamjamiyat#post-${post.id}`)).catch(() => undefined);
            toast.success("Havola nusxalandi");
          }}
          className="pressable inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-footnote hover:bg-ivory"
        >
          <Link2 className="size-4" strokeWidth={1.75} aria-hidden /> Ulashish
        </button>
      </footer>
      {!post.poll && post.body_uz && <p className="mt-2 whitespace-pre-wrap break-words text-body">{post.body_uz}</p>}
      {comments && (
        <div className="mt-2 space-y-2" data-testid="comments">
          {comments.map((c) => (
            <p key={c.id} className="rounded-[12px] bg-ivory px-3.5 py-2.5 text-[13.5px]">
              <span className="font-semibold">{c.author?.full_name}: </span>
              {c.body_uz}
            </p>
          ))}
          {meId && (
            <form onSubmit={comment} className="flex gap-2">
              <input aria-label="Izoh yozish" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Izoh yozing…" className="h-10 flex-1 rounded-input border border-line bg-white px-3 text-[13.5px] focus:border-violet-line focus:outline-none" />
              <Button type="submit" size="sm" disabled={!draft.trim()}>
                Yuborish
              </Button>
            </form>
          )}
        </div>
      )}
    </article>
  );
}
