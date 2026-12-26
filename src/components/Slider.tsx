"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Swipeable row built on native scroll snapping, so it feels right on every phone.
 * With `auto` the slides move by themselves until the visitor touches them.
 * `every` is the time between slides; with `resume` a touch only pauses them for a few seconds.
 */
export function useSlider(count: number, auto = false, { every = 4500, resume = false } = {}) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(auto);

  const go = useCallback((i: number, smooth = true) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: slide.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: smooth && !calm ? "smooth" : "instant" });
  }, []);

  // Which slide is showing. With `auto` copies of the first slides sit at the end, so the
  // last slide moves on to "the first" and we then jump back without anyone noticing.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let settle = 0;
    const at = () => {
      const a = el.children[0] as HTMLElement;
      const b = el.children[1] as HTMLElement | undefined;
      const step = b ? b.offsetLeft - a.offsetLeft : el.clientWidth;
      const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
      return end && !auto ? count - 1 : Math.round(el.scrollLeft / step);
    };
    const onScroll = () => {
      setIndex(at() % count);
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        if (auto && at() >= count) go(at() - count, false);
      }, 140);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.clearTimeout(settle);
    };
  }, [auto, count, go]);

  useEffect(() => {
    const el = track.current;
    if (!el || !playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false);
      return;
    }
    let visible = true;
    let holdUntil = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || Date.now() < holdUntil) return;
      const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
      go(Math.round(el.scrollLeft / step) + 1);
    }, every);
    const stop = () => {
      if (resume) holdUntil = Date.now() + 5000;
      else setPlaying(false);
    };
    el.addEventListener("pointerdown", stop);
    el.addEventListener("wheel", stop, { passive: true });
    return () => {
      io.disconnect();
      window.clearInterval(timer);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("wheel", stop);
    };
  }, [playing, go, every, resume]);

  // Turning the phone changes the slide width: stay on the same slide.
  const current = useRef(0);
  useEffect(() => {
    current.current = index;
  }, [index]);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let w = el.clientWidth;
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === w) return;
      w = el.clientWidth;
      go(current.current, false);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [go]);

  return { track, index, go, playing, setPlaying };
}

export function Dots({ count, index, go, label, dark = false }: { count: number; index: number; go: (i: number) => void; label: string; dark?: boolean }) {
  return (
    <span className="flex items-center">
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" onClick={() => go(i)} aria-label={`${label} ${i + 1}`} aria-current={i === index || undefined} className="flex h-11 w-6 items-center justify-center">
          <span
            className={`h-2 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
              i === index ? `w-5 ${dark ? "bg-sun" : "bg-navy"}` : `w-2 ${dark ? "bg-white/40" : "bg-[#B5C4DB]"}`
            }`}
          />
        </button>
      ))}
    </span>
  );
}
