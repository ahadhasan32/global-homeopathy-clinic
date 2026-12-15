import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { db, type Booking } from "@/lib/db";
import { sendBookingSms } from "@/lib/sms";
import { parseIso } from "@/lib/schedule";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const client = db();
  if (!client) return NextResponse.json({ error: "not-configured" }, { status: 503 });

  const status = new URL(req.url).searchParams.get("status");
  let q = client.from("bookings").select("*").order("created_at", { ascending: false }).limit(200);
  if (status && ["pending", "confirmed", "completed", "cancelled"].includes(status)) q = q.eq("status", status);
  const { data, error } = await q;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ bookings: data });
}

type Patch = {
  id?: string;
  action?: "confirm" | "complete" | "cancel" | "verify-payment" | "reject-payment" | "resend";
  date?: string;
  time?: string;
  note?: string;
};

export async function PATCH(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const client = db();
  if (!client) return NextResponse.json({ error: "not-configured" }, { status: 503 });

  const body = (await req.json().catch(() => ({}))) as Patch;
  if (!body.id || !body.action) return NextResponse.json({ error: "bad-request" }, { status: 400 });

  const { data: current, error: getErr } = await client.from("bookings").select("*").eq("id", body.id).single();
  if (getErr || !current) return NextResponse.json({ error: "not-found" }, { status: 404 });
  const b = current as Booking;

  const update: Partial<Booking> = {};
  let smsKind: "confirmed" | null = null;

  switch (body.action) {
    case "confirm": {
      const date = (body.date || b.appointment_date || "").slice(0, 10);
      const time = (body.time || "").trim().slice(0, 40);
      if (!parseIso(date) || !time) return NextResponse.json({ error: "date-and-time-required" }, { status: 400 });
      update.status = "confirmed";
      update.confirmed_date = date;
      update.confirmed_time = time;
      update.reminder_sent_at = null;
      smsKind = "confirmed";
      break;
    }
    case "resend":
      if (b.status !== "confirmed") return NextResponse.json({ error: "not-confirmed" }, { status: 400 });
      smsKind = "confirmed";
      break;
    case "complete":
      update.status = "completed";
      break;
    case "cancel":
      update.status = "cancelled";
      break;
    case "verify-payment":
      update.payment_status = "verified";
      break;
    case "reject-payment":
      update.payment_status = "failed";
      break;
  }
  if (typeof body.note === "string") update.admin_note = body.note.slice(0, 500);

  const merged = { ...b, ...update } as Booking;
  if (smsKind) {
    const log = await sendBookingSms(smsKind, merged);
    update.sms_log = [...(b.sms_log || []), log];
  }

  const { data, error } = await client.from("bookings").update(update).eq("id", b.id).select("*").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ booking: data });
}
