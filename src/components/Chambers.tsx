"use client";

import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { NavIcon } from "./Icons";
import { fmtDate, fmtDay, monthName, num } from "@/lib/i18n";
import { parseIso, todayDhaka, upcomingDates } from "@/lib/schedule";
import { site } from "@/lib/site";

export default function Chambers() {
  const { t, lang } = useLang();
  const { open } = useBooking();
  const today = todayDhaka();
  const k = upcomingDates("kushtia", 3, today);
  const d = upcomingDates("daulatpur", 3, today);

  const districts = [
    { key: "kushtia" as const, dates: k, bg: "navy-grad" },
    { key: "daulatpur" as const, dates: d, bg: "tele-grad" },
  ];

  return (
    <section id="chambers" className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 pb-16 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-[0.95rem] font-semibold text-brand">{t.chEyebrow}</span>
          <h2 className="hd mt-1 text-2xl font-bold leading-snug">{t.chTitle}</h2>
        </div>
        <span className="text-[0.95rem] text-muted">
          {t.todayLbl} {fmtDay(lang, today)}
        </span>
      </div>

      <div className="flex flex-wrap items-stretch gap-5">
        {/* Dhaka map */}
        <div className="lift flex min-w-0 flex-[1.3_1_460px] flex-col overflow-hidden rounded-[22px] border border-line bg-white">
          <div className="relative h-[320px] bg-[#E9EFF6]">
            <iframe
              title={t.chambers.dhaka.name}
              src={site.maps.dhakaEmbed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="absolute left-3 top-3 rounded-xl bg-white px-4 py-2 text-lg font-bold text-navy shadow-[0_6px_16px_rgba(23,41,74,0.15)]">
              {t.mainCh}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3.5 px-5 py-5">
            <span className="flex flex-col leading-snug">
              <span className="hd text-2xl font-bold">{t.chambers.dhaka.addr}</span>
              <span className="text-[0.95rem] text-muted">
                {t.chambers.dhaka.rule} · {t.dhakaHours}
              </span>
            </span>
            <a
              href={site.maps.dhakaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="liftb inline-flex min-h-12 items-center gap-2 rounded-xl bg-navy px-4 font-bold text-white hover:text-white"
            >
              <NavIcon size={18} />
              {t.directions}
            </a>
          </div>
        </div>

        {/* Chamber list */}
        <div className="flex flex-[1_1_340px] flex-col gap-3.5">
          <div className="lift navy-grad flex flex-col gap-1 rounded-[20px] px-5 py-5 text-white">
            <span className="text-[0.8rem] font-bold text-[#B7C8E2]">{t.chambers.dhaka.rule}</span>
            <span className="hd text-[1.4rem] font-bold">{t.chambers.dhaka.name}</span>
            <span className="text-[0.95rem] text-[#D3DEEF]">{t.chambers.dhaka.addr}</span>
            <a
              href="#book"
              onClick={() => open("chamber", "dhaka")}
              className="liftb mt-2 inline-flex min-h-11 items-center self-start rounded-[10px] bg-white px-4 text-[0.95rem] font-bold text-navy hover:text-navy"
            >
              {t.bookAny}
            </a>
          </div>
          {districts.map((x) => (
            <div key={x.key} className="lift flex flex-col gap-1 rounded-[20px] border-[1.5px] border-line bg-white px-5 py-5">
              <span className="text-[0.8rem] font-bold text-brand">
                {t.chambers[x.key].rule} · {t.nextLbl} {fmtDate(lang, x.dates[0])}
              </span>
              <span className="hd text-[1.4rem] font-bold">{t.chambers[x.key].name}</span>
              <span className="text-[0.95rem] text-muted">{t.chambers[x.key].addr}</span>
              <a
                href="#book"
                onClick={() => open("chamber", x.key)}
                className="liftb mt-2 inline-flex min-h-11 items-center self-start rounded-[10px] border-[1.5px] border-navy px-4 text-[0.95rem] font-bold text-navy hover:text-navy"
              >
                {t.bookThis}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Next district dates */}
      <div className="mt-2 flex flex-col gap-3.5">
        <h3 className="hd text-2xl font-bold">{t.districtTitle}</h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {districts.map((x) => {
            const p = parseIso(x.dates[0])!;
            return (
              <div key={x.key} className="lift flex flex-col overflow-hidden rounded-[20px] border border-line bg-white">
                <div className={`${x.bg} flex items-center justify-between gap-4 px-5 py-5 text-white`}>
                  <span className="flex flex-col leading-snug">
                    <span className="text-sm font-semibold text-[#DCE7F6]">{t.chambers[x.key].rule}</span>
                    <span className="hd text-[1.6rem] font-bold">{t.chambers[x.key].name}</span>
                    <span className="text-sm text-[#DCE7F6]">{t.chambers[x.key].addr}</span>
                  </span>
                  <span className="flex w-[78px] flex-none flex-col items-center overflow-hidden rounded-2xl bg-white text-navy shadow-[0_6px_16px_rgba(10,25,50,0.2)]">
                    <span className="w-full bg-[#D93636] py-0.5 text-center text-[0.8rem] font-bold text-white">{monthName(lang, p.m)}</span>
                    <span className="hd py-1 text-[2rem] font-extrabold leading-tight">{num(lang, p.d)}</span>
                  </span>
                </div>
                <div className="flex flex-col gap-3 px-5 py-4">
                  <span className="flex flex-col leading-snug">
                    <span className="text-sm font-semibold text-muted">{t.nextChamber}</span>
                    <span className="text-xl font-bold">{fmtDay(lang, x.dates[0])}</span>
                  </span>
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm text-muted">{t.laterDates}</span>
                    {x.dates.slice(1).map((dt) => (
                      <span key={dt} className="rounded-full bg-mist px-3 py-1 text-[0.95rem] font-semibold text-navy">
                        {fmtDate(lang, dt)}
                      </span>
                    ))}
                  </span>
                  <a
                    href="#book"
                    onClick={() => open("chamber", x.key)}
                    className="liftb inline-flex min-h-11 items-center self-start rounded-xl bg-navy px-4 font-bold text-white hover:text-white"
                  >
                    {t.bookThis}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-sm text-muted">{t.schedNote}</p>
      </div>
    </section>
  );
}
