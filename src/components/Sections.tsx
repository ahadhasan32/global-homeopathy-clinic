"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, WhatsAppIcon, YoutubeIcon } from "./Icons";
import { site } from "@/lib/site";

export function Videos() {
  const { t } = useLang();
  const ids = site.youtube.videoIds;
  const showVideos = site.show.videos && ids.length > 0;

  return (
    <section id="videos" className="bg-navy px-6 py-12 text-white">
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
              { href: site.social.instagram, label: "Instagram", icon: <InstagramIcon /> },
            ].map((s) => (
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

export function Reviews() {
  const { t } = useLang();
  return (
    <section id="reviews" className="px-6 py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
        {site.show.reviews && (
          <div>
            
            <h2 className="hd mt-1 text-[clamp(1.75rem,3vw,2.25rem)] font-bold">{t.revTitle}</h2>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-4 rounded-[28px] bg-marigold-soft px-8 py-7 text-ink">
          <span className="flex flex-col leading-snug">
            <span className="hd text-[1.4rem] font-bold">{t.fbTitle}</span>
            <span className="text-[0.98rem] text-muted">{t.fbSub}</span>
          </span>
          <a
            href={site.social.facebookReview}
            target="_blank"
            rel="noopener noreferrer"
            className="liftb inline-flex min-h-13 items-center gap-2.5 rounded-full bg-navy px-6 font-bold text-white hover:text-white"
          >
            <FacebookIcon size={20} />
            {t.fbBtn}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLang();
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="faq-title" className="mx-auto grid max-w-[1200px] gap-x-12 gap-y-6 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <h2 id="faq-title" className="hd text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-tight">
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
                    isOpen ? "rotate-45 bg-marigold text-indigo" : "bg-mist text-navy"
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
    <footer className="bg-indigo px-6 pb-28 pt-16 text-[#C5D3EA] md:pb-12">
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
            <a href={`tel:${site.serialPhone}`} className="inline-flex items-center gap-2 font-bold text-white hover:text-white">
              <PhoneIcon size={18} />
              {site.serialPhone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 font-semibold text-[#9FC6F2] hover:text-white">
              <MailIcon size={18} />
              {site.email}
            </a>
            <a href={site.social.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#9FC6F2] hover:text-white">
              <WhatsAppIcon size={18} />
              WhatsApp
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#9FC6F2] hover:text-white">
              <FacebookIcon size={18} />
              Facebook
            </a>
          </div>
          {(["dhaka", "kushtia", "daulatpur"] as const).map((c) => (
            <div key={c} className="flex flex-col gap-1.5 text-[0.95rem]">
              <span className="font-bold text-white">{t.chambers[c].name}</span>
              <span>{t.chambers[c].addr}</span>
              <span>{t.chambers[c].rule}</span>
              {c === "dhaka" && (
                <a href={site.maps.dhakaLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#9FC6F2] hover:text-white">
                  {t.directions}
                </a>
              )}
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

export function FloatingCall() {
  const { t } = useLang();
  return (
    <a
      href={`tel:${site.serialPhone}`}
      className="liftb fixed bottom-4 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-marigold pl-4 pr-5 font-bold text-indigo shadow-[0_10px_26px_rgba(14,34,64,0.35)] hover:text-indigo md:hidden"
    >
      <PhoneIcon />
      {t.fab}
    </a>
  );
}
