"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Post } from "@/lib/blog";

const ERR: Record<string, string> = {
  title: "শিরোনাম ৩ থেকে ২০০ অক্ষরের মধ্যে লিখুন।",
  body: "লেখা খালি বা খুব বড় (সর্বোচ্চ ৬০,০০০ অক্ষর)।",
  "image-type": "শুধু JPG, PNG বা WebP ছবি দিন।",
  "image-too-big": "ছবিটি খুব বড়।",
  "image-upload": "ছবি আপলোড হয়নি। আবার চেষ্টা করুন।",
  "not-found": "পোস্টটি পাওয়া যায়নি। তালিকা রিফ্রেশ করুন।",
  "not-configured": "ডাটাবেস সংযুক্ত নয়।",
  db: "ডাটাবেসে সমস্যা হয়েছে। আবার চেষ্টা করুন।",
};
const NETWORK = "ইন্টারনেট সংযোগে সমস্যা। আপনার লেখা মুছে যায়নি, আবার চেষ্টা করুন।";

type Picked = { blob: Blob; w: number; h: number; url: string };

/** Shrinks phone photos in the browser so uploads are quick; this also strips location data. */
async function shrink(file: Blob): Promise<Picked> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * k));
  const h = Math.max(1, Math.round(bmp.height * k));
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, w, h);
  g.drawImage(bmp, 0, 0, w, h);
  const blob = await new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("encode"))), "image/jpeg", 0.86));
  return { blob, w, h, url: URL.createObjectURL(blob) };
}

const btn = "min-h-10 rounded-lg border border-line bg-white px-3 font-semibold disabled:opacity-60";

