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
    <span ref={ref} className="hd text-[clamp(2.25rem,5vw,3.25rem)] font-extrabold leading-none tabular-nums">
      {count(lang, shown)}+
    </span>
  );
}

export default function Telemedicine({ servedCount }: { servedCount: number }) {
  const { t, lang } = useLang();
  const { open } = useBooking();

  return (
    <section id="tele" className="px-6 pb-16 pt-4">
      <div className="tele-grad relative mx-auto flex max-w-[1200px] flex-col gap-8 overflow-hidden rounded-[28px] px-[clamp(22px,4vw,56px)] py-12 text-white">
        <div className="pointer-events-none absolute -right-44 -top-56 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_70%)]" />
        <div className="relative flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="flex-[1_1_520px]">
            <span className="text-[0.95rem] font-semibold text-[#E1ECFA]">{t.teleEyebrow}</span>
            <h2 className="hd mb-2.5 mt-1.5 text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-tight">{t.teleTitle}</h2>
            <p className="max-w-[620px] text-lg text-[#EAF2FC]">{t.teleSub}</p>
          </div>
          <div className="flex min-w-[230px] flex-col gap-0.5 rounded-[18px] bg-white px-6 py-5 text-ink">
            <span className="text-sm text-muted">{t.feeLbl}</span>
            <span className="hd text-[2.1rem] font-extrabold text-navy">{money(lang, site.fees.telemedicine)}</span>
            <span className="text-sm text-muted">{t.medLater}</span>
          </div>
        </div>

        <div className="relative flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[20px] border border-white/25 bg-white/10 px-6 py-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-[rgba(30,142,78,0.9)] px-3 py-1 text-sm font-bold">
            <span className="h-2 w-2 rounded-full bg-[#B8F5CF]" />
            {t.live}
          </span>
          <Counter value={servedCount} />
          <span className="max-w-[360px] text-lg text-[#EAF2FC]">{t.counterLbl}</span>
        </div>

        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.teleSteps.map((s, i) => (
            <li key={s.a} className="lift flex flex-col gap-2 rounded-[18px] border border-white/20 bg-white/10 p-5">
              <span className="hd flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-extrabold text-brand">{num(lang, i + 1)}</span>
              <span className="text-[1.15rem] font-bold">{s.a}</span>
              <span className="text-[0.95rem] text-[#EAF2FC]">{s.b}</span>
            </li>
          ))}
        </ol>

        <div className="relative flex flex-wrap items-center justify-between gap-x-7 gap-y-3 border-t border-white/25 pt-6">
          <span className="max-w-[680px] text-[1.05rem]">{t.anywhere}</span>
          <a
            href="#book"
            onClick={() => open("tele")}
            className="liftb inline-flex min-h-13 items-center rounded-xl bg-white px-6 font-bold text-navy hover:text-navy"
          >
            {t.teleBook}
          </a>
        </div>
      </div>
    </section>
  );
}
