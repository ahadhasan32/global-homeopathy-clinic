"use client";

import { useCallback, useEffect, useState } from "react";
import type { Booking } from "@/lib/db";
import { fmtDay } from "@/lib/i18n";
import BlogAdmin from "./BlogAdmin";

const CHAMBER = { dhaka: "ঢাকা", kushtia: "কুষ্টিয়া", daulatpur: "দৌলতপুর" } as const;
const STATUS: Record<Booking["status"], { label: string; cls: string }> = {
  pending: { label: "অপেক্ষমাণ", cls: "bg-amber-100 text-amber-800" },
  confirmed: { label: "নিশ্চিত", cls: "bg-green-100 text-green-800" },
  completed: { label: "সম্পন্ন", cls: "bg-slate-200 text-slate-700" },
  cancelled: { label: "বাতিল", cls: "bg-red-100 text-red-700" },
};
const PAY: Record<Booking["payment_status"], string> = {
  pending: "পেমেন্ট যাচাই বাকি",
  verified: "পেমেন্ট যাচাই হয়েছে",
  failed: "পেমেন্ট সঠিক নয়",
  not_required: "চেম্বারে পরিশোধ",
};

const LOGIN_ERR: Record<string, string> = {
  "wrong-password": "পাসওয়ার্ড মেলেনি। “পাসওয়ার্ড দেখান” বক্সে টিক দিয়ে লেখাটি দেখে নিন, তারপর আবার চেষ্টা করুন।",
  "password-too-short": "Vercel-এ সেট করা ADMIN_PASSWORD ৮ অক্ষরের কম। অন্তত ৮ অক্ষরের পাসওয়ার্ড দিয়ে সাইট আবার প্রকাশ (redeploy) করুন।",
  "not-configured": "ADMIN_PASSWORD সেট করা হয়নি।",
};

function Login({ onDone }: { onDone: () => Promise<boolean> }) {
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="mx-auto mt-24 flex max-w-sm flex-col gap-4 rounded-2xl bg-white p-7 shadow"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setErr("");
        try {
          const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
          const data = await r.json().catch(() => ({}));
          if (!r.ok) setErr(LOGIN_ERR[data.error] ?? `ত্রুটি: ${r.status}`);
          else if (!(await onDone())) setErr("পাসওয়ার্ড ঠিক আছে, কিন্তু ব্রাউজার লগইন মনে রাখতে পারছে না। ব্রাউজারের কুকি (cookies) চালু করুন।");
        } catch {
          setErr("ইন্টারনেট সংযোগে সমস্যা। আবার চেষ্টা করুন।");
        }
        setBusy(false);
      }}
    >
      <h1 className="hd text-2xl font-bold text-navy">অ্যাডমিন লগইন</h1>
      <label className="flex flex-col gap-1.5 font-semibold">
        পাসওয়ার্ড
        <input type={show ? "text" : "password"} autoCapitalize="none" autoCorrect="off" spellCheck={false} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" className="min-h-12 rounded-lg border-[1.5px] border-line px-3 font-normal" />
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} className="h-5 w-5" />
        পাসওয়ার্ড দেখান
      </label>
      {err && <p role="alert" className="text-danger">{err}</p>}
      <button disabled={busy} className="min-h-12 rounded-lg bg-navy font-bold text-white disabled:opacity-60">{busy ? "…" : "লগইন"}</button>
    </form>
  );
}

