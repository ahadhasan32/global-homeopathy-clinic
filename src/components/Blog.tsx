"use client";

import Image from "next/image";
import Link from "next/link";
import { BookingProvider } from "./BookingContext";
import Header from "./Header";
import { LangProvider, useLang } from "./LangProvider";
import { FloatingCall, Footer } from "./Sections";

export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  image_url: string | null;
  created_at: string;
};

export function BlogShell({ children }: { children: React.ReactNode }) {
  return (
    <LangProvider>
      <BookingProvider>
        <Header />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
        <FloatingCall />
      </BookingProvider>
    </LangProvider>
  );
}

function PostDate({ iso }: { iso: string }) {
  const { lang } = useLang();
  return (
    <time dateTime={iso} className="text-[0.95rem] text-muted">
      {new Date(iso).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dhaka" })}
    </time>
  );
}

/** posts is null when the database could not be read. */
export function BlogList({ posts }: { posts: PostCard[] | null }) {
  const { t } = useLang();
  return (
    <>
      <div className="hero-bg py-14 text-white sm:py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <h1 className="hd text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-tight">{t.blogTitle}</h1>
          <p className="mt-2 max-w-[60ch] text-[#C5D3EA]">{t.blogSub}</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        {!posts?.length ? (
          <p className="text-lg text-muted">{posts ? t.blogEmpty : t.blogError}</p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-3 text-ink hover:text-ink">
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-[20px] bg-sky">
                    {p.image_url ? (
                      <Image src={p.image_url} alt="" fill unoptimized className="object-cover" />
                    ) : (
                      <Image src="/images/ghc-logo.png" alt="" width={84} height={84} className="absolute inset-0 m-auto" />
                    )}
                  </span>
                  <PostDate iso={p.created_at} />
                  <span className="hd break-words text-[1.35rem] font-bold leading-snug text-navy group-hover:underline">{p.title}</span>
                  <span className="break-words text-[1rem] text-muted">{p.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

/** **bold** and web links inside a line. Everything else stays plain text. */
function inline(s: string) {
  return s.split(/(\*\*[^*\n]+\*\*|https?:\/\/[^\s<>()]+[^\s<>().,;:!?।'"])/g).map((part, i) => {
    if (/^\*\*[^*\n]+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(part))
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="break-all font-semibold text-brand underline">
          {part}
        </a>
      );
    return part;
  });
}

/** Turns pasted text into paragraphs, headings ("## ") and lists ("- "). */
export function PostBody({ body }: { body: string }) {
  const out: React.ReactNode[] = [];
  let para: string[] = [];
  let list: string[] = [];
  const flush = () => {
    if (para.length) out.push(<p key={out.length} className="whitespace-pre-line">{inline(para.join("\n"))}</p>);
    if (list.length)
      out.push(
        <ul key={out.length} className="flex list-disc flex-col gap-1.5 pl-6 marker:text-marigold">
          {list.map((l, i) => <li key={i}>{inline(l)}</li>)}
        </ul>,
      );
    para = [];
    list = [];
  };
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    const h = line.match(/^#{1,4}\s+(.+)$/);
    const li = line.match(/^[-*•]\s+(.+)$/);
    if (h) {
      flush();
      out.push(<h2 key={out.length} className="hd mt-4 text-[1.5rem] font-bold leading-snug text-navy">{inline(h[1])}</h2>);
    } else if (li) {
      if (para.length) flush();
      list.push(li[1]);
    } else if (!line) flush();
    else {
      if (list.length) flush();
      para.push(line);
    }
  }
  flush();
  return <div className="flex flex-col gap-5 break-words text-[1.15rem] leading-[1.85]">{out}</div>;
}

type FullPost = { title: string; body: string; image_url: string | null; image_w: number | null; image_h: number | null; created_at: string };

export function BlogPost({ post }: { post: FullPost }) {
  const { t } = useLang();
  return (
    <article className="mx-auto flex max-w-[760px] flex-col gap-6 px-6 py-12">
      <Link href="/blog" className="self-start font-semibold text-brand hover:underline">{t.blogAll}</Link>
      <header className="flex flex-col gap-3">
        <h1 className="hd break-words text-[clamp(1.9rem,4.5vw,2.9rem)] font-extrabold leading-[1.2] text-navy">{post.title}</h1>
        <span className="flex flex-wrap gap-x-4 text-muted">
          <span className="text-[0.95rem] font-semibold text-ink">{t.drName}</span>
          <PostDate iso={post.created_at} />
        </span>
      </header>
      {post.image_url && (
        <Image src={post.image_url} alt="" width={post.image_w ?? 1600} height={post.image_h ?? 1000} unoptimized priority className="h-auto w-full rounded-[20px]" />
      )}
      <PostBody body={post.body} />
      <aside className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-marigold-soft px-6 py-6">
        <span className="hd text-[1.25rem] font-bold">{t.blogCta}</span>
        {/* A full page load, so the home page scrolls to the booking form. */}
        <a href={`/${"#book"}`} className="liftb inline-flex min-h-12 items-center rounded-full bg-navy px-6 font-bold text-white hover:text-white">{t.bookNow}</a>
      </aside>
    </article>
  );
}
