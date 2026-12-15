import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/** Server-side Supabase client with the service-role key. Never import from client code. */
export function db(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  if (!client) {
    client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  }
  return client;
}

export type Booking = {
  id: string;
  ref: string;
  created_at: string;
  service: "chamber" | "tele";
  chamber: "dhaka" | "kushtia" | "daulatpur" | null;
  appointment_date: string | null;
  location: "bd" | "abroad" | null;
  patient_name: string;
  phone: string;
  age: string | null;
  problem: string | null;
  lang: "bn" | "en";
  payment_method: "send" | "bkash" | "card" | "chamber";
  trx_id: string | null;
  amount: number;
  payment_status: "pending" | "verified" | "failed" | "not_required";
  status: "pending" | "confirmed" | "completed" | "cancelled";
  confirmed_date: string | null;
  confirmed_time: string | null;
  admin_note: string | null;
  sms_log: { at: string; kind: string; ok: boolean; info?: string }[];
  reminder_sent_at: string | null;
};
