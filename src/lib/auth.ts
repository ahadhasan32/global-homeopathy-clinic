import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { toLatinDigits } from "./i18n";

export const ADMIN_COOKIE = "ghc_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

/** Ignores spaces around a pasted password, and accepts digits typed on a Bangla keyboard. */
const clean = (s: string) => toLatinDigits(s.normalize("NFC")).trim();

function adminPassword(): string {
  return clean(process.env.ADMIN_PASSWORD ?? "");
}

/** Why nobody can log in, or null when a usable password is set. */
export function passwordProblem(): "not-configured" | "password-too-short" | null {
  const n = adminPassword().length;
  return n === 0 ? "not-configured" : n < 8 ? "password-too-short" : null;
}

function secret(): string | null {
  const s = process.env.ADMIN_SECRET || adminPassword();
  return s.length >= 8 ? s : null;
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(input: string): boolean {
  if (passwordProblem()) return false;
  return safeEqual(sign(clean(input), "pw"), sign(adminPassword(), "pw"));
}

export function makeToken(): string | null {
  const key = secret();
  if (!key) return null;
  const exp = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  return `${exp}.${sign(exp, key)}`;
}

export function verifyToken(token: string | undefined): boolean {
  const key = secret();
  if (!key || !token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig) return false;
  if (Number(exp) < Date.now() / 1000) return false;
  return safeEqual(sig, sign(exp, key));
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(ADMIN_COOKIE)?.value);
}

export const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: MAX_AGE,
};
