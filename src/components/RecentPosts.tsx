"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PostLink, type PostCard } from "./Blog";
import { useLang } from "./LangProvider";

const SPEED = 28; // pixels per second

/** Newest blog posts, drifting slowly sideways. Visitors can also swipe, or pause it. */
export default function RecentPosts({ posts }: { posts: PostCard[] }) {
  const { t } = useLang();
  const box = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLUListElement>(null);
  const [slides, setSlides] = useState(false);
  const [paused, setPaused] = useState(false);

  // Slide only when the cards do not all fit, and never for people who turned motion off.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const check = () => {
      if (box.current && first.current) setSlides(!motion.matches && first.current.offsetWidth > box.current.clientWidth + 40);
    };
    const ro = new ResizeObserver(check);
    if (box.current) ro.observe(box.current);
    motion.addEventListener("change", check);
    return () => {
      ro.disconnect();
      motion.removeEventListener("change", check);
    };
  }, []);

  useEffect(() => {
    const el = box.current;
    if (!el || !slides || paused) return;
    let frame = 0;
    let last = 0;
    let pos = el.scrollLeft;
    let holdUntil = 0;
    let hover = false;
    const hold = () => (holdUntil = performance.now() + 3000);
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hover = true;
    };
    const leave = () => (hover = false);
    const step = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      if (hover || now < holdUntil || el.matches(":focus-within")) pos = el.scrollLeft;
      else {
        // The list is shown twice, so jumping back by one list width is invisible.
        const width = first.current?.offsetWidth ?? 0;
        pos += (SPEED * dt) / 1000;
        if (width && pos >= width) pos -= width;
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame((now) => {
      last = now;
      step(now);
    });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", hold);
    el.addEventListener("touchmove", hold, { passive: true });
    el.addEventListener("wheel", hold, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", hold);
      el.removeEventListener("touchmove", hold);
      el.removeEventListener("wheel", hold);
    };
  }, [slides, paused]);

  if (!posts.length) return null;

  const cards = (copy: boolean) => (
    <ul ref={copy ? undefined : first} aria-hidden={copy || undefined} inert={copy} className="flex flex-none gap-6 pr-6">
      {posts.map((p) => (
        <li key={p.slug} className="w-[270px] flex-none sm:w-[330px]">
          <PostLink post={p} />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="recent-title" className="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 pb-6 pt-6 md:px-6 md:pt-10">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 id="recent-title" className="hd text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight">
          {t.recentTitle}
        </h2>
        <span className="flex items-center gap-5">
          {slides && (
            <button type="button" onClick={() => setPaused((p) => !p)} className="min-h-11 font-semibold text-muted hover:text-ink">
              {paused ? t.slidePlay : t.slidePause}
            </button>
          )}
          <Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-brand hover:underline">
            {t.blogAll}
          </Link>
        </span>
      </div>
      <div ref={box} className="flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cards(false)}
        {slides && cards(true)}
      </div>
    </section>
  );
}
