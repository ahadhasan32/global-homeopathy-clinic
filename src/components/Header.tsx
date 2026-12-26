"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { CloseIcon, MenuIcon } from "./Icons";
import { site } from "@/lib/site";
import { useBooking } from "./BookingContext";

export default function Header() {
  const { t, lang, toggleLang } = useLang();
  const { open } = useBooking();
  const [menu, setMenu] = useState(false);

  // On the blog, section links go back to the home page.
  const home = usePathname() === "/" ? "" : "/";

  const links = [
    { href: `${home}#about`, label: t.nav.about },
    { href: `${home}#chambers`, label: t.nav.chambers },
    { href: `${home}#tele`, label: t.nav.tele },
    ...(site.show.videos ? [{ href: `${home}#videos`, label: t.nav.videos }] : []),
    { href: `${home}#patients`, label: t.nav.patients },
    { href: "/gallery", label: t.nav.photos },
    { href: "/blog", label: t.nav.blog },
  ];

  return (
    <>
      <div className="hidden bg-indigo text-[#C5D3EA] text-sm md:block short:hidden">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between items-center gap-x-6 px-6">
          <span>{t.topLeft}</span>
          <a href={`tel:${site.serialPhone}`} className="inline-flex min-h-11 items-center font-semibold text-white hover:text-white lg:min-h-9">
            {t.serialLbl} {site.serialPhone}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-line/70 bg-white max-md:short:static">
        <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-2.5 sm:px-5 xl:gap-6">
          <a href={home || "#top"} className="flex min-w-0 items-center gap-2.5 text-ink sm:gap-3">
            <Image src="/images/ghc-logo.png" alt={t.clinic} width={46} height={46} priority className="h-10 w-10 sm:h-[46px] sm:w-[46px]" />
            <span className="flex flex-col leading-tight">
              <span className="hd text-[0.9rem] tiny:text-[0.8rem] font-bold text-navy sm:text-[1.05rem] lg:whitespace-nowrap">{t.clinic}</span>
              <span className="text-[0.75rem] text-muted sm:text-[0.8rem]">{t.drName}</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden flex-1 justify-center gap-x-3.5 whitespace-nowrap text-[0.95rem] font-medium lg:flex xl:gap-x-6 xl:text-base">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="relative py-1 text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-sun after:transition-transform hover:text-navy hover:after:scale-x-100">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex flex-none items-center gap-2">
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
              href={`${home}#book`}
              onClick={() => open("chamber")}
              className="liftb hidden min-h-11 items-center rounded-full bg-sun px-5 font-bold text-indigo hover:text-indigo md:inline-flex"
            >
              {t.bookNow}
            </a>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-label={menu ? t.close : t.menu}
              aria-expanded={menu}
              className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-line bg-white text-navy lg:hidden"
            >
              {menu ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {menu && (
          <nav aria-label="Mobile" className="flex max-h-[calc(100svh-66px)] flex-col overflow-y-auto overscroll-contain border-t border-[#E3EAF4] bg-white px-5 pb-24 pt-2 text-[1.05rem] font-semibold md:pb-5 lg:hidden">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenu(false)} className="flex min-h-12 flex-none items-center border-b border-[#EEF2F8] text-ink">
                {l.label}
              </a>
            ))}
            <a
              href={`${home}#book`}
              onClick={() => {
                open("chamber");
                setMenu(false);
              }}
              className="mt-3 flex min-h-12 flex-none items-center justify-center rounded-full bg-sun font-bold text-indigo hover:text-indigo"
            >
              {t.bookNow}
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
