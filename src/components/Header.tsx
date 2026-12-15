"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { MenuIcon } from "./Icons";
import { site } from "@/lib/site";
import { useBooking } from "./BookingContext";

export default function Header() {
  const { t, lang, toggleLang, fs, setFs } = useLang();
  const { open } = useBooking();
  const [menu, setMenu] = useState(false);

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#chambers", label: t.nav.chambers },
    { href: "#tele", label: t.nav.tele },
    ...(site.show.videos ? [{ href: "#videos", label: t.nav.videos }] : []),
    { href: "#reviews", label: t.nav.reviews },
  ];

  return (
    <>
      <div className="hidden bg-navy-deep text-[#C5D3EA] text-sm md:block">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-6 gap-y-1 px-6 py-2">
          <span>{t.topLeft}</span>
          <a href={`tel:${site.serialPhone}`} className="font-semibold text-white hover:text-white">
            {t.serialLbl} {site.serialPhone}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-[#E3EAF4] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-2.5 sm:px-5 lg:gap-6">
          <a href="#top" className="flex min-w-0 items-center gap-2.5 text-ink sm:gap-3">
            <Image src="/images/ghc-logo.png" alt={t.clinic} width={46} height={46} priority className="h-10 w-10 sm:h-[46px] sm:w-[46px]" />
            <span className="flex flex-col leading-tight">
              <span className="hd text-[0.9rem] font-bold text-navy sm:text-[1.05rem]">{t.clinic}</span>
              <span className="text-[0.75rem] text-muted sm:text-[0.8rem]">{t.drName}</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden flex-1 justify-center gap-x-6 text-base font-medium lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-ink hover:text-brand">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div role="group" aria-label={t.textSize} className="hidden overflow-hidden rounded-full border-[1.5px] border-line sm:flex">
              <button
                type="button"
                onClick={() => setFs(fs - 1)}
                aria-label={t.smaller}
                disabled={fs === 0}
                className="h-10 w-10 bg-white text-sm font-bold text-navy disabled:opacity-35"
              >
                A−
              </button>
              <span className="w-px bg-line" />
              <button
                type="button"
                onClick={() => setFs(fs + 1)}
                aria-label={t.bigger}
                disabled={fs === 2}
                className="h-10 w-10 bg-white text-lg font-bold text-navy disabled:opacity-35"
              >
                A+
              </button>
            </div>
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.langBtn}
              className="liftb min-h-11 rounded-full border-[1.5px] border-navy bg-white px-3 font-semibold text-navy sm:px-3.5"
            >
              <span className="sm:hidden">{lang === "bn" ? "EN" : "বাং"}</span>
              <span className="hidden sm:inline">{t.langBtn}</span>
            </button>
            <a
              href="#book"
              onClick={() => open("chamber")}
              className="liftb hidden min-h-11 items-center rounded-full bg-brand px-5 font-semibold text-white hover:text-white md:inline-flex"
            >
              {t.bookNow}
            </a>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-label={t.menu}
              aria-expanded={menu}
              className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-line bg-white text-navy lg:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {menu && (
          <nav aria-label="Mobile" className="flex flex-col border-t border-[#E3EAF4] px-5 pb-4 pt-2 text-[1.05rem] font-semibold lg:hidden">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="flex min-h-12 items-center border-b border-[#EEF2F8] text-ink">
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2 sm:hidden">
              <span className="text-sm text-muted">{t.textSize}</span>
              <button type="button" onClick={() => setFs(fs - 1)} disabled={fs === 0} aria-label={t.smaller} className="h-10 w-10 rounded-full border border-line disabled:opacity-35">A−</button>
              <button type="button" onClick={() => setFs(fs + 1)} disabled={fs === 2} aria-label={t.bigger} className="h-10 w-10 rounded-full border border-line text-lg disabled:opacity-35">A+</button>
            </div>
            <a
              href="#book"
              onClick={() => {
                open("chamber");
                setMenu(false);
              }}
              className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-brand text-white hover:text-white"
            >
              {t.bookNow}
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
