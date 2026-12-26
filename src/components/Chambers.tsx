"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { NavIcon } from "./Icons";
import { chamberPhotos } from "@/lib/photos";
import { monthName, num } from "@/lib/i18n";
import { parseIso, todayDhaka, upcomingDates } from "@/lib/schedule";
import { site, type Chamber } from "@/lib/site";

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
function RouteMap() {
  const { t } = useLang();
  const { ref, seen } = useInView<HTMLDivElement>();
  const stops = [
    { key: "dhaka" as const, x: 452, y: 150, main: true, tx: 452, ty: 184, anchor: "middle" as const },
    { key: "kushtia" as const, x: 178, y: 118, main: false, tx: 190, ty: 94, anchor: "start" as const },
    { key: "daulatpur" as const, x: 92, y: 62, main: false, tx: 92, ty: 26, anchor: "middle" as const },
  ];
  return (
    <div ref={ref} className={`relative overflow-hidden rounded-[24px] bg-indigo text-white ${seen ? "in-view" : ""}`}>
      <svg viewBox="0 0 560 230" className="block h-auto w-full" role="img" aria-label={`${t.chambers.dhaka.short} → ${t.chambers.kushtia.short} → ${t.chambers.daulatpur.short}`}>
        {/* the Padma, running between Dhaka and Kushtia */}
        <path d="M250 -10 C 280 60, 250 110, 300 160 S 330 220, 360 250" fill="none" stroke="#2F5C96" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
        <path d="M250 -10 C 280 60, 250 110, 300 160 S 330 220, 360 250" fill="none" stroke="#3E73B5" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        {/* route */}
        <path className="route-path" d="M452 150 C 380 190, 260 170, 178 118 C 140 94, 118 82, 92 62" fill="none" stroke="#ffd36b" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M452 150 C 380 190, 260 170, 178 118 C 140 94, 118 82, 92 62" fill="none" stroke="#ffd36b" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" opacity="0.5" />
        {stops.map((s, i) => (
          <g key={s.key} className="route-stop" style={{ transitionDelay: `${0.3 + i * 0.7}s` }}>
            {s.main && <circle className="pulse" cx={s.x} cy={s.y} r="12" fill="none" stroke="#ffd36b" strokeWidth="2" />}
            <circle cx={s.x} cy={s.y} r={s.main ? 10 : 7} fill={s.main ? "#ffd36b" : "#FFFFFF"} stroke="#0E2240" strokeWidth="3" />
            <text x={s.tx} y={s.ty} textAnchor={s.anchor} fill="#FFFFFF" fontSize="21" fontWeight="700" fontFamily="var(--font-display)">
              {t.chambers[s.key].short}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

const CHAMBERS: Chamber[] = ["dhaka", "kushtia", "daulatpur"];

export default function Chambers() {
  const { t, lang } = useLang();
  const { open } = useBooking();
  const [tab, setTab] = useState<Chamber>("dhaka");
  const today = todayDhaka();
  const next = { kushtia: upcomingDates("kushtia", 1, today)[0], daulatpur: upcomingDates("daulatpur", 1, today)[0] };

  return (
    <section id="chambers" className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 pb-6 pt-14 md:px-6 md:pt-20">
      <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-3">
          <h2 className="hd text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight">{t.chTitle}</h2>
          <ul className="flex flex-col gap-1 text-[1.05rem] leading-snug md:text-[1.15rem]">
            {(["kushtia", "daulatpur"] as const).map((c) => (
              <li key={c} className="flex items-baseline gap-2.5">
                <span aria-hidden className="h-2 w-2 flex-none -translate-y-0.5 rounded-full bg-sun-deep" />
                <span>
                  <b>{t.chambers[c].short}:</b> {t.chambers[c].rule}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:block">
          <RouteMap />
        </div>
      </div>

      {/* Phones and tablets: pick a chamber and see just that one. Wide screens show all three. */}
      <div role="tablist" aria-label={t.chTitle} className="grid grid-cols-3 gap-1 rounded-2xl bg-mist p-1.5 lg:hidden">
        {CHAMBERS.map((c) => (
          <button
            key={c}
            id={`ch-tab-${c}`}
            role="tab"
            type="button"
            aria-selected={tab === c}
            aria-controls={`ch-${c}`}
            onClick={() => setTab(c)}
            className={`min-h-12 rounded-xl px-1 font-bold ${tab === c ? "bg-navy text-white" : "text-navy"}`}
          >
            {t.chambers[c].short}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {CHAMBERS.map((c) => {
          const photo = chamberPhotos[c];
          const p = c === "dhaka" ? null : parseIso(next[c])!;
          return (
            <article
              key={c}
              id={`ch-${c}`}
              aria-labelledby={`ch-name-${c}`}
              className={`min-w-0 flex-col overflow-hidden rounded-[24px] border border-line bg-white sm:max-lg:flex-row lg:flex ${tab === c ? "flex" : "hidden"}`}
            >
              <div className="relative aspect-[4/3] flex-none bg-sky sm:max-lg:aspect-auto sm:max-lg:w-[44%]">
                <Image src={photo.img} alt={`${t.drName}, ${photo.cap[lang]}`} fill placeholder="blur" sizes="(max-width: 1023px) 92vw, 380px" className="object-cover" style={{ objectPosition: photo.pos }} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-4 p-5">
                <div className="flex items-start gap-3.5">
                  {p && (
                    <span className="flex w-[70px] flex-none flex-col items-center overflow-hidden rounded-2xl border border-line text-navy">
                      <span className="w-full bg-navy py-0.5 text-center text-[0.78rem] font-bold text-white">{monthName(lang, p.m)}</span>
                      <span className="hd py-0.5 text-[1.8rem] font-extrabold leading-tight">{num(lang, p.d)}</span>
                    </span>
                  )}
                  <span className="flex min-w-0 flex-col gap-0.5 leading-snug">
                    <h3 id={`ch-name-${c}`} className="hd text-[1.4rem] font-bold leading-tight">{t.chambers[c].name}</h3>
                    <span className="text-[1rem] font-semibold text-brand">{t.chambers[c].rule}</span>
                    {c === "dhaka" && t.dhakaHours && <span className="text-[1rem] font-semibold">{t.dhakaHours}</span>}
                  </span>
                </div>
                <p className="text-[1rem] leading-snug text-ink">{t.chambers[c].addr}</p>
                <div className="mt-auto flex flex-col gap-2">
                  <a
                    href="#book"
                    onClick={() => open("chamber", c)}
                    className={`liftb flex min-h-13 items-center justify-center rounded-full px-4 text-center font-bold leading-tight ${c === "dhaka" ? "bg-sun text-indigo hover:text-indigo" : "bg-navy text-white hover:text-white"}`}
                  >
                    {t.bookNow}
                  </a>
                  <a
                    href={site.maps[c]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liftb flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-line px-4 font-semibold text-navy hover:border-navy hover:text-navy"
                  >
                    <NavIcon size={17} />
                    {t.directions}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