function Card({ b, onChange }: { b: Booking; onChange: (b: Booking) => void }) {
  const [date, setDate] = useState(b.confirmed_date || b.appointment_date || "");
  const [time, setTime] = useState(b.confirmed_time || "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function act(action: string) {
    setBusy(true);
    setMsg("");
    const r = await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: b.id, action, date, time }),
    });
    const data = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok) {
      setMsg(data.error === "date-and-time-required" ? "তারিখ ও সময় দিন।" : `ত্রুটি: ${data.error || r.status}`);
      return;
    }
    onChange(data.booking);
    if (action === "confirm") setMsg("সময় সংরক্ষণ হয়েছে।");
  }

  const st = STATUS[b.status];
  const phoneDigits = b.phone.replace(/[^\d]/g, "");
  const wa = phoneDigits.startsWith("01") ? `88${phoneDigits}` : phoneDigits;

  return (
    <article className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col leading-snug">
          <span className="text-lg font-bold">{b.patient_name}{b.age ? `, ${b.age}` : ""}</span>
          <span className="text-sm text-muted">{b.ref} · {new Date(b.created_at).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })}</span>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${st.cls}`}>{st.label}</span>
      </div>
      <div className="grid grid-cols-1 gap-1 text-[0.95rem] sm:grid-cols-2">
        <span><b>সেবা:</b> {b.service === "tele" ? `অনলাইন চিকিৎসা (${b.location === "abroad" ? "বিদেশ" : "বাংলাদেশ"})` : `${CHAMBER[b.chamber ?? "dhaka"]} চেম্বার`}</span>
        <span><b>তারিখ:</b> {b.appointment_date ? fmtDay("bn", b.appointment_date) : "অ্যাডমিন ঠিক করবেন"}</span>
        <span><b>ফোন:</b> <a className="tabular-nums" href={`tel:${b.phone}`}>{b.phone}</a> · <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></span>
        <span><b>পেমেন্ট:</b> {b.amount ? `৳${b.amount}` : ""} {b.trx_id ? `· TrxID ${b.trx_id}` : ""} · {PAY[b.payment_status]}</span>
        {b.status === "confirmed" && <span className="sm:col-span-2"><b>নিশ্চিত সময়:</b> {b.confirmed_date ? fmtDay("bn", b.confirmed_date) : ""}, {b.confirmed_time}</span>}
        {b.problem && <span className="sm:col-span-2"><b>সমস্যা:</b> {b.problem}</span>}
      </div>

      {(b.status === "pending" || b.status === "confirmed") && (
        <div className="flex flex-wrap items-end gap-2 border-t border-line pt-3">
          <a href={`tel:${b.phone}`} className="inline-flex min-h-11 items-center rounded-lg bg-green-700 px-4 font-bold text-white hover:text-white">
            রোগীকে কল করুন
          </a>
          <label className="flex flex-col text-sm font-semibold">তারিখ
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="min-h-11 rounded-lg border border-line px-2 font-normal" />
          </label>
          <label className="flex flex-col text-sm font-semibold">সময়
            <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="যেমন: সন্ধ্যা ৬:৩০" className="min-h-11 rounded-lg border border-line px-2 font-normal" />
          </label>
          <button disabled={busy} onClick={() => act("confirm")} className="min-h-11 rounded-lg bg-navy px-4 font-bold text-white disabled:opacity-60">
            {b.status === "confirmed" ? "সময় বদলান" : "সময় নিশ্চিত করুন"}
          </button>
        </div>
      )}
      <div className="flex flex-wrap gap-2 text-sm">
        {b.trx_id && b.payment_status === "pending" && (
          <>
            <button disabled={busy} onClick={() => act("verify-payment")} className="min-h-10 rounded-lg bg-green-700 px-3 font-semibold text-white">পেমেন্ট সঠিক</button>
            <button disabled={busy} onClick={() => act("reject-payment")} className="min-h-10 rounded-lg border border-red-300 px-3 font-semibold text-red-700">পেমেন্ট পাওয়া যায়নি</button>
          </>
        )}
        {b.status === "confirmed" && <button disabled={busy} onClick={() => act("complete")} className="min-h-10 rounded-lg border border-line px-3 font-semibold">সম্পন্ন</button>}
        {(b.status === "pending" || b.status === "confirmed") && <button disabled={busy} onClick={() => act("cancel")} className="min-h-10 rounded-lg border border-line px-3 font-semibold text-red-700">বাতিল</button>}
      </div>
      {msg && <p className="text-sm font-semibold text-brand">{msg}</p>}
    </article>
  );
}

export default function AdminPage() {
  const [state, setState] = useState<"loading" | "login" | "ready" | "error">("loading");
  const [rows, setRows] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"" | Booking["status"]>("pending");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"bookings" | "blog">("bookings");
  const loggedOut = useCallback(() => setState("login"), []);

  /** False when the server does not see a login. */
  const load = useCallback(async () => {
    const r = await fetch(`/api/admin/bookings${filter ? `?status=${filter}` : ""}`, { cache: "no-store" });
    if (r.status === 401) {
      setState("login");
      return false;
    }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      setError(data.error === "not-configured" ? "ডাটাবেস সংযুক্ত নয় (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)।" : String(data.error || r.status));
      setState("error");
      return true;
    }
    setRows(data.bookings);
    setState("ready");
    return true;
  }, [filter]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  if (state === "login") return <Login onDone={load} />;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="hd text-2xl font-bold text-navy">{tab === "blog" ? "ব্লগ" : "বুকিং তালিকা"}</h1>
        <div className="flex gap-2">
          <button onClick={() => setTab(tab === "blog" ? "bookings" : "blog")} className="min-h-10 rounded-lg bg-marigold px-4 font-bold text-indigo">
            {tab === "blog" ? "বুকিং তালিকা" : "ব্লগ লিখুন"}
          </button>
          {tab === "bookings" && <button onClick={load} className="min-h-10 rounded-lg border border-line bg-white px-3 font-semibold">রিফ্রেশ</button>}
          <button
            onClick={async () => {
              await fetch("/api/admin/logout", { method: "POST" });
              setState("login");
            }}
            className="min-h-10 rounded-lg border border-line bg-white px-3 font-semibold"
          >
            লগআউট
          </button>
        </div>
      </div>
      {tab === "blog" && state !== "loading" && <BlogAdmin onLoggedOut={loggedOut} />}
      {tab === "bookings" && (
        <>
      <div className="flex flex-wrap gap-2">
        {([["pending", "অপেক্ষমাণ"], ["confirmed", "নিশ্চিত"], ["completed", "সম্পন্ন"], ["cancelled", "বাতিল"], ["", "সব"]] as const).map(([k, l]) => (
          <button key={k || "all"} onClick={() => setFilter(k)} className={`min-h-10 rounded-full px-4 font-semibold ${filter === k ? "bg-navy text-white" : "border border-line bg-white"}`}>
            {l}
          </button>
        ))}
      </div>
      {state === "loading" && <p>লোড হচ্ছে…</p>}
      {state === "error" && <p className="text-danger">{error}</p>}
      {state === "ready" && rows.length === 0 && <p className="text-muted">কোনো বুকিং নেই।</p>}
      {state === "ready" && rows.map((b) => <Card key={b.id} b={b} onChange={(nb) => setRows((rs) => rs.map((x) => (x.id === nb.id ? nb : x)))} />)}
        </>
      )}
    </div>
  );
}