export default function BlogAdmin({ onLoggedOut }: { onLoggedOut: () => void }) {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [editing, setEditing] = useState<Post | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState<Picked | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string; slug?: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  /** Returns the reply, or null after showing the problem. */
  const call = useCallback(
    async (url: string, init?: RequestInit) => {
      try {
        const r = await fetch(url, { cache: "no-store", ...init });
        if (r.status === 401) {
          onLoggedOut();
          return null;
        }
        const data = await r.json().catch(() => ({}));
        if (r.ok) return data;
        setMsg({ ok: false, text: ERR[data.error] ?? `ত্রুটি: ${data.error ?? r.status}` });
      } catch {
        setMsg({ ok: false, text: NETWORK });
      }
      return null;
    },
    [onLoggedOut],
  );

  const load = useCallback(async () => {
    const data = await call("/api/admin/posts");
    if (data) setPosts(data.posts);
  }, [call]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  function reset(p: Post | null) {
    setEditing(p);
    setTitle(p?.title ?? "");
    setBody(p?.body ?? "");
    setImage(null);
    setRemoveImage(false);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function pick(file: Blob | null | undefined) {
    if (!file) return;
    try {
      setImage(await shrink(file));
      setRemoveImage(false);
      setMsg(null);
    } catch {
      setMsg({ ok: false, text: ERR["image-type"] });
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    const f = new FormData();
    if (editing) f.set("id", editing.id);
    f.set("title", title);
    f.set("body", body);
    if (image) {
      f.set("image", image.blob, "image.jpg");
      f.set("imageW", String(image.w));
      f.set("imageH", String(image.h));
    } else if (removeImage) f.set("removeImage", "true");
    const data = await call("/api/admin/posts", { method: editing ? "PATCH" : "POST", body: f });
    setBusy(false);
    if (!data) return;
    const post: Post = data.post;
    setPosts((ps) => (editing ? (ps ?? []).map((p) => (p.id === post.id ? post : p)) : [post, ...(ps ?? [])]));
    setMsg({ ok: true, text: editing ? "পরিবর্তন সংরক্ষণ হয়েছে।" : "পোস্ট প্রকাশিত হয়েছে।", slug: post.published ? post.slug : undefined });
    reset(null);
  }

  async function toggle(p: Post) {
    setBusy(true);
    setMsg(null);
    const f = new FormData();
    f.set("id", p.id);
    f.set("published", String(!p.published));
    const data = await call("/api/admin/posts", { method: "PATCH", body: f });
    setBusy(false);
    if (data) setPosts((ps) => (ps ?? []).map((x) => (x.id === p.id ? data.post : x)));
  }

  async function remove(p: Post) {
    if (!window.confirm(`"${p.title}" মুছে ফেলবেন? এটি আর ফেরত আনা যাবে না।`)) return;
    setBusy(true);
    setMsg(null);
    const data = await call(`/api/admin/posts?id=${encodeURIComponent(p.id)}`, { method: "DELETE" });
    setBusy(false);
    if (!data) return;
    setPosts((ps) => (ps ?? []).filter((x) => x.id !== p.id));
    if (editing?.id === p.id) reset(null);
  }

  const preview = image?.url ?? (removeImage ? null : (editing?.image_url ?? null));

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={save}
        onPaste={(e) => {
          // A copied picture becomes the post image; copied text (even with a picture, as Word sends) pastes as text.
          const file = [...e.clipboardData.files].find((x) => x.type.startsWith("image/"));
          if (file && !e.clipboardData.getData("text/plain")) {
            e.preventDefault();
            pick(file);
          }
        }}
        className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm"
      >
        <h2 className="hd text-xl font-bold text-navy">{editing ? "পোস্ট সম্পাদনা" : "নতুন পোস্ট"}</h2>
        <label className="flex flex-col gap-1.5 font-semibold">
          শিরোনাম
          <input value={title} onChange={(e) => setTitle(e.target.value)} required minLength={3} maxLength={200} className="min-h-12 rounded-lg border-[1.5px] border-line px-3 font-normal" />
        </label>
        <div className="flex flex-col gap-3 rounded-xl border-2 border-dashed border-line bg-mist p-4">
          <label className="flex flex-col gap-1.5 font-semibold">
            ছবি (ঐচ্ছিক)
            <input ref={fileRef} type="file" accept="image/*" onChange={(e) => pick(e.target.files?.[0])} className="text-base font-normal file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-sky file:px-4 file:font-semibold file:text-navy" />
            <span className="text-sm font-normal text-muted">অথবা ছবি কপি করে এই ফর্মে পেস্ট (Ctrl+V) করুন।</span>
          </label>
          {preview && (
            <div className="flex items-end gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="নির্বাচিত ছবি" className="max-h-48 rounded-xl" />
              <button
                type="button"
                className={btn}
                onClick={() => {
                  setImage(null);
                  setRemoveImage(true);
                  if (fileRef.current) fileRef.current.value = "";
                }}
              >
                ছবি সরান
              </button>
            </div>
          )}
        </div>
        <label className="flex flex-col gap-1.5 font-semibold">
          লেখা
          <textarea value={body} onChange={(e) => setBody(e.target.value)} required maxLength={60000} rows={14} className="rounded-lg border-[1.5px] border-line p-3 font-normal leading-relaxed" />
          <span className="text-sm font-normal text-muted">লেখা পেস্ট করুন। উপশিরোনামের আগে ## এবং তালিকার প্রতিটি লাইনের আগে - দিন। **মোটা লেখা** এভাবে লিখুন।</span>
        </label>
        <div className="flex flex-wrap gap-2">
          <button disabled={busy} className="min-h-12 rounded-lg bg-navy px-6 font-bold text-white disabled:opacity-60">
            {busy ? "অপেক্ষা করুন…" : editing ? "পরিবর্তন সংরক্ষণ করুন" : "প্রকাশ করুন"}
          </button>
          {editing && <button type="button" onClick={() => reset(null)} className={btn}>বাতিল</button>}
        </div>
        {msg && (
          <p role="status" className={`font-semibold ${msg.ok ? "text-leaf" : "text-danger"}`}>
            {msg.text} {msg.slug && <a href={`/blog/${msg.slug}`} target="_blank" className="text-brand underline">পোস্ট দেখুন</a>}
          </p>
        )}
      </form>

      <section className="flex flex-col gap-3">
        <h2 className="hd text-xl font-bold text-navy">সব পোস্ট</h2>
        {!posts && !msg && <p>লোড হচ্ছে…</p>}
        {posts?.length === 0 && <p className="text-muted">এখনো কোনো পোস্ট নেই।</p>}
        {posts?.map((p) => (
          <article key={p.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <span className="flex min-w-0 flex-1 basis-64 flex-col leading-snug">
              <span className="break-words font-bold">{p.title}</span>
              <span className="text-sm text-muted">
                {new Date(p.created_at).toLocaleDateString("bn-BD", { timeZone: "Asia/Dhaka", day: "numeric", month: "long", year: "numeric" })}
                {!p.published && <b className="ml-2 text-danger">লুকানো আছে</b>}
              </span>
            </span>
            <span className="flex flex-wrap gap-2 text-sm">
              {p.published && <a href={`/blog/${p.slug}`} target="_blank" className={`${btn} inline-flex items-center`}>দেখুন</a>}
              <button
                disabled={busy}
                className={btn}
                onClick={() => {
                  reset(p);
                  setMsg(null);
                  window.scrollTo({ top: 0 });
                }}
              >
                সম্পাদনা
              </button>
              <button disabled={busy} onClick={() => toggle(p)} className={btn}>{p.published ? "লুকান" : "আবার প্রকাশ করুন"}</button>
              <button disabled={busy} onClick={() => remove(p)} className={`${btn} text-red-700`}>মুছুন</button>
            </span>
          </article>
        ))}
      </section>
    </div>
  );
}
