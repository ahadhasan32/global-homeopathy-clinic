"use client";

import Image from "next/image";
import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { CalendarIcon, CheckIcon, ChevronRight, GlobeIcon, PhoneIcon, ShieldIcon, UsersIcon } from "./Icons";
import { fmtDay } from "@/lib/i18n";
import { nextDistrictVisit } from "@/lib/schedule";
import { site } from "@/lib/site";

export default function Hero() {
  const { t, lang } = useLang();
  const { open } = useBooking();
  const next = nextDistrictVisit();

  return (
    <>
      <section id="top" className="hero-bg relative overflow-hidden text-white">
        <div className="pointer-events-none absolute -right-28 -top-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(125,176,232,0.3)_0%,rgba(125,176,232,0)_70%)]" />
        <div className="pointer-events-none absolute -bottom-52 -left-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(160,200,240,0.16)_0%,rgba(160,200,240,0)_70%)]" />

        <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-end gap-x-12 gap-y-6 px-6 pt-12">
          <div className="flex flex-[1_1_480px] flex-col gap-5 pb-4 md:pb-20 lg:pb-24">
            <span className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/30 bg-white/10 py-1.5 pl-2 pr-4 text-[0.95rem] font-semibold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-brand">
                <ShieldIcon size={16} />
              </span>
              {t.certified}
            </span>
            <h1 className="hd text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.25]">{t.heroTitle}</h1>
            <p className="max-w-[540px] text-[1.2rem] text-[#D3DEEF]">{t.heroSub}</p>
            <div className="mt-1 flex flex-wrap gap-3">
              <a
                href="#book"
                onClick={() => open("chamber")}
                className="liftb inline-flex min-h-14 items-center gap-2.5 rounded-2xl bg-white px-6 text-lg font-bold text-navy hover:text-navy"
              >
                <CalendarIcon className="text-brand" />
                {t.cta1}
              </a>
              <a
                href="#chambers"
                className="liftb inline-flex min-h-14 items-center rounded-2xl border-[1.5px] border-white/60 px-6 text-lg font-semibold text-white hover:text-white"
              >
                {t.cta2}
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] text-[#D3DEEF]">
              {t.trust.map((x) => (
                <li key={x} className="inline-flex items-center gap-1.5">
                  <CheckIcon size={16} className="text-[#8FC0F2]" />
                  {x}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex min-h-[340px] flex-[1_1_420px] items-end justify-center md:min-h-[420px]">
            <div className="glow absolute -bottom-[30%] -left-[4%] aspect-square w-[108%] rounded-full" />
            <div className="absolute -bottom-[2%] left-[17%] aspect-square w-[66%] rounded-full border-[1.5px] border-white/10" />
            <Image
              src="/images/dr-anwar-h-biswas.webp"
              alt={t.drName}
              width={1054}
              height={803}
              priority
              sizes="(max-width: 900px) 100vw, 560px"
              className="relative block h-auto w-full max-w-[380px] md:max-w-[560px]"
            />
            <div className="absolute bottom-3 left-0 flex items-center gap-3 rounded-[18px] bg-white py-2.5 pl-3 pr-4 md:bottom-24 md:gap-3.5 md:rounded-[20px] md:py-4 md:pl-4 md:pr-5 text-ink shadow-[0_16px_40px_rgba(10,25,50,0.3)] sm:-left-2">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-gradient-to-br md:h-14 md:w-14 from-brand to-[#5C93D3] text-white">
                <UsersIcon size={30} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="hd text-[1.6rem] font-extrabold text-navy md:text-[2.3rem]">{t.trustNum}</span>
                <span className="text-[0.9rem] font-bold text-brand md:text-[1.05rem]">{t.trustLbl}</span>
              </span>
            </div>
            <div className="absolute right-0 top-8 hidden max-w-[220px] flex-col rounded-2xl bg-white/95 px-3.5 py-2.5 leading-snug text-ink shadow-[0_10px_30px_rgba(10,25,50,0.25)] sm:flex">
              <span className="text-xs font-bold text-brand">{t.nextDistrict}</span>
              <span className="text-[0.95rem] font-bold">{t.chambers[next.chamber].name}</span>
              <span className="text-[0.82rem] text-muted">{fmtDay(lang, next.date)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section aria-label="Quick actions" className="relative z-[2] mx-auto mt-6 max-w-[1200px] px-6 md:-mt-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { href: "#book", onClick: () => open("chamber"), icon: <CalendarIcon size={26} />, ...t.qa[0] },
            { href: "#book", onClick: () => open("tele"), icon: <GlobeIcon size={26} />, ...t.qa[1] },
            { href: `tel:${site.serialPhone}`, onClick: undefined, icon: <PhoneIcon size={26} />, ...t.qa[2] },
          ].map((q) => (
            <a
              key={q.title}
              href={q.href}
              onClick={q.onClick}
              className="lift flex items-center gap-4 rounded-[20px] bg-white p-5 text-ink shadow-[0_12px_36px_rgba(23,41,74,0.12)] hover:text-ink"
            >
              <span className="flex h-13 w-13 flex-none items-center justify-center rounded-2xl bg-mist text-brand">{q.icon}</span>
              <span className="flex flex-1 flex-col leading-snug">
                <span className="text-lg font-bold">{q.title}</span>
                <span className="text-sm text-muted">{q.sub}</span>
              </span>
              <ChevronRight size={20} className="text-brand" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
