"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { ChevronRight, CloseIcon, EyeIcon, FacebookIcon, PauseIcon, PlayIcon } from "./Icons";
import { Dots, useSlider } from "./Slider";
import { casePhotos, foundationPhotos, gallery, patientPhotos, type CasePhoto, type GalleryGroup, type Photo } from "@/lib/photos";
import { site } from "@/lib/site";

const h2 = "hd text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight";
const wrap = "mx-auto max-w-[1200px] px-5 md:px-6";

/** Patients with the doctor: one row to swipe, then an invitation to leave a review. */
export function Patients() {
  const { t, lang } = useLang();
  const n = patientPhotos.length;
  const { track, index, go } = useSlider(n);
  return (
    <section id="patients" className="py-12 md:py-16">
      <div className={`${wrap} flex items-end justify-between gap-6`}>
        <div className="flex flex-col gap-2">
          <h2 className={h2}>{t.patTitle}</h2>
          <p className="max-w-[52ch] text-muted">{t.patSub}</p>
        </div>
        <span className="hidden flex-none gap-2 md:flex">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(Math.min(n - 1, Math.max(0, index + d)))}
              aria-label={d < 0 ? t.prevPhoto : t.nextPhoto}
              disabled={d < 0 ? index === 0 : index === n - 1}
              className="liftb flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-navy text-navy disabled:opacity-35"
            >
              <ChevronRight size={22} className={d < 0 ? "rotate-180" : ""} />
            </button>
          ))}
        </span>
      </div>
      <div className="mx-auto max-w-[1200px]">
        <ul ref={track} className="snap-row mt-6 flex gap-3.5 scroll-px-5 px-5 md:gap-5 md:scroll-px-6 md:px-6">
          {patientPhotos.map((p, i) => (
            <li key={i} className="w-[84%] max-w-[420px] flex-none snap-start sm:w-[46%] lg:w-[31.5%]">
              <figure className="flex flex-col gap-2">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-sky">
                  <Image src={p.img} alt={`${t.patAlt}, ${p.cap[lang]}`} fill placeholder="blur" sizes="(max-width: 639px) 84vw, 420px" className="object-cover" style={{ objectPosition: p.pos }} />
                </span>
                <figcaption className="text-[0.95rem] text-muted">{p.cap[lang]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-1 flex justify-center md:hidden">
        <Dots count={n} index={index} go={go} label={t.photosLbl} />
      </div>
      <div className={wrap}>
        <div id="reviews" className="mt-6 flex flex-wrap items-center justify-between gap-x-7 gap-y-4 rounded-[24px] bg-sun-soft px-6 py-6 md:mt-9 md:px-8">
          <span className="flex min-w-0 flex-[1_1_260px] flex-col leading-snug">
            <span className="hd text-[1.3rem] font-bold">{t.fbTitle}</span>
            <span className="text-[0.98rem] text-muted">{t.fbSub}</span>
          </span>
          <a href={site.social.facebookReview} target="_blank" rel="noopener noreferrer" className="liftb inline-flex min-h-13 items-center gap-2.5 rounded-full bg-navy px-6 font-bold text-white hover:text-white">
            <FacebookIcon size={20} />
            {t.fbBtn}
          </a>
        </div>
      </div>
    </section>
  );
}

/** One condition photo. The clear photo is only downloaded once the visitor asks to see it. */
function CaseSlide({ p, show, onShow, copy }: { p: CasePhoto; show: boolean; onShow: () => void; copy: boolean }) {
  const { t, lang } = useLang();
  const [ready, setReady] = useState(false);
  const clear = show && ready;
  return (
    <li aria-hidden={copy || undefined} className="w-[64%] max-w-[290px] flex-none snap-start sm:w-[38%] lg:w-[23.6%]">
      <button
        type="button"
        onClick={onShow}
        disabled={show}
        tabIndex={copy ? -1 : undefined}
        aria-label={show ? p.cap[lang] : `${p.cap[lang]}: ${t.caseTap}`}
        className="flex w-full flex-col gap-2 text-left"
      >
        <span className="relative block aspect-square w-full overflow-hidden rounded-[20px] bg-sky">
          <Image src={p.veil} alt="" fill unoptimized className="object-cover" style={{ objectPosition: p.pos }} />
          {show && (
            <Image
              src={p.img}
              alt=""
              fill
              sizes="(max-width: 639px) 64vw, 290px"
              onLoad={() => setReady(true)}
              className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${clear ? "opacity-100" : "opacity-0"}`}
              style={{ objectPosition: p.pos }}
            />
          )}
          {!show && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-[0.98rem] font-bold text-navy">
                <EyeIcon size={20} />
                {t.caseTap}
              </span>
            </span>
          )}
        </span>
        <span className="text-[0.98rem] font-semibold leading-snug text-ink">{p.cap[lang]}</span>
      </button>
    </li>
  );
}

/** Condition photos slide past blurred: some are hard to look at. One tap shows them clearly. */
export function Conditions() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  const n = casePhotos.length;
  const { track, index, go, playing, setPlaying } = useSlider(n, true, { every: 2800, resume: true });
  const reveal = (on: boolean) => {
    setShow(on);
    setPlaying(!on);
  };
  const round = "liftb flex h-12 w-12 flex-none items-center justify-center rounded-full border-[1.5px] border-navy bg-white text-navy";
  return (
    <section id="conditions" className="bg-mist py-12 md:py-16">
      <div className={`${wrap} flex flex-col gap-2`}>
        <h2 className={h2}>{t.caseTitle}</h2>
        <p className="max-w-[60ch] text-muted">{t.caseSub}</p>
      </div>
      <div className="mx-auto max-w-[1200px]">
        <ul ref={track} aria-label={t.caseTitle} className="snap-row mt-6 flex gap-3.5 scroll-px-5 px-5 md:gap-5 md:scroll-px-6 md:px-6">
          {[...casePhotos, ...casePhotos.slice(0, 5)].map((p, i) => (
            <CaseSlide key={i} p={p} show={show} onShow={() => reveal(true)} copy={i >= n} />
          ))}
        </ul>
      </div>
      <div className={`${wrap} mt-5 flex flex-col gap-5`}>
        <div className="flex items-center justify-between gap-3 sm:justify-start">
          <button
            type="button"
            aria-pressed={show}
            onClick={() => reveal(!show)}
            className="liftb inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-navy bg-white px-5 font-bold text-navy"
          >
            <EyeIcon size={20} />
            {show ? t.caseHide : t.caseShow}
          </button>
          <span className="flex gap-2">
            {show ? (
              <>
                <button type="button" onClick={() => go((index + n - 1) % n)} aria-label={t.prevPhoto} className={round}>
                  <ChevronRight size={22} className="rotate-180" />
                </button>
                <button type="button" onClick={() => go(index + 1)} aria-label={t.nextPhoto} className={round}>
                  <ChevronRight size={22} />
                </button>
              </>
            ) : (
              <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t.slidePause : t.slidePlay} className={round}>
                {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
              </button>
            )}
          </span>
        </div>
        <p className="max-w-[70ch] text-[0.95rem] text-muted">{t.caseNote}</p>
      </div>
    </section>
  );
}

/** The doctor's work in his home village: one photo each for the hospital, the orphanage and the library. */
export function Foundation() {
  const { t, lang } = useLang();
  const items = [
    { ...foundationPhotos.hospital, sub: t.fndHospital, big: true },
    { ...foundationPhotos.orphanage, sub: t.fndOrphanage, big: false },
    { ...foundationPhotos.library, sub: t.fndLibrary, big: false },
  ];
  return (
    <section id="foundation" className={`${wrap} flex flex-col gap-6 py-14 md:py-20`}>
      <div className="flex flex-col gap-2">
        <h2 className={h2}>{t.fndTitle}</h2>
        <p className="max-w-[60ch] text-muted">{t.fndSub}</p>
      </div>
      <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 md:grid-cols-[1.2fr_1fr_1fr] md:gap-x-5">
        {items.map((p) => (
          <li key={p.cap.en} className={p.big ? "col-span-2 md:col-span-1" : ""}>
            <figure className="flex flex-col gap-2">
              <span className={`relative block overflow-hidden rounded-[20px] bg-sky md:aspect-auto md:h-[270px] ${p.big ? "aspect-[4/3]" : "aspect-square"}`}>
                <Image src={p.img} alt="" fill placeholder="blur" sizes="(max-width: 767px) 92vw, 420px" className="object-cover" style={{ objectPosition: p.pos }} />
              </span>
              <figcaption className="flex flex-col leading-snug">
                <span className="hd text-[1.12rem] font-bold md:text-[1.25rem]">{p.cap[lang]}</span>
                <span className="text-[0.95rem] text-muted">{p.sub}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Link href="/gallery" className="inline-flex min-h-11 items-center gap-1 self-start font-semibold text-brand hover:underline">
        {t.galAll}
        <ChevronRight size={18} />
      </Link>
    </section>
  );
}

function Lightbox({ list, at, setAt }: { list: Photo[]; at: number; setAt: (i: number | null) => void }) {
  const { t, lang } = useLang();
  const box = useRef<HTMLDialogElement>(null);
  const x0 = useRef<number | null>(null);
  const p = list[at];
  const move = (d: number) => setAt((at + d + list.length) % list.length);

  useEffect(() => {
    const d = box.current;
    if (d && !d.open) {
      d.showModal();
      // Focus the viewer itself, so no focus ring is drawn on the close button
      d.focus();
    }
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  const round = "flex h-12 w-12 flex-none items-center justify-center rounded-full bg-white/15 text-white";
  return (
    <dialog
      ref={box}
      tabIndex={-1}
      onClose={() => setAt(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      aria-label={p.cap[lang]}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#081426] p-0 text-white outline-none"
    >
      {/* Sideways, the buttons float beside the photo so it can use the full height */}
      <div className="relative flex h-full flex-col pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] short:px-[env(safe-area-inset-left)]">
        <div className="flex justify-end p-3 short:absolute short:right-[env(safe-area-inset-right)] short:top-0 short:z-10">
          <button type="button" onClick={() => box.current?.close()} aria-label={t.close} className={round}>
            <CloseIcon size={24} />
          </button>
        </div>
        <div
          className="relative min-h-0 flex-1"
          onTouchStart={(e) => (x0.current = e.touches.length === 1 ? e.touches[0].clientX : null)}
          onTouchEnd={(e) => {
            if (x0.current === null) return;
            const dx = e.changedTouches[0].clientX - x0.current;
            if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
          }}
        >
          <Image key={p.img.src} src={p.img} alt={p.cap[lang]} fill sizes="100vw" className="object-contain" />
        </div>
        <div className="flex items-center justify-between gap-3 p-3 short:justify-center short:px-3 short:py-1.5">
          <button type="button" onClick={() => move(-1)} aria-label={t.prevPhoto} className={`${round} short:absolute short:left-[calc(env(safe-area-inset-left)+0.75rem)] short:top-1/2 short:z-10 short:-translate-y-1/2`}>
            <ChevronRight size={24} className="rotate-180" />
          </button>
          <span className="text-center text-[1rem] font-semibold leading-snug">{p.cap[lang]}</span>
          <button type="button" onClick={() => move(1)} aria-label={t.nextPhoto} className={`${round} short:absolute short:right-[calc(env(safe-area-inset-right)+0.75rem)] short:top-1/2 short:z-10 short:-translate-y-1/2`}>
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </dialog>
  );
}

const GROUPS = Object.keys(gallery) as GalleryGroup[];

export function Gallery() {
  const { t, lang } = useLang();
  const [group, setGroup] = useState<GalleryGroup | "all">("all");
  const [at, setAt] = useState<number | null>(null);
  const list = group === "all" ? GROUPS.flatMap((g) => gallery[g]) : gallery[group];

  return (
    <>
      <div className="hero-bg py-10 text-white md:py-14">
        <div className={wrap}>
          <h1 className="hd text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight">{t.galTitle}</h1>
          <p className="mt-2 max-w-[60ch] text-[#C5D3EA]">{t.galSub}</p>
        </div>
      </div>
      <div className={`${wrap} pb-16 pt-6`}>
        <div role="group" aria-label={t.galTitle} className="flex flex-wrap gap-2">
          {(["all", ...GROUPS] as const).map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`min-h-11 rounded-full border-[1.5px] px-4 text-[1rem] font-semibold ${group === g ? "border-navy bg-navy text-white" : "border-line bg-white text-navy"}`}
            >
              {t.galGroups[g]}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 md:gap-x-5 md:gap-y-7 lg:grid-cols-4">
          {list.map((p, i) => (
            <li key={p.img.src}>
              <button type="button" onClick={() => setAt(i)} className="flex w-full flex-col gap-1.5 text-left">
                <span className="relative block aspect-square w-full overflow-hidden rounded-2xl bg-sky">
                  <Image src={p.img} alt="" fill placeholder="blur" sizes="(max-width: 767px) 46vw, 300px" className="object-cover" style={{ objectPosition: p.pos }} />
                </span>
                <span className="text-[0.95rem] leading-snug text-muted">{p.cap[lang]}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {at !== null && <Lightbox list={list} at={at} setAt={setAt} />}
    </>
  );
}
