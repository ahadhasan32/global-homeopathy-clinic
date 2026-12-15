"use client";

import Image from "next/image";
import { useState } from "react";
import { useLang } from "./LangProvider";
import { FacebookIcon, InstagramIcon, MailIcon, PhoneIcon, YoutubeIcon } from "./Icons";
import { site } from "@/lib/site";

export function Videos() {
  const { t } = useLang();
  const ids = site.youtube.videoIds;
  const showVideos = site.show.videos && ids.length > 0;

  return (
    <section id="videos" className="hero-bg px-6 py-14 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-7">
        {showVideos && (
          <>
            <div>
              <span className="text-[0.95rem] font-semibold text-[#A9C6EE]">{t.vidEyebrow}</span>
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
              { href: site.social.facebook, label: "Facebook", icon: <FacebookIcon className="text-[#1868D8]" /> },
              { href: site.social.youtube, label: "YouTube", icon: <YoutubeIcon /> },
              { href: site.social.instagram, label: "Instagram", icon: <InstagramIcon /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="liftb inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-4.5 font-bold text-navy hover:text-navy"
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
    <section id="reviews" className="bg-gradient-to-b from-[#F8FBFE] to-mist px-6 py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
        {site.show.reviews && (
          <div>
            <span className="text-[0.95rem] font-semibold text-brand">{t.revEyebrow}</span>
            <h2 className="hd mt-1 text-[clamp(1.75rem,3vw,2.25rem)] font-bold">{t.revTitle}</h2>
          </div>
        )}
        <div className="navy-grad flex flex-wrap items-center justify-between gap-x-7 gap-y-4 rounded-[20px] px-7 py-6 text-white">
          <span className="flex flex-col leading-snug">
            <span className="hd text-[1.4rem] font-bold">{t.fbTitle}</span>
            <span className="text-[0.95rem] text-[#D3DEEF]">{t.fbSub}</span>
          </span>
          <a
            href={site.social.facebookReview}
            target="_blank"
            rel="noopener noreferrer"
            className="liftb inline-flex min-h-13 items-center gap-2.5 rounded-xl bg-white px-5 font-bold text-navy hover:text-navy"
          >
            <FacebookIcon size={20} className="text-[#1868D8]" />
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
    <section aria-labelledby="faq-title" className="mx-auto flex max-w-[900px] flex-col gap-3 px-6 py-16">
      <span className="text-[0.95rem] font-semibold text-brand">{t.faqEyebrow}</span>
      <h2 id="faq-title" className="hd mb-1 text-[clamp(1.6rem,3vw,2rem)] font-bold">
        {t.faqTitle}
      </h2>
      {t.faqs.map((f, i) => (
        <div key={f.q} className="lift rounded-[14px] border border-[#DCE5F2] bg-white">
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
            className="flex min-h-14 w-full items-center justify-between gap-3 px-4.5 py-3.5 text-left text-[1.05rem] font-semibold text-ink"
          >
            {f.q}
            <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-mist text-xl text-brand">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="px-4.5 pb-4 text-base text-muted">{f.a}</p>}
        </div>
      ))}
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-gradient-to-b from-[#1E3A62] to-navy-deep px-6 pb-28 pt-14 text-[#C5D3EA]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Image src="/images/ghc-logo.png" alt={t.clinic} width={56} height={56} className="rounded-full ring-2 ring-white/25" />
            <span className="hd text-lg font-bold text-white">{t.clinic}</span>
            <span className="text-[0.95rem]">
              {t.drName} · {t.degrees}
            </span>
            <a href={`tel:${site.serialPhone}`} className="inline-flex items-center gap-2 font-bold text-white hover:text-white">
              <PhoneIcon size={18} />
              {site.serialPhone}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 font-semibold text-[#9FC6F2] hover:text-white">
              <MailIcon size={18} />
              {site.email}
            </a>
          </div>
          {(["dhaka", "kushtia", "daulatpur"] as const).map((c) => (
            <div key={c} className="flex flex-col gap-1.5 text-[0.95rem]">
              <span className="font-bold text-white">{t.chambers[c].name}</span>
              <span>{t.chambers[c].addr}</span>
              <span>{t.chambers[c].rule}</span>
              {c === "dhaka" && (
                <a href={site.maps.dhakaLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#9FC6F2] hover:text-white">
                  {t.directions} →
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
      className="liftb fixed bottom-4 right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-navy pl-4 pr-5 font-bold text-white shadow-[0_8px_22px_rgba(23,41,74,0.3)] hover:text-white"
    >
      <PhoneIcon />
      {t.fab}
    </a>
  );
}
