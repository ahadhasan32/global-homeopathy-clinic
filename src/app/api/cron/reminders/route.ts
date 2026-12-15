import { NextResponse } from "next/server";
import { db, type Booking } from "@/lib/db";
import { sendBookingSms } from "@/lib/sms";
import { todayDhaka } from "@/lib/schedule";

export const dynamic = "force-dynamic";

/**
 * Sends the day-of reminder SMS. Vercel Cron calls this every morning
 * (see vercel.json) with "Authorization: Bearer <CRON_SECRET>".
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const client = db();
  if (!client) return NextResponse.json({ error: "not-configured" }, { status: 503 });

  const today = todayDhaka();
  const { data, error } = await client
    .from("bookings")
    .select("*")
    .eq("status", "confirmed")
    .eq("confirmed_date", today)
    .is("reminder_sent_at", null)
    .limit(500);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  let sent = 0;
  for (const row of (data || []) as Booking[]) {
    const log = await sendBookingSms("reminder", row);
    await client
      .from("bookings")
      .update({ reminder_sent_at: new Date().toISOString(), sms_log: [...(row.sms_log || []), log] })
      .eq("id", row.id);
    if (log.ok) sent++;
  }
  return NextResponse.json({ date: today, found: data?.length ?? 0, sent });
}
