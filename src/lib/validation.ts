import { toLatinDigits } from "./i18n";

export function normalizePhone(raw: string): string {
  return toLatinDigits(raw).replace(/[\s\-()]/g, "");
}

/** Bangladeshi mobile: 01XXXXXXXXX (also accepts +8801… / 8801…). */
export function isBdMobile(raw: string): boolean {
  const p = normalizePhone(raw).replace(/^\+?88(?=01)/, "");
  return /^01[3-9]\d{8}$/.test(p);
}

/** International number with country code, 8–15 digits. */
export function isIntlPhone(raw: string): boolean {
  return /^\+?\d{8,15}$/.test(normalizePhone(raw));
}

/** bKash IDs are 10 characters; bank apps (Bangla QR) use other lengths. */
export function isTrxId(raw: string): boolean {
  return /^[A-Z0-9]{6,20}$/.test(toLatinDigits(raw).trim().toUpperCase());
}
