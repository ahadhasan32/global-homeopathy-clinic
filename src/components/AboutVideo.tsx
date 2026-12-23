"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { PlayIcon, ShieldIcon } from "./Icons";
import { site } from "@/lib/site";

/** Intro video: starts muted when it scrolls into view (browsers only allow muted autoplay). */
function IntroVideo() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const id = site.youtube.introVideoId;

  useEffect(() => {
    if (!id || !ref.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [id]);

  if (id && play) {
    return (
      <div ref={ref} className="relative min-h-[400px] overflow-hidden rounded-[28px] bg-black">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&playsinline=1&rel=0&modestbranding=1`}
          title={t.videoTitle}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div ref={ref} className="hero-bg relative flex min-h-[420px] overflow-hidden rounded-[28px] text-white">
      {/* Portrait sits right; on narrow screens it fades behind the text instead of overlapping it */}
      <Image
        src="/images/dr-anwar-h-biswas.webp"
        alt=""
        width={1054}
        height={803}
        sizes="(max-width: 768px) 90vw, 520px"
        className="pointer-events-none absolute bottom-0 right-[-12%] h-auto w-[90%] max-w-[560px] opacity-35 sm:right-[-6%] sm:w-[70%] sm:opacity-100"
      />
      <div className="relative z-[1] flex max-w-[400px] flex-col justify-end gap-3.5 p-8 sm:p-10">
        <span className="hd text-[clamp(1.7rem,3vw,2.2rem)] font-bold leading-snug">{t.videoTitle}</span>
        <span className="text-[1.02rem] text-[#C9D6EA]">{t.videoSub}</span>
        {id ? (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="liftb mt-2 inline-flex min-h-14 items-center gap-3 self-start rounded-full bg-marigold py-0 pl-2 pr-6 font-bold text-indigo"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo text-marigold">
              <PlayIcon />
            </span>
            {t.videoTitle}
          </button>
        ) : (
          <span className="mt-2 inline-flex items-center gap-2 self-start rounded-full border border-white/25 px-4 py-2 text-[0.95rem] font-semibold text-[#DCE6F5]">
            <PlayIcon size={14} className="text-marigold" />
            {t.videoSoon}
          </span>
        )}
      </div>
    </div>
  );
}

/** Credentials laid out like the doctor's prescription pad. */
function RxCard() {
  const { t } = useLang();
  const rows = [
    { k: t.lectLbl, v: t.lectVal },
    { k: <><ShieldIcon size={16} className="mr-1 inline text-leaf" />{t.certified}</>, v: t.regNo },
  ];
  return (
    <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-white">
      <div className="flex items-start justify-between gap-4 border-b-2 border-navy px-7 pb-5 pt-7">
        <span className="flex flex-col leading-snug">
          <span className="hd text-[1.6rem] font-bold text-navy">{t.drName}</span>
          <span className="text-[0.98rem] font-semibold text-muted">{t.degrees}</span>
        </span>
        <span aria-hidden className="-mt-1 font-[Georgia,'Times_New_Roman',serif] text-[3.6rem] font-bold leading-none text-marigold">
          ℞
        </span>
      </div>
      <dl className="flex flex-col px-7 py-2">
        {rows.map((r, i) => (
          <div key={i} className="flex flex-col gap-0.5 border-b border-dashed border-line py-3.5 last:border-0">
            <dt className="text-[0.85rem] font-bold text-brand">{r.k}</dt>
            <dd className="font-semibold leading-snug">{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto grid grid-cols-2 border-t border-line bg-mist">
        <div className="flex min-w-0 flex-col px-5 py-5 leading-tight sm:px-7">
          <span className="hd text-[clamp(1.45rem,6vw,2rem)] font-extrabold text-navy">{t.yearsNum}</span>
          <span className="text-[0.95rem] text-muted">{t.yearsLbl}</span>
        </div>
        <div className="flex min-w-0 flex-col border-l border-line px-5 py-5 leading-tight sm:px-7">
          <span className="hd text-[clamp(1.45rem,6vw,2rem)] font-extrabold text-navy">{t.trustNum}</span>
          <span className="text-[0.95rem] text-muted">{t.patientsLbl}</span>
        </div>
      </div>
    </div>
  );
}

export default function AboutVideo() {
  const { t } = useLang();
  return (
    <section id="about" className="mx-auto flex max-w-[1200px] flex-col gap-7 px-6 pb-12 pt-20">
      <h2 className="hd max-w-[22ch] text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-tight">{t.aboutTitle}</h2>
      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <IntroVideo />
        <RxCard />
      </div>
    </section>
  );
}
