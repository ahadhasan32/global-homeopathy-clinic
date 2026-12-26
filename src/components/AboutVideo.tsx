"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { PauseIcon, PlayIcon, ShieldIcon } from "./Icons";
import poster from "@/photos/chamber-work-poster.webp";
import { collegePhoto } from "@/lib/photos";
import { site } from "@/lib/site";

/** The clinic's YouTube intro. Shown instead of the chamber clip once site.youtube.introVideoId is set. */
function IntroVideo({ id }: { id: string }) {
  const { t } = useLang();
  return (
    <div className="relative aspect-video overflow-hidden rounded-[24px] bg-black">
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0`}
        title={t.videoTitle}
        loading="lazy"
        allow="encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}

/** A short silent clip of the doctor at work. It downloads only when it scrolls into view. */
function ChamberClip() {
  const { t } = useLang();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const stopped = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <video
        ref={ref}
        src="/video/chamber-work.mp4"
        poster={poster.src}
        width={1280}
        height={720}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={t.clipCap}
        className="aspect-video h-auto w-full rounded-[24px] bg-navy object-cover"
      />
      <figcaption className="flex items-center justify-between gap-3">
        <span className="text-[0.98rem] text-muted">{t.clipCap}</span>
        <button type="button" onClick={toggle} aria-label={playing ? t.clipPause : t.clipPlay} className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-sky text-navy">
          {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
        </button>
      </figcaption>
    </figure>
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
    <div className="relative flex flex-col overflow-hidden rounded-[24px] border border-line bg-white">
      <div className="flex items-start justify-between gap-4 border-b-2 border-navy px-5 sm:px-7 pb-5 pt-7">
        <span className="flex flex-col leading-snug">
          <span className="hd text-[1.6rem] font-bold text-navy">{t.drName}</span>
          <span className="text-[0.98rem] font-semibold text-muted">{t.degrees}</span>
        </span>
        <span aria-hidden className="-mt-1 font-[Georgia,'Times_New_Roman',serif] text-[3.6rem] font-bold leading-none text-sun-deep">
          ℞
        </span>
      </div>
      <dl className="flex flex-col px-5 sm:px-7 py-2">
        {rows.map((r, i) => (
          <div key={i} className="flex flex-col gap-0.5 border-b border-dashed border-line py-3.5 last:border-0">
            <dt className="text-[0.85rem] font-bold text-brand">{r.k}</dt>
            <dd className="font-semibold leading-snug">{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto grid grid-cols-2 border-t border-line bg-mist">
        <div className="flex min-w-0 flex-col px-5 py-5 leading-tight sm:px-5 sm:px-7">
          <span className="hd text-[clamp(1.45rem,6vw,2rem)] font-extrabold text-navy">{t.yearsNum}</span>
          <span className="text-[0.95rem] text-muted">{t.yearsLbl}</span>
        </div>
        <div className="flex min-w-0 flex-col border-l border-line px-5 py-5 leading-tight sm:px-5 sm:px-7">
          <span className="hd text-[clamp(1.45rem,6vw,2rem)] font-extrabold text-navy">{t.trustNum}</span>
          <span className="text-[0.95rem] text-muted">{t.patientsLbl}</span>
        </div>
      </div>
    </div>
  );
}

export default function AboutVideo() {
  const { t, lang } = useLang();
  const intro = site.youtube.introVideoId;
  return (
    <section id="about" className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-12 md:px-6 md:py-16">
      <h2 className="hd text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight">{intro ? t.aboutTitle : t.meetTitle}</h2>
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start">
        {intro ? <IntroVideo id={intro} /> : <ChamberClip />}
        <RxCard />
      </div>
      <figure className="grid overflow-hidden rounded-[24px] border border-line bg-white md:grid-cols-[1.35fr_1fr]">
        <span className="relative block aspect-[16/10] bg-sky md:aspect-auto md:min-h-[260px]">
          <Image src={collegePhoto.img} alt="" fill placeholder="blur" sizes="(max-width: 767px) 92vw, 680px" className="object-cover" />
        </span>
        <figcaption className="flex flex-col justify-center gap-1 px-5 py-5 leading-snug md:px-8">
          <span className="hd text-[1.2rem] font-bold text-navy md:text-[1.45rem]">{collegePhoto.cap[lang]}</span>
          <span className="text-muted">{t.collegeLine}</span>
        </figcaption>
      </figure>
    </section>
  );
}
