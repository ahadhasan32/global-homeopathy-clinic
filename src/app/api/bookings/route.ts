import { after, NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import { db, type Booking } from "@/lib/db";
import { sendBookingEmail } from "@/lib/email";
import { sendBookingSms } from "@/lib/sms";
import { isValidChamberDate, todayDhaka } from "@/lib/schedule";
import { site } from "@/lib/site";
import { isBdMobile, isIntlPhone, isTrxId, normalizePhone } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Body = {
  service?: unknown;
  chamber?: unknown;
  date?: unknown;
  location?: unknown;
  name?: unknown;
  phone?: unknown;
  age?: unknown;
  problem?: unknown;
  paymentMethod?: unknown;
  trxId?: unknown;
  lang?: unknown;
  website?: unknown;
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function makeRef(): string {
  const d = todayDhaka().replace(/-/g, "").slice(2); // YYMMDD
  return `GHC-${d}-${randomInt(1000, 10000)}`;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad-json" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this.
  if (str(body.website, 200)) return NextResponse.json({ ref: "GHC-OK" });

  const service = body.service === "tele" ? "tele" : body.service === "chamber" ? "chamber" : null;
  if (!service) return NextResponse.json({ error: "service" }, { status: 400 });

  const name = str(body.name, 120);
  const phone = normalizePhone(str(body.phone, 30));
  const age = str(body.age, 10);
  const problem = str(body.problem, 1000);
  const lang = body.lang === "en" ? "en" : "bn";
  if (name.length < 2) return NextResponse.json({ error: "name" }, { status: 400 });

  let chamber: Booking["chamber"] = null;
  let appointment_date: string | null = null;
  let location: Booking["location"] = null;

  if (service === "chamber") {
    const c = body.chamber;
    if (c !== "dhaka" && c !== "kushtia" && c !== "daulatpur") return NextResponse.json({ error: "chamber" }, { status: 400 });
    chamber = c;
    appointment_date = str(body.date, 10);
    if (!isValidChamberDate(c, appointment_date)) return NextResponse.json({ error: "date" }, { status: 400 });
    if (!isBdMobile(phone)) return NextResponse.json({ error: "phone" }, { status: 400 });
  } else {
    location = body.location === "abroad" ? "abroad" : "bd";
    const ok = location === "abroad" ? isIntlPhone(phone) : isBdMobile(phone);
    if (!ok) return NextResponse.json({ error: "phone" }, { status: 400 });
  }

  const amount = service === "tele" ? site.fees.telemedicine : site.fees.chamber;
  let payment_method: Booking["payment_method"] = "chamber";
  let trx_id: string | null = null;
  let payment_status: Booking["payment_status"] = "not_required";
  if (amount > 0) {
    // Only bKash send-money + TrxID is live; online bKash/card checkout comes with a payment gateway.
    payment_method = "send";
    trx_id = str(body.trxId, 20).toUpperCase();
    if (!isTrxId(trx_id)) return NextResponse.json({ error: "trx" }, { status: 400 });
    payment_status = "pending";
  }

  const client = db();
  if (!client) {
    console.error("[bookings] Database is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).");
    return NextResponse.json({ error: "not-configured" }, { status: 503 });
  }

  let inserted: Booking | null = null;
  for (let attempt = 0; attempt < 3 && !inserted; attempt++) {
    const { data, error } = await client
      .from("bookings")
      .insert({
        ref: makeRef(),
        service,
        chamber,
        appointment_date,
        location,
        patient_name: name,
        phone,
        age: age || null,
        problem: problem || null,
        lang,
        payment_method,
        trx_id,
        amount,
        payment_status,
      })
      .select("*")
      .single();
    if (!error) {
      inserted = data as Booking;
      break;
    }
    // 23505 = unique violation: retry with a new ref, but a reused TrxID is an error.
    if (error.code === "23505" && error.message.includes("trx")) {
      return NextResponse.json({ error: "trx-used" }, { status: 409 });
    }
    if (error.code !== "23505") {
      console.error("[bookings] insert failed", error.message);
      return NextResponse.json({ error: "db" }, { status: 500 });
    }
  }
  if (!inserted) return NextResponse.json({ error: "db" }, { status: 500 });

  // Sent after the response so the patient does not wait for the mail server.
  const saved = inserted;
  after(() => sendBookingEmail(saved));

  const log = await sendBookingSms("booked", inserted);
  await client.from("bookings").update({ sms_log: [log] }).eq("id", inserted.id);

  return NextResponse.json({ ref: inserted.ref });
}
