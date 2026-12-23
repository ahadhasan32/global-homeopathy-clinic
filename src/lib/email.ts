import nodemailer from "nodemailer";
import { fmtDay } from "./i18n";
import type { Booking } from "./db";
import { site } from "./site";

/**
 * Emails the clinic about each new booking.
 *
 * Uses Gmail by default: set SMTP_USER to the Gmail address and SMTP_PASSWORD to a
 * Google "app password" (not the normal Gmail password). Without them emails are
 * skipped, so bookings still work. SMTP_HOST / SMTP_PORT switch to another provider.
 */
const CHAMBERS = { dhaka: "ঢাকা চেম্বার", kushtia: "কুষ্টিয়া চেম্বার", daulatpur: "দৌলতপুর চেম্বার" };

function bookingText(b: Booking): { subject: string; text: string } {
  const where = b.service === "tele" ? "টেলিমেডিসিন" : CHAMBERS[b.chamber ?? "dhaka"];
  const date = b.appointment_date ? fmtDay("bn", b.appointment_date) : "";
  const rows: [string, string | null][] = [
    ["বুকিং নম্বর", b.ref],
    ["সেবা", where],
    ["তারিখ", date],
    ["রোগীর নাম", b.patient_name],
    ["ফোন", b.phone],
    ["বয়স", b.age],
    ["অবস্থান", b.location === "abroad" ? "বিদেশ" : b.location === "bd" ? "বাংলাদেশ" : null],
    ["সমস্যা", b.problem],
    ["ফি", b.amount > 0 ? `৳${b.amount}` : null],
    ["bKash TrxID", b.trx_id],
  ];
  return {
    subject: `নতুন বুকিং: ${b.patient_name}, ${[where, date].filter(Boolean).join(", ")} (${b.ref})`,
    text: [
      "ওয়েবসাইট থেকে নতুন বুকিং এসেছে।",
      "",
      ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
      "",
      `রোগীকে ${b.phone} নম্বরে কল করে সময় জানান।`,
      `সব বুকিং দেখুন: ${site.url}/admin`,
    ].join("\n"),
  };
}

/** Never throws: a mail problem must not break a saved booking. */
export async function sendBookingEmail(b: Booking): Promise<void> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (!user || !pass) {
    console.warn(`[email] skipped for ${b.ref}: SMTP_USER / SMTP_PASSWORD not set`);
    return;
  }
  const port = Number(process.env.SMTP_PORT) || 465;
  try {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port !== 587,
      requireTLS: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
    await transport.sendMail({
      from: { name: "GHC Website", address: user },
      to: process.env.BOOKING_EMAIL_TO || site.email,
      ...bookingText(b),
    });
  } catch (e) {
    const err = e as { code?: string; message?: string };
    console.error(`[email] failed for ${b.ref}:`, err.code ?? "", err.message ?? "");
  }
}
