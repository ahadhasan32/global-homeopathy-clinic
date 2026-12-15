"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { Chamber, Service } from "@/lib/site";

/** Lets any button on the page open the booking form with a preset choice. */
type Preset = { service: Service; chamber?: Chamber; nonce: number };

type Ctx = {
  preset: Preset;
  open: (service: Service, chamber?: Chamber) => void;
};

const BookingCtx = createContext<Ctx | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [preset, setPreset] = useState<Preset>({ service: "chamber", chamber: "dhaka", nonce: 0 });
  const open = useCallback((service: Service, chamber?: Chamber) => {
    setPreset((p) => ({ service, chamber, nonce: p.nonce + 1 }));
  }, []);
  const value = useMemo(() => ({ preset, open }), [preset, open]);
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>;
}

export function useBooking(): Ctx {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}
