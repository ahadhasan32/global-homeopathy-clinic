"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useBooking } from "./BookingContext";
import { useLang } from "./LangProvider";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon, YoutubeIcon } from "./Icons";
import { site } from "@/lib/site";

export function Videos() {
  const { t } = useLang();
  const ids = site.youtube.videoIds;
  const showVideos = site.show.videos && ids.length > 0;

  return (
    <section id="videos" className="bg-navy px-5 py-10 text-white md:px-6 md:py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        {showVideos && (
          <>
            <div>
              
              <h2 className="hd mt-1 text-[clamp(1.75rem,3vw,2.25rem)] font-bold">{t.vidTitle}</h2>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {ids.map((id) => (
                <div key={id} className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
                    title="YouTube video"
                    loading="lazy"
                    allow="encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>
          </>
        )}
        <div className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-4 ${showVideos ? "border-t border-white/20 pt-6" : ""}`}>
          <span className="flex flex-col leading-snug">
            <span className="hd text-2xl font-bold">{t.followTitle}</span>
            <span className="text-base text-[#C5D3EA]">{t.followSub}</span>
          </span>
          <div className="flex flex-wrap gap-2.5">
            {[
              { href: site.social.whatsapp, label: "WhatsApp", icon: <WhatsAppIcon /> },
              { href: site.social.facebook, label: "Facebook", icon: <FacebookIcon /> },
              { href: site.social.youtube, label: "YouTube", icon: <YoutubeIcon /> },
              // Hidden until site.social.instagram points at a real page.
              { href: site.social.instagram, label: "Instagram", icon: <InstagramIcon /> },
            ].filter((s) => new URL(s.href).pathname !== "/").map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="liftb inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 font-bold text-white hover:border-white hover:text-white"
              >
                {s.icon}
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="faq-title" className="mx-auto grid max-w-[1200px] gap-x-12 gap-y-6 px-5 py-14 md:px-6 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <h2 id="faq-title" className="hd text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight">
        {t.faqTitle}
      </h2>
      <div className="flex flex-col border-t border-line">
        {t.faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-b border-line">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-[1.1rem] font-semibold text-ink"
              >
                {f.q}
                <span
                  aria-hidden
                  className={`flex h-9 w-9 flex-none items-center justify-center rounded-full text-xl transition-[transform,background-color,color] duration-300 motion-reduce:transition-none ${
                    isOpen ? "rotate-45 bg-sun text-indigo" : "bg-mist text-navy"
                  }`}
                >
                  +
                </span>
              </button>
              <div id={`faq-${i}`} className="accordion" data-open={isOpen}>
                <div>
                  <p className="max-w-[62ch] pb-5 pr-12 text-[1.02rem] text-muted">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-indigo px-5 pb-[calc(84px+env(safe-area-inset-bottom))] pt-12 md:px-6 md:pt-16 text-[#C5D3EA] md:pb-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Image src="/images/ghc-logo.png" alt={t.clinic} width={56} height={56} className="rounded-full bg-white p-0.5" />
            <span className="hd text-lg font-bold text-white">{t.clinic}</span>
            <span className="text-[0.95rem]">
              {t.drName} · {t.degrees}
              <br />
              {t.regNo}
            </span>
            <a href={`tel:${site.serialPhone}`} className="-my-1.5 inline-flex min-h-11 items-center gap-2 font-bold text-white hover:text-white">
              <PhoneIcon size={18} />
              {site.serialPhone}
            </a>
            <a href={`mailto:${site.email}`} className="-my-1.5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#9FC6F2] hover:text-white">
              <MailIcon size={18} />
              {site.email}
            </a>
            <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" className="-my-1.5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#9FC6F2] hover:text-white">
              <WhatsAppIcon size={18} />
              WhatsApp
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="-my-1.5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#9FC6F2] hover:text-white">
              <FacebookIcon size={18} />
              Facebook
            </a>
          </div>
          {(["dhaka", "kushtia", "daulatpur"] as const).map((c) => (
            <div key={c} className="flex flex-col gap-1.5 text-[0.95rem]">
              <span className="font-bold text-white">{t.chambers[c].name}</span>
              <span>{t.chambers[c].addr}</span>
              <span>{t.chambers[c].rule}</span>
              <a href={site.maps[c]} target="_blank" rel="noopener noreferrer" className="-mt-1.5 inline-flex min-h-11 items-center self-start font-semibold text-[#9FC6F2] hover:text-white">
                {t.directions}
              </a>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5 text-sm text-[#A9BEDD]">
          <span>{t.copy}</span>
          <span>{t.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}

/**
 * Phones only: call, WhatsApp and booking always within thumb reach. A full-width bar with its own
 * space at the bottom of the page, so it never sits on top of a card. It steps aside while the
 * booking form is on screen, because the form has its own buttons.
 */
export function BottomBar() {
  const { t } = useLang();
  const { open } = useBooking();
  const [away, setAway] = useState(false);
  const home = usePathname() === "/" ? "" : "/";

  useEffect(() => {
    const form = document.getElementById("book");
    if (!form) return;
    const io = new IntersectionObserver(([e]) => setAway(e.isIntersecting), { rootMargin: "-35% 0px -20% 0px" });
    io.observe(form);
    return () => io.disconnect();
  }, []);

  const item = "flex min-h-[60px] min-w-0 items-center justify-center gap-2 px-1 text-[0.98rem] font-bold leading-tight tiny:gap-1.5 tiny:text-[0.86rem] max-md:short:min-h-[50px]";
  return (
    <nav
      aria-label={t.bookNow}
      inert={away}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] transition-transform duration-300 motion-reduce:transition-none md:hidden ${away ? "translate-y-full" : ""}`}
    >
      <div className="grid grid-cols-[1fr_1.15fr_1.35fr]">
        <a href={`tel:${site.serialPhone}`} className={`${item} text-navy hover:text-navy`}>
          <PhoneIcon size={20} className="flex-none" />
          {t.barCall}
        </a>
        <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" className={`${item} border-l border-line text-wa hover:text-wa`}>
          <WhatsAppIcon size={20} className="flex-none" />
          WhatsApp
        </a>
        <a href={`${home}#book`} onClick={() => open("chamber")} className={`${item} bg-sun text-indigo hover:text-indigo`}>
          {t.barBook}
        </a>
      </div>
    </nav>
  );
}
