/**
 * Chamber schedule.
 * - Kushtia: 2nd Friday of every month
 * - Daulatpur: 4th Friday of every month
 * - Dhaka: every other day
 *
 * Dates are handled as plain "YYYY-MM-DD" strings in Bangladesh time so the
 * server and browsers always agree.
 */
import type { Chamber } from "./site";

export const DISTRICT_WEEK: Record<Exclude<Chamber, "dhaka">, number> = {
  kushtia: 2,
  daulatpur: 4,
};

const pad = (n: number) => String(n).padStart(2, "0");

export function toIso(y: number, m: number, d: number): string {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}

/** Today's date in Bangladesh as YYYY-MM-DD. */
export function todayDhaka(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return parts; // en-CA gives YYYY-MM-DD
}

export function parseIso(iso: string): { y: number; m: number; d: number } | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]) - 1;
  const d = Number(match[3]);
  const dt = new Date(Date.UTC(y, m, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m || dt.getUTCDate() !== d) return null;
  return { y, m, d };
}

export function weekday(iso: string): number {
  const p = parseIso(iso);
  if (!p) return -1;
  return new Date(Date.UTC(p.y, p.m, p.d)).getUTCDay();
}

/** The nth Friday (1-based) of a month, as YYYY-MM-DD. */
export function nthFriday(y: number, m: number, n: number): string {
  const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
  const offset = (5 - first + 7) % 7;
  return toIso(y, m, 1 + offset + 7 * (n - 1));
}

/** Upcoming dates (today included) for a district chamber. */
export function upcomingDates(chamber: Exclude<Chamber, "dhaka">, count: number, from = todayDhaka()): string[] {
  const p = parseIso(from)!;
  const out: string[] = [];
  let y = p.y;
  let m = p.m;
  for (let i = 0; i < 36 && out.length < count; i++) {
    const d = nthFriday(y, m, DISTRICT_WEEK[chamber]);
    if (d >= from) out.push(d);
    m++;
    if (m > 11) {
      m = 0;
      y++;
    }
  }
  return out;
}

/** Which district chamber the doctor is at on this date, if any. */
export function districtOn(iso: string): Exclude<Chamber, "dhaka"> | null {
  if (weekday(iso) !== 5) return null;
  const p = parseIso(iso);
  if (!p) return null;
  const nth = Math.ceil(p.d / 7);
  if (nth === 2) return "kushtia";
  if (nth === 4) return "daulatpur";
  return null;
}

/** Can a chamber serial be booked for this chamber and date? */
export function isValidChamberDate(chamber: Chamber, iso: string, from = todayDhaka()): boolean {
  if (!parseIso(iso) || iso < from) return false;
  if (chamber === "dhaka") return districtOn(iso) === null;
  return districtOn(iso) === chamber;
}

/** The next district chamber visit across both district chambers. */
export function nextDistrictVisit(from = todayDhaka()): { chamber: Exclude<Chamber, "dhaka">; date: string } {
  const k = upcomingDates("kushtia", 1, from)[0];
  const d = upcomingDates("daulatpur", 1, from)[0];
  return k <= d ? { chamber: "kushtia", date: k } : { chamber: "daulatpur", date: d };
}
