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

/** Convert a BD number to 8801XXXXXXXXX for SMS gateways. */
export function toSmsNumber(raw: string): string | null {
  const p = normalizePhone(raw).replace(/^\+/, "");
  if (/^8801[3-9]\d{8}$/.test(p)) return p;
  if (/^01[3-9]\d{8}$/.test(p)) return "88" + p;
  return null;
}

export function isTrxId(raw: string): boolean {
  return /^[A-Z0-9]{8,12}$/.test(toLatinDigits(raw).trim().toUpperCase());
}
