"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { ChevronRight, EyeIcon, FacebookIcon, PauseIcon, PlayIcon } from "./Icons";
import { Dots, useSlider } from "./Slider";
import { campPhotos, casePhotos, foundationPhotos, patientPhotos, type CasePhoto, type Photo } from "@/lib/photos";
import { site } from "@/lib/site";

const h2 = "hd text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight";
const wrap = "mx-auto max-w-[1200px] px-5 md:px-6";

/** A slideshow that moves by itself. Touching it pauses it for a few seconds; the button stops it. */
export function Slideshow({ photos, label, alt, size = "w-[84%] max-w-[420px] sm:w-[46%] lg:w-[31.5%]", aspect = "aspect-[4/3]" }: { photos: Photo[]; label: string; alt?: string; size?: string; aspect?: string }) {
  const { t, lang } = useLang();
  const n = photos.length;
  const { track, index, go, playing, setPlaying } = useSlider(n, true, { every: 3800, resume: true });
  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} className="mx-auto w-full max-w-[1200px]">
      <ul ref={track} className="snap-row flex gap-3.5 scroll-px-5 px-5 md:gap-5 md:scroll-px-6 md:px-6">
        {[...photos, ...photos.slice(0, 4)].map((p, i) => (
          <li key={i} aria-hidden={i >= n || undefined} className={`flex-none snap-start ${size}`}>
            <figure className="flex flex-col gap-2">
              <span className={`relative block overflow-hidden rounded-[20px] bg-sky ${aspect}`}>
                <Image src={p.img} alt={i >= n ? "" : alt ? `${alt}, ${p.cap[lang]}` : p.cap[lang]} fill placeholder="blur" sizes="(max-width: 639px) 84vw, 560px" className="object-cover" style={{ objectPosition: p.pos }} />
              </span>
              <figcaption className="text-[1rem] font-semibold leading-snug">{p.cap[lang]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-1 flex items-center justify-center">
        <Dots count={n} index={index} go={go} label={t.photosLbl} />
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t.slidePause : t.slidePlay} className="flex h-11 w-11 items-center justify-center text-navy">
          {playing ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
        </button>
      </div>
    </div>
  );
}

/** Patients with the doctor, then an invitation to leave a review. */
export function Patients() {
  const { t } = useLang();
  return (
    <section id="patients" className="py-12 md:py-16">
      <div className={`${wrap} mb-6 flex flex-col gap-2`}>
        <h2 className={h2}>{t.patTitle}</h2>
        <p className="max-w-[52ch] text-muted">{t.patSub}</p>
      </div>
      <Slideshow photos={patientPhotos} label={t.patTitle} alt={t.patAlt} />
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

/** The doctor's work in his home village: the hospital, the madrasa and the library. */
export function Camps() {
  const { t } = useLang();
  return (
    <section id="camps" className="py-12 md:py-16">
      <div className={`${wrap} mb-6 flex flex-col gap-2`}>
        <h2 className={h2}>{t.campTitle}</h2>
        <p className="max-w-[52ch] text-muted">{t.campSub}</p>
      </div>
      <Slideshow photos={campPhotos} label={t.campTitle} />
    </section>
  );
}

export function Foundation() {
  const { t } = useLang();
  return (
    <section id="foundation" className="py-14 md:py-20">
      <div className={`${wrap} mb-6 flex flex-col gap-2`}>
        <h2 className={h2}>{t.fndTitle}</h2>
        <p className="max-w-[60ch] text-muted">{t.fndSub}</p>
      </div>
      <Slideshow photos={foundationPhotos} label={t.fndTitle} size="w-[88%] sm:w-[62%] lg:w-[48%]" aspect="aspect-[16/10]" />
    </section>
  );
}
