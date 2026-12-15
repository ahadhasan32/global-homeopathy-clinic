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
      <div ref={ref} className="relative min-h-[400px] flex-[2_1_560px] overflow-hidden rounded-3xl bg-black">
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
    <div
      ref={ref}
      className="lift relative min-h-[400px] min-w-0 flex-[2_1_560px] overflow-hidden rounded-3xl text-white"
      style={{ background: "linear-gradient(135deg,#1C365C 0%,#2E5486 100%)" }}
    >
      <div className="pointer-events-none absolute -bottom-52 -right-16 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(125,176,232,0.45)_0%,rgba(125,176,232,0)_70%)]" />
      <Image
        src="/images/dr-anwar-h-biswas.webp"
        alt=""
        width={1054}
        height={803}
        sizes="420px"
        className="absolute bottom-0 right-0 h-[92%] w-auto max-w-[62%] object-contain object-right-bottom"
      />
      <div className="relative flex max-w-[420px] flex-col gap-3.5 p-9">
        <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#D93636] px-3 py-1 text-[0.8rem] font-bold">
          <PlayIcon size={14} />
          YouTube
        </span>
        <span className="hd text-[1.9rem] font-extrabold leading-snug">{t.videoTitle}</span>
        <span className="text-base text-[#D3DEEF]">{t.videoSub}</span>
        {id ? (
          <button
            type="button"
            onClick={() => setPlay(true)}
            className="liftb mt-3 inline-flex min-h-14 items-center gap-3 self-start rounded-full bg-white py-0 pl-2 pr-5 font-bold text-navy"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
              <PlayIcon />
            </span>
            {t.videoTitle}
          </button>
        ) : (
          <span className="mt-3 self-start rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">{t.videoSoon}</span>
        )}
      </div>
    </div>
  );
}

export default function AboutVideo() {
  const { t } = useLang();
  return (
    <section id="about" className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 pb-10 pt-16">
      <div>
        <span className="text-[0.95rem] font-semibold text-brand">{t.aboutEyebrow}</span>
        <h2 className="hd mt-1 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-tight">{t.aboutTitle}</h2>
      </div>
      <div className="flex flex-wrap items-stretch gap-6">
        <IntroVideo />
        <div className="flex flex-[1_1_300px] flex-col gap-3">
          <div className="lift flex items-center gap-3.5 rounded-[18px] bg-gradient-to-br from-brand to-[#4A86CB] px-5 py-5 text-white">
            <ShieldIcon size={34} className="flex-none" />
            <span className="flex flex-col leading-snug">
              <span className="text-lg font-bold">{t.certified}</span>
              <span className="text-sm text-[#E1ECFA]">{t.regNo}</span>
            </span>
          </div>
          <div className="lift flex flex-col rounded-[18px] bg-mist px-5 py-4 leading-snug">
            <span className="hd text-xl font-bold text-navy">{t.drName}</span>
            <span className="text-[0.95rem] font-semibold text-muted">{t.degrees}</span>
          </div>
          <div className="lift flex flex-col rounded-[18px] bg-mist px-5 py-4 leading-snug">
            <span className="text-[0.8rem] font-semibold text-brand">{t.lectLbl}</span>
            <span className="font-semibold">{t.lectVal}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="lift flex flex-col rounded-[18px] bg-mist px-4 py-4 leading-tight">
              <span className="hd text-2xl font-extrabold text-navy">{t.yearsNum}</span>
              <span className="text-sm text-muted">{t.yearsLbl}</span>
            </div>
            <div className="lift flex flex-col rounded-[18px] bg-mist px-4 py-4 leading-tight">
              <span className="hd text-2xl font-extrabold text-navy">{t.trustNum}</span>
              <span className="text-sm text-muted">{t.patientsLbl}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
