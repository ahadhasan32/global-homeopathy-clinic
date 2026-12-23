"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { NavIcon } from "./Icons";
import { fmtDate, fmtDay, monthName, num } from "@/lib/i18n";
import { parseIso, todayDhaka, upcomingDates } from "@/lib/schedule";
import { site } from "@/lib/site";

/** Adds "in-view" once the element scrolls into view, so CSS can start its animation. */
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, seen };
}

/**
 * Schematic map of the doctor's circuit: daily in Dhaka, then across the Padma
 * to Kushtia (2nd Friday) and Daulatpur (4th Friday). Positions are roughly geographic.
 */
function RouteMap({ kDate, dDate }: { kDate: string; dDate: string }) {
  const { t, lang } = useLang();
  const { ref, seen } = useInView<HTMLDivElement>();
  const stops = [
    { key: "dhaka" as const, x: 452, y: 150, main: true, sub: t.chambers.dhaka.rule },
    { key: "kushtia" as const, x: 178, y: 118, main: false, sub: fmtDate(lang, kDate) },
    { key: "daulatpur" as const, x: 92, y: 62, main: false, sub: fmtDate(lang, dDate) },
  ];
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[28px] bg-indigo text-white ${seen ? "in-view" : ""}`}>
      <svg viewBox="0 0 560 230" className="block h-auto w-full" role="img" aria-label={`${t.chambers.dhaka.short} → ${t.chambers.kushtia.short} → ${t.chambers.daulatpur.short}`}>
        {/* the Padma, running between Dhaka and Kushtia */}
        <path d="M250 -10 C 280 60, 250 110, 300 160 S 330 220, 360 250" fill="none" stroke="#2F5C96" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
        <path d="M250 -10 C 280 60, 250 110, 300 160 S 330 220, 360 250" fill="none" stroke="#3E73B5" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        {/* route */}
        <path className="route-path" d="M452 150 C 380 190, 260 170, 178 118 C 140 94, 118 82, 92 62" fill="none" stroke="#EBB55A" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M452 150 C 380 190, 260 170, 178 118 C 140 94, 118 82, 92 62" fill="none" stroke="#EBB55A" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" opacity="0.5" />
        {stops.map((s, i) => (
          <g key={s.key} className="route-stop" style={{ transitionDelay: `${0.3 + i * 0.7}s` }}>
            {s.main && <circle className="pulse" cx={s.x} cy={s.y} r="12" fill="none" stroke="#EBB55A" strokeWidth="2" />}
            <circle cx={s.x} cy={s.y} r={s.main ? 10 : 7} fill={s.main ? "#EBB55A" : "#FFFFFF"} stroke="#0E2240" strokeWidth="3" />
            <text x={s.x} y={s.y + (s.main ? 34 : -18)} textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="700" fontFamily="var(--font-display)">
              {t.chambers[s.key].short}
            </text>
            <text x={s.x} y={s.y + (s.main ? 54 : 28)} textAnchor="middle" fill="#B9C9E2" fontSize="15" fontFamily="var(--font-sans)">
              {s.main ? "" : s.sub}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Chambers() {
  const { t, lang } = useLang();
  const { open } = useBooking();
  const today = todayDhaka();
  const k = upcomingDates("kushtia", 3, today);
  const d = upcomingDates("daulatpur", 3, today);

  const districts = [
    { key: "kushtia" as const, dates: k },
    { key: "daulatpur" as const, dates: d },
  ];

  return (
    <section id="chambers" className="mx-auto flex max-w-[1200px] flex-col gap-7 px-6 pb-20 pt-10">
      <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-3">
          <h2 className="hd text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-tight">{t.chTitle}</h2>
          <p className="max-w-[46ch] text-muted">{t.schedNote}</p>
          <span className="inline-flex items-center gap-2 self-start rounded-full bg-marigold-soft px-4 py-1.5 text-[0.95rem] font-semibold text-navy">
            {t.todayLbl} {fmtDay(lang, today)}
          </span>
        </div>
        <RouteMap kDate={k[0]} dDate={d[0]} />
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        {/* Dhaka: the main chamber, open almost every day */}
        <div className="flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-line bg-white">
          <div className="relative h-[300px] bg-mist">
            <iframe
              title={t.chambers.dhaka.name}
              src={site.maps.dhakaEmbed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="absolute bottom-4 left-4 rounded-full bg-marigold px-4 py-1.5 text-[0.95rem] font-bold text-indigo shadow-[0_6px_16px_rgba(14,34,64,0.2)]">
              {t.mainCh}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-4 p-6">
            <span className="flex flex-col leading-snug">
              <span className="hd text-[1.5rem] font-bold">{t.chambers.dhaka.name}</span>
              <span className="text-[1rem] text-ink">{t.chambers.dhaka.addr}</span>
              <span className="text-[0.95rem] text-muted">
                {[t.chambers.dhaka.rule, t.dhakaHours].filter(Boolean).join(" · ")}
              </span>
            </span>
            <span className="flex flex-wrap gap-2.5">
              <a
                href="#book"
                onClick={() => open("chamber", "dhaka")}
                className="liftb inline-flex min-h-12 items-center rounded-full bg-navy px-5 font-bold text-white hover:text-white"
              >
                {t.bookAny}
              </a>
              <a
                href={site.maps.dhakaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="liftb inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-line px-4 font-semibold text-navy hover:border-navy hover:text-navy"
              >
                <NavIcon size={17} />
                {t.directions}
              </a>
            </span>
          </div>
        </div>

        {/* District chambers: calendar leaf per visit */}
        <div className="flex flex-col gap-5">
          {districts.map((x) => {
            const p = parseIso(x.dates[0])!;
            return (
              <div key={x.key} className="flex flex-1 flex-col gap-4 rounded-[28px] border border-line bg-white p-6">
                <div className="flex items-start gap-4">
                  <span className="flex w-[76px] flex-none flex-col items-center overflow-hidden rounded-2xl border border-line bg-white text-navy">
                    <span className="w-full bg-navy py-0.5 text-center text-[0.8rem] font-bold text-white">{monthName(lang, p.m)}</span>
                    <span className="hd py-1 text-[2rem] font-extrabold leading-tight">{num(lang, p.d)}</span>
                  </span>
                  <span className="flex flex-col leading-snug">
                    <span className="text-[0.9rem] font-bold text-brand">{t.chambers[x.key].rule}</span>
                    <span className="hd text-[1.4rem] font-bold">{t.chambers[x.key].name}</span>
                    <span className="text-[0.95rem] text-muted">{t.chambers[x.key].addr}</span>
                  </span>
                </div>
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-[0.95rem] text-muted">{t.laterDates}</span>
                  {x.dates.slice(1).map((dt) => (
                    <span key={dt} className="rounded-full bg-mist px-3 py-0.5 text-[0.95rem] font-semibold text-navy">
                      {fmtDate(lang, dt)}
                    </span>
                  ))}
                </span>
                <a
                  href="#book"
                  onClick={() => open("chamber", x.key)}
                  className="liftb mt-auto inline-flex min-h-12 items-center self-start rounded-full border-[1.5px] border-navy px-5 font-bold text-navy hover:bg-navy hover:text-white"
                >
                  {t.bookThis}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
