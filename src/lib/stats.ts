import { db } from "./db";
import { site } from "./site";

/** Telemedicine counter: the clinic's starting number plus real confirmed/completed online bookings. */
export async function getTelemedicineCount(): Promise<number> {
  const client = db();
  if (!client) return site.telemedicineBase;
  try {
    const { count, error } = await client
      .from("bookings")
      .select("id", { count: "exact", head: true })
      .eq("service", "tele")
      .in("status", ["confirmed", "completed"]);
    if (error) return site.telemedicineBase;
    return site.telemedicineBase + (count ?? 0);
  } catch {
    return site.telemedicineBase;
  }
}
