"use client";

import Image from "next/image";
import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { CalendarIcon, ChevronRight, GlobeIcon, PauseIcon, PhoneIcon, PlayIcon } from "./Icons";
import { Dots, useSlider } from "./Slider";
import { heroPhotos } from "@/lib/photos";
import { site } from "@/lib/site";

function HeroSlider() {
  const { t, lang } = useLang();
  const n = heroPhotos.length;
  const { track, index, go, playing, setPlaying } = useSlider(n, true);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={t.photosLbl} className="flex min-w-0 flex-col md:overflow-hidden md:rounded-[28px] md:bg-white/[0.07] short:overflow-hidden short:rounded-[20px] short:bg-white/[0.07]">
      <ul ref={track} className="snap-row flex h-[clamp(190px,calc(100svh-463px),400px)] stubby:h-[246px] gap-1 md:h-[clamp(300px,62svh,520px)] short:h-[clamp(190px,calc(100svh-210px),260px)]">
        {[...heroPhotos, heroPhotos[0]].map((p, i) => (
          <li key={i} aria-hidden={i === n || undefined} className="relative h-full w-full flex-none snap-start snap-always bg-navy">
            <Image
              src={p.img}
              alt={i === n ? "" : `${t.drName}, ${p.cap[lang]}`}
              fill
              priority={i === 0}
              loading={i === 0 ? undefined : "lazy"}
              decoding={i === 0 ? "sync" : "async"}
              placeholder="blur"
              sizes="(max-width: 767px) 100vw, 560px"
              className="object-cover"
              style={{ objectPosition: p.pos }}
            />
          </li>
        ))}
      </ul>
      {/* The caption sits under the photo, never on the doctor's face */}
      <div className="flex min-h-11 items-center justify-between gap-3 px-5 md:px-5 md:py-1">
        <span className="min-w-0 text-[0.95rem] font-semibold leading-snug text-[#DCE6F5]">{heroPhotos[index].cap[lang]}</span>
        <span className="flex flex-none items-center">
          <Dots count={n} index={index} go={(i) => { setPlaying(false); go(i); }} label={t.photosLbl} dark />
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? t.slidePause : t.slidePlay} className="-mr-2.5 flex h-11 w-10 items-center justify-center text-white/80 hover:text-white">
            {playing ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
          </button>
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const { t } = useLang();
  const { open } = useBooking();

  const ways = [
    { href: "#chambers", onClick: undefined, icon: <CalendarIcon size={24} />, ...t.qa[0] },
    { href: "#book", onClick: () => open("tele"), icon: <GlobeIcon size={24} />, ...t.qa[1] },
    { href: `tel:${site.serialPhone}`, onClick: undefined, icon: <PhoneIcon size={24} />, ...t.qa[2] },
  ];

  return (
    <>
      <section id="top" className="hero-bg text-white">
        <div className="mx-auto grid max-w-[1200px] items-center md:grid-cols-2 md:gap-10 md:px-6 md:py-10 lg:gap-14 lg:py-14 short:grid-cols-2 short:items-start short:gap-6 short:px-5 short:py-5">
          <div className="flex min-w-0 flex-col gap-3.5 px-5 pb-9 pt-1 md:order-first md:gap-6 md:p-0 short:order-first short:gap-3.5 short:p-0">
            <h1 className="hd text-[clamp(1.7rem,7.4vw,2.4rem)] font-extrabold leading-[1.18] md:text-[clamp(2.2rem,4.4vw,3.6rem)] short:text-[clamp(1.45rem,3.6vw,2rem)]">{t.heroTitle}</h1>
            <p className="max-w-[40ch] text-[1rem] leading-normal text-[#C9D6EA] md:text-[1.2rem] md:leading-relaxed short:hidden">{t.heroSub}</p>
            <div className="flex flex-wrap gap-2.5 md:gap-3">
              <a
                href="#book"
                onClick={() => open("chamber", "dhaka")}
                className="liftb inline-flex min-h-13 md:min-h-14 short:min-h-12 flex-[1_1_160px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-sun px-6 text-lg font-bold text-indigo hover:text-indigo md:flex-none"
              >
                <CalendarIcon />
                {t.heroBook}
              </a>
              <a
                href="#chambers"
                className="liftb inline-flex min-h-13 md:min-h-14 short:min-h-12 flex-[1_1_160px] items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-white/40 px-5 text-lg font-semibold text-white hover:border-white hover:text-white md:flex-none"
              >
                {t.cta2}
              </a>
            </div>
            <dl className="mt-1 grid grid-cols-2 border-t border-white/15 pt-4">
              {[
                { n: t.expNum, l: t.expLbl },
                { n: t.trustNum, l: t.trustLbl },
              ].map((s) => (
                <div key={s.l} className="flex min-w-0 flex-col-reverse">
                  <dt className="text-[0.95rem] text-[#C9D6EA]">{s.l}</dt>
                  <dd className="hd text-[1.8rem] font-extrabold leading-tight text-sun">{s.n}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="order-first min-w-0 md:order-last short:order-last">
            <HeroSlider />
          </div>
        </div>
      </section>

      {/* Three ways to see the doctor: the first decision a visitor makes */}
      <section aria-labelledby="ways-title" className="mx-auto max-w-[1200px] px-5 pt-10 md:px-6 md:pt-12">
        <h2 id="ways-title" className="hd mb-4 text-[1.45rem] font-bold leading-tight md:text-[1.7rem]">{t.waysTitle}</h2>
        <div className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
          {ways.map((q) => (
            <a key={q.title} href={q.href} onClick={q.onClick} className="group flex min-w-0 items-center gap-4 px-5 py-4 text-ink transition-colors hover:bg-mist hover:text-ink md:py-5">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-sky text-navy transition-colors group-hover:bg-sun group-hover:text-indigo">{q.icon}</span>
              <span className="flex min-w-0 flex-1 flex-col leading-snug">
                <span className="text-lg font-bold">{q.title}</span>
                <span className="text-[0.95rem] text-muted">{q.sub}</span>
              </span>
              <ChevronRight size={20} className="flex-none text-brand" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
