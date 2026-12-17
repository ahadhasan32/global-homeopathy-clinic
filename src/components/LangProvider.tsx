"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries, type Dict, type Lang } from "@/lib/i18n";

type Ctx = {
  lang: Lang;
  t: Dict;
  toggleLang: () => void;
};

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("bn");

  // Restore the saved language after the first render (the server always renders Bangla).
  useEffect(() => {
    try {
      const l = localStorage.getItem("ghc-lang");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (l === "en" || l === "bn") setLang(l);
      // Drop the old text-size setting; the A−/A+ control has been removed.
      localStorage.removeItem("ghc-fs");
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

  const toggleLang = useCallback(() => setLang((l) => (l === "bn" ? "en" : "bn")), []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], toggleLang }), [lang, toggleLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
