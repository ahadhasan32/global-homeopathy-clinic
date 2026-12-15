"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries, type Dict, type Lang } from "@/lib/i18n";

type Ctx = {
  lang: Lang;
  t: Dict;
  toggleLang: () => void;
  fs: number;
  setFs: (n: number) => void;
};

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("bn");
  const [fs, setFsState] = useState(0);

  // Restore saved choices after the first render (the server always renders Bangla).
  useEffect(() => {
    try {
      const l = localStorage.getItem("ghc-lang");
      const f = Number(localStorage.getItem("ghc-fs") || 0);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (l === "en" || l === "bn") setLang(l);
      if (f >= 0 && f <= 2) setFsState(f);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("ghc-lang", lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.fs = String(fs);
    try {
      localStorage.setItem("ghc-fs", String(fs));
    } catch {}
  }, [fs]);

  const toggleLang = useCallback(() => setLang((l) => (l === "bn" ? "en" : "bn")), []);
  const setFs = useCallback((n: number) => setFsState(Math.max(0, Math.min(2, n))), []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], toggleLang, fs, setFs }), [lang, toggleLang, fs, setFs]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
