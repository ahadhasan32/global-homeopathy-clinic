import nodemailer from "nodemailer";
import { fmtDay } from "./i18n";
import { normalizePhone } from "./validation";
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

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Number with country code, for call and WhatsApp links. */
function dialNumber(b: Booking): string {
  const p = normalizePhone(b.phone).replace(/[^\d+]/g, "");
  if (/^01\d{9}$/.test(p)) return `+88${p}`;
  return p.startsWith("+") ? p : `+${p.replace(/^00/, "")}`;
}

/** Tables and inline styles only: Gmail and Outlook ignore most other layout. */
function bookingHtml(b: Booking, where: string, rows: [string, string | null][]): string {
  const dial = dialNumber(b);
  const font = "font-family:'Hind Siliguri','Noto Sans Bengali','Nirmala UI',Vrinda,Arial,sans-serif;";
  const button = (href: string, label: string, bg: string, color: string, size: number) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" bgcolor="${bg}" style="border-radius:12px;"><a href="${href}" target="_blank" style="display:block;padding:15px 12px;${font}font-size:${size}px;line-height:1.4;font-weight:bold;color:${color};text-decoration:none;">${label}</a></td></tr></table>`;
  const details = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td valign="top" width="34%" style="padding:11px 8px 11px 0;border-bottom:1px solid #e3eaf4;${font}font-size:15px;color:#4a5b7c;">${k}</td><td valign="top" style="padding:11px 0;border-bottom:1px solid #e3eaf4;${font}font-size:16px;font-weight:bold;color:#13284a;word-break:break-word;">${esc(v!)}</td></tr>`,
    )
    .join("");
  const payment = b.trx_id
    ? `<tr><td style="padding:20px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td bgcolor="#fff4d9" style="padding:14px 16px;border-radius:12px;${font}font-size:15px;line-height:1.6;color:#13284a;">কল করার আগে bKash-এ মিলিয়ে নিন: <b>৳${b.amount}</b>, TrxID <b>${esc(b.trx_id)}</b></td></tr></table></td></tr>`
    : "";
  return `<!DOCTYPE html>
<html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>নতুন বুকিং</title></head>
<body style="margin:0;padding:0;background:#eef3fa;">
<div style="display:none;max-height:0;overflow:hidden;">${esc(`${b.patient_name}, ${b.phone}, ${where}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#eef3fa"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:560px;border-radius:18px;overflow:hidden;">
<tr><td bgcolor="#0e2240" style="padding:20px 28px;"><table role="presentation" cellpadding="0" cellspacing="0"><tr>
<td width="60" valign="middle"><img src="${site.url}/images/ghc-logo.png" width="52" height="52" alt="GHC" style="display:block;border:2px solid #ffffff;border-radius:50%;"></td>
<td valign="middle" style="padding-left:12px;${font}color:#ffffff;"><span style="font-size:18px;line-height:1.4;font-weight:bold;">গ্লোবাল হোমিওপ্যাথিক ক্লিনিক</span><br><span style="font-size:14px;color:#c5d3ea;">ডাঃ আনোয়ার এইচ বিশ্বাস</span></td>
</tr></table></td></tr>
<tr><td bgcolor="#ffd36b" style="padding:10px 28px;${font}font-size:16px;font-weight:bold;color:#0e2240;">নতুন বুকিং এসেছে</td></tr>
<tr><td style="padding:24px 28px 0;${font}">
<div style="font-size:26px;line-height:1.35;font-weight:bold;color:#1b3a66;word-break:break-word;">${esc(b.patient_name)}</div>
<div style="padding-top:4px;font-size:22px;line-height:1.4;"><a href="tel:${dial}" style="color:#1f5fae;text-decoration:none;font-weight:bold;">${esc(b.phone)}</a></div>
</td></tr>
${payment}
<tr><td style="padding:20px 28px 0;">${button(`tel:${dial}`, "কল করে নিশ্চিত করুন", "#1e8a5a", "#ffffff", 20)}</td></tr>
<tr><td style="padding:10px 28px 0;">${button(`https://wa.me/${dial.slice(1)}`, "WhatsApp-এ মেসেজ দিন", "#dce8f7", "#1b3a66", 16)}</td></tr>
<tr><td style="padding:18px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${details}</table></td></tr>
<tr><td style="padding:22px 28px 28px;"><p style="margin:0 0 10px;${font}font-size:15px;line-height:1.6;color:#4a5b7c;">কল শেষ হলে অ্যাডমিন পেজে সময়টি লিখে রাখুন।</p>${button(`${site.url}/admin`, "অ্যাডমিন পেজ খুলুন", "#1b3a66", "#ffffff", 16)}</td></tr>
</table>
<p style="margin:16px 0 0;${font}font-size:13px;line-height:1.6;color:#4a5b7c;">globalhomeopathyclinic.com থেকে স্বয়ংক্রিয়ভাবে পাঠানো</p>
</td></tr></table></body></html>`;
}

function bookingMessage(b: Booking): { subject: string; text: string; html: string } {
  const where = b.service === "tele" ? "অনলাইন চিকিৎসা" : CHAMBERS[b.chamber ?? "dhaka"];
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
    html: bookingHtml(b, where, rows.filter(([k]) => !["রোগীর নাম", "ফোন", "ফি", "bKash TrxID"].includes(k))),
  };
}

/** Everyone who gets a copy. Both settings can hold several addresses, separated by commas. */
function copies(): string[] {
  const all = `${process.env.BOOKING_EMAIL_CC ?? ""},${process.env.BOOKING_EMAIL_EXTRA ?? ""}`.split(",");
  return [...new Set(all.map((a) => a.trim().toLowerCase()).filter(Boolean))];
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
    const sent = await transport.sendMail({
      from: { name: "GHC Website", address: user },
      to: process.env.BOOKING_EMAIL_TO || site.email,
      cc: copies(), // set in Vercel: this repo is public
      ...bookingMessage(b),
    });
    if (sent.rejected.length) console.error(`[email] ${b.ref}: ${sent.rejected.length} recipient(s) rejected`);
  } catch (e) {
    const err = e as { code?: string; message?: string };
    console.error(`[email] failed for ${b.ref}:`, err.code ?? "", err.message ?? "");
  }
}
