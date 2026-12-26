"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { count, money, num } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Counts up from 0 the first time it scrolls into view. */
function Counter({ value }: { value: number }) {
  const { lang } = useLang();
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1600;
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / dur);
          setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="hd text-[clamp(2.6rem,5.5vw,3.6rem)] font-extrabold leading-none tabular-nums text-sun">
      {count(lang, shown)}+
    </span>
  );
}

/** Arcs from Bangladesh out to where patients write in from; a short dash travels along each. */
const ARCS = [
  "M470 150 Q 380 40 250 70", // Middle East
  "M470 150 Q 330 10 120 50", // Europe
  "M470 150 Q 560 30 640 60", // East Asia
  "M470 150 Q 560 160 610 230", // Australia
  "M470 150 Q 250 -40 20 90", // North America
];
const DOTS = [
  [250, 70],
  [120, 50],
  [640, 60],
  [610, 230],
  [20, 90],
];

function Arcs() {
  return (
    <svg aria-hidden viewBox="0 0 660 260" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full opacity-70">
      {ARCS.map((d, i) => (
        <g key={d}>
          <path d={d} fill="none" stroke="#2C5288" strokeWidth="1.2" />
          <path d={d} pathLength={260} className="signal" fill="none" stroke="#ffd36b" strokeWidth="2.4" strokeLinecap="round" style={{ animationDelay: `${i * 0.7}s` }} />
        </g>
      ))}
      {DOTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#7FA6DA" />
      ))}
      <circle className="pulse" cx="470" cy="150" r="7" fill="none" stroke="#ffd36b" strokeWidth="1.5" />
      <circle cx="470" cy="150" r="6" fill="#ffd36b" />
    </svg>
  );
}

export default function Telemedicine({ servedCount }: { servedCount: number }) {
  const { t, lang } = useLang();
  const { open } = useBooking();

  return (
    <section id="tele" className="px-3 py-12 sm:px-6 md:py-16">
      <div className="tele-grad relative mx-auto flex max-w-[1200px] flex-col gap-7 overflow-hidden rounded-[28px] px-[clamp(20px,4vw,56px)] py-9 text-white md:gap-10 md:py-14">
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[300px] md:block">
          <Arcs />
        </div>

        <div className="relative flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:pt-28">
          <div className="min-w-0 md:flex-[1_1_480px]">
            <h2 className="hd mb-3 text-[clamp(1.7rem,3.6vw,2.8rem)] font-bold leading-tight">{t.teleTitle}</h2>
            <p className="max-w-[58ch] text-[1.1rem] text-[#C9D6EA]">{t.teleSub}</p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-leaf/90 px-3 py-1 text-sm font-bold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#B8F5CF] motion-reduce:animate-none" />
              {t.live}
            </span>
            <Counter value={servedCount} />
            <span className="max-w-[260px] text-[1rem] text-[#C9D6EA]">{t.counterLbl}</span>
          </div>
        </div>

        {/* A real sequence, so it is numbered */}
        <ol className="relative grid grid-cols-1 gap-px overflow-hidden rounded-[22px] bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {t.teleSteps.map((s, i) => (
            <li key={s.a} className="grid grid-cols-[2rem_1fr] items-start gap-x-2 gap-y-0.5 bg-indigo p-4 sm:flex sm:flex-col sm:gap-2 sm:p-6">
              <span className="hd row-span-2 text-[1.6rem] font-extrabold leading-tight text-sun">{num(lang, i + 1)}</span>
              <span className="text-[1.15rem] font-bold">{s.a}</span>
              <span className="text-[0.98rem] text-[#C9D6EA]">{s.b}</span>
            </li>
          ))}
        </ol>

        <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <span className="flex flex-wrap items-baseline gap-x-3">
            <span className="text-[0.95rem] text-[#C9D6EA]">{t.feeLbl}</span>
            <span className="hd text-[2rem] font-extrabold">{money(lang, site.fees.telemedicine)}</span>
            <span className="text-[0.95rem] text-[#C9D6EA]">{t.medLater}</span>
          </span>
          <a
            href="#book"
            onClick={() => open("tele")}
            className="liftb inline-flex min-h-14 flex-[1_1_100%] items-center justify-center rounded-full bg-sun sm:flex-none px-7 text-lg font-bold text-indigo hover:text-indigo"
          >
            {t.teleBook}
          </a>
        </div>
        <p className="relative max-w-[70ch] text-[0.98rem] text-[#C9D6EA]">{t.anywhere}</p>
      </div>
    </section>
  );
}
