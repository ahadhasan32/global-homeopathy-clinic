import { toSmsNumber } from "./validation";
import { fmtDay } from "./i18n";
import type { Booking } from "./db";
import { site } from "./site";

/**
 * SMS through BulkSMSBD (https://bulksmsbd.net). Set SMS_API_KEY and SMS_SENDER_ID
 * in the environment. Without them, messages are skipped and logged, so the rest
 * of the booking flow still works.
 *
 * To use another Bangladeshi gateway (SSL Wireless, Alpha SMS, …) replace sendRaw().
 */
async function sendRaw(number: string, message: string): Promise<{ ok: boolean; info: string }> {
  const apiKey = process.env.SMS_API_KEY;
  const sender = process.env.SMS_SENDER_ID;
  if (!apiKey || !sender) return { ok: false, info: "sms-not-configured" };

  const body = new URLSearchParams({ api_key: apiKey, senderid: sender, number, message, type: "text" });
  try {
    const res = await fetch("https://bulksmsbd.net/api/smsapi", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    });
    const text = (await res.text()).slice(0, 200);
    // BulkSMSBD answers {"response_code":202,...} on success.
    const ok = res.ok && /"response_code"\s*:\s*202/.test(text);
    return { ok, info: text };
  } catch (e) {
    return { ok: false, info: e instanceof Error ? e.message : "network-error" };
  }
}

export type SmsKind = "booked" | "confirmed" | "reminder";

function messageFor(kind: SmsKind, b: Booking): string {
  const bn = b.lang !== "en";
  const where =
    b.service === "tele"
      ? bn ? "টেলিমেডিসিন" : "telemedicine"
      : bn
        ? { dhaka: "ঢাকা চেম্বার", kushtia: "কুষ্টিয়া চেম্বার", daulatpur: "দৌলতপুর চেম্বার" }[b.chamber ?? "dhaka"]
        : { dhaka: "Dhaka chamber", kushtia: "Kushtia chamber", daulatpur: "Daulatpur chamber" }[b.chamber ?? "dhaka"];
  const date = b.confirmed_date || b.appointment_date;
  const when = [date ? fmtDay(bn ? "bn" : "en", date) : "", b.confirmed_time || ""].filter(Boolean).join(", ");

  if (kind === "booked") {
    return bn
      ? `GHC: ${b.patient_name}, আপনার ${where} বুকিং (${b.ref}) গ্রহণ করা হয়েছে। সময় নিশ্চিত হলে এসএমএসে জানানো হবে। ${site.serialPhone}`
      : `GHC: ${b.patient_name}, your ${where} booking (${b.ref}) is received. We will SMS you once the time is confirmed. ${site.serialPhone}`;
  }
  if (kind === "confirmed") {
    return bn
      ? `GHC: ${b.patient_name}, আপনার ${where} অ্যাপয়েন্টমেন্ট নিশ্চিত: ${when}। বুকিং ${b.ref}। ${site.serialPhone}`
      : `GHC: ${b.patient_name}, your ${where} appointment is confirmed: ${when}. Booking ${b.ref}. ${site.serialPhone}`;
  }
  return bn
    ? `GHC রিমাইন্ডার: আজ আপনার ${where} অ্যাপয়েন্টমেন্ট${b.confirmed_time ? `, ${b.confirmed_time}` : ""}। বুকিং ${b.ref}। ${site.serialPhone}`
    : `GHC reminder: your ${where} appointment is today${b.confirmed_time ? ` at ${b.confirmed_time}` : ""}. Booking ${b.ref}. ${site.serialPhone}`;
}

/** Sends an SMS for a booking and returns a log entry. Never throws. */
export async function sendBookingSms(kind: SmsKind, b: Booking) {
  const number = toSmsNumber(b.phone);
  const at = new Date().toISOString();
  if (!number) return { at, kind, ok: false, info: "not-a-bd-number" };
  const r = await sendRaw(number, messageFor(kind, b));
  return { at, kind, ok: r.ok, info: r.info };
}
