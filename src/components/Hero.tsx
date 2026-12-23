"use client";

import Image from "next/image";
import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { CalendarIcon, ChevronRight, GlobeIcon, PhoneIcon, ShieldIcon } from "./Icons";
import { fmtDay, money } from "@/lib/i18n";
import { nextDistrictVisit, upcomingDates } from "@/lib/schedule";
import { site } from "@/lib/site";

/** Globules settle around the portrait on load, then drift slowly. Positions are % of the portrait box. */
const GLOBULES = [
  { left: "-7%", top: "34%", size: 30, delay: 0.55, float: 0 },
  { left: "92%", top: "36%", size: 24, delay: 0.62, float: 0.8 },
  { left: "97%", top: "60%", size: 14, delay: 0.8, float: 2.4 },
  { left: "80%", top: "6%", size: 16, delay: 0.9, float: 3.2 },
];

function Ticker() {
  const { t, lang } = useLang();
  const k = upcomingDates("kushtia", 1)[0];
  const d = upcomingDates("daulatpur", 1)[0];
  const items = [
    `${t.chambers.kushtia.name}: ${fmtDay(lang, k)}`,
    `${t.chambers.dhaka.name}: ${t.chambers.dhaka.rule}`,
    `${t.chambers.daulatpur.name}: ${fmtDay(lang, d)}`,
    `${t.qa[1].title}: ${money(lang, site.fees.telemedicine)}`,
    t.callBook,
  ];
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((x) => (
        <li key={x} className="flex items-center gap-4 whitespace-nowrap px-4 text-[1.02rem] font-semibold">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-indigo/80" />
          {x}
        </li>
      ))}
    </ul>
  );
  return (
    <div role="region" aria-label={t.nav.chambers} className="ticker relative overflow-hidden bg-marigold py-2.5 text-indigo">
      <div className="ticker-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const { open } = useBooking();
  const next = nextDistrictVisit();

  return (
    <>
      <section id="top" className="hero-bg relative overflow-hidden text-white">
        <div className="relative mx-auto grid max-w-[1200px] items-end gap-x-10 gap-y-12 px-6 pt-12 md:grid-cols-[1.1fr_0.9fr] md:pt-16">
          {/* Copy */}
          <div className="flex flex-col gap-6 md:pb-20">
            <span
              className="anim-text inline-flex items-center gap-2 self-start rounded-full border border-white/25 py-1.5 pl-2.5 pr-4 text-[0.95rem] font-semibold text-[#DCE6F5]"
              style={{ animationDelay: "0.05s" }}
            >
              <ShieldIcon size={18} className="text-marigold" />
              {t.certified}
            </span>
            <h1
              className="hd anim-text text-[clamp(2.3rem,5.2vw,4rem)] font-extrabold leading-[1.15]"
              style={{ animationDelay: "0.12s" }}
            >
              {t.heroTitle}
            </h1>
            <p className="anim-text max-w-[36ch] text-[1.22rem] leading-relaxed text-[#C9D6EA]" style={{ animationDelay: "0.2s" }}>
              {t.heroSub}
            </p>
            <div className="anim-text flex flex-wrap gap-3" style={{ animationDelay: "0.28s" }}>
              <a
                href="#book"
                onClick={() => open("chamber")}
                className="liftb inline-flex min-h-14 items-center gap-2.5 rounded-full bg-marigold px-7 text-lg font-bold text-indigo hover:text-indigo"
              >
                <CalendarIcon />
                {t.cta1}
              </a>
              <a
                href="#chambers"
                className="liftb inline-flex min-h-14 items-center rounded-full border-[1.5px] border-white/40 px-6 text-lg font-semibold text-white hover:border-white hover:text-white"
              >
                {t.cta2}
              </a>
            </div>
          </div>

          {/* Portrait in an arch, with globules */}
          <div className="relative mx-auto mb-0 w-[86%] max-w-[460px] md:w-full">
            <div aria-hidden className="anim-orbit pointer-events-none absolute -inset-[8%] rounded-full border border-dashed border-white/15" />
            <div className="anim-arch relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-none bg-[radial-gradient(ellipse_at_50%_35%,#E7EFFA_0%,#BCD0EC_60%,#8FAEDB_100%)]">
              <Image
                src="/images/dr-anwar-h-biswas.webp"
                alt={t.drName}
                width={1054}
                height={803}
                priority
                sizes="(max-width: 768px) 120vw, 640px"
                className="anim-doc absolute bottom-0 left-[-19%] h-auto w-[138%] max-w-none"
              />
            </div>
            {GLOBULES.map((g, i) => (
              <span
                key={i}
                aria-hidden
                className="globule anim-globule"
                style={{
                  left: g.left,
                  top: g.top,
                  width: g.size,
                  height: g.size,
                  animationDelay: `${g.delay}s, ${g.delay + 0.9 + g.float}s`,
                }}
              />
            ))}

            {/* Experience seal on the lower left of the portrait */}
            <div
              className="anim-text absolute -left-3 bottom-[7%] flex h-[124px] w-[124px] flex-col items-center justify-center rounded-full bg-marigold text-center text-indigo shadow-[0_14px_30px_rgba(6,18,40,0.35)] outline-2 -outline-offset-8 outline-dashed outline-indigo/35 sm:-left-6 sm:h-[148px] sm:w-[148px]"
              style={{ animationDelay: "0.8s" }}
            >
              <span className="hd text-[2.5rem] font-extrabold leading-[1.05] sm:text-[3.1rem]">{t.expNum}</span>
              <span className="max-w-[88px] text-[0.85rem] font-bold leading-tight sm:max-w-[100px] sm:text-[0.98rem]">{t.expLbl}</span>
            </div>

            {/* Next district visit, in the arch's empty upper-right corner, clear of the headline */}
            <div
              className="anim-text absolute -right-4 top-[4%] flex max-w-[190px] flex-col rounded-2xl bg-white px-4 py-3 leading-snug text-ink shadow-[0_14px_30px_rgba(6,18,40,0.35)] sm:-right-10"
              style={{ animationDelay: "1s" }}
            >
              <span className="text-[0.8rem] font-bold text-brand">{t.nextDistrict}</span>
              <span className="text-[1rem] font-bold">{t.chambers[next.chamber].name}</span>
              <span className="text-[0.85rem] text-muted">{fmtDay(lang, next.date)}</span>
            </div>
          </div>
        </div>
      </section>

      <Ticker />

      {/* Quick actions: one joined bar, clear of the portrait */}
      <section aria-label="Quick actions" className="mx-auto mt-8 max-w-[1200px] px-6">
        <div className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white md:grid-cols-[1.1fr_1fr_1fr] md:divide-x md:divide-y-0">
          <div className="flex items-center gap-3 bg-indigo px-6 py-5 text-white">
            <span className="hd text-[2.1rem] font-extrabold leading-none text-marigold">{t.trustNum}</span>
            <span className="text-[1rem] font-semibold leading-snug text-[#C9D6EA]">{t.trustLbl}</span>
          </div>
          {[
            { href: "#book", onClick: () => open("tele"), icon: <GlobeIcon size={24} />, ...t.qa[1] },
            { href: `tel:${site.serialPhone}`, onClick: undefined, icon: <PhoneIcon size={24} />, ...t.qa[2] },
          ].map((q) => (
            <a
              key={q.title}
              href={q.href}
              onClick={q.onClick}
              className="group flex items-center gap-4 px-5 py-5 text-ink transition-colors hover:bg-mist hover:text-ink"
            >
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-sky text-navy transition-colors group-hover:bg-marigold group-hover:text-indigo">
                {q.icon}
              </span>
              <span className="flex flex-1 flex-col leading-snug">
                <span className="text-lg font-bold">{q.title}</span>
                <span className="text-[0.95rem] text-muted">{q.sub}</span>
              </span>
              <ChevronRight size={20} className="text-brand transition-transform group-hover:translate-x-1" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
