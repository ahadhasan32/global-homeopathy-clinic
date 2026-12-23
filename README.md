# Global Homeopathic Clinic — globalhomeopathyclinic.com

Website and online booking for **Dr. Anwar H Biswas**, Global Homeopathic Clinic (Dhaka · Kushtia · Daulatpur · Telemedicine).

Built with **Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Supabase**, hosted on **Vercel**.

## What's in it

| Part | Where |
| --- | --- |
| Home page (Bangla first, English toggle, A−/A+ text size) | `src/app/page.tsx`, `src/components/*` |
| All page text, Bangla + English | `src/lib/i18n.ts` |
| Clinic settings: phone, fees, bKash number, YouTube IDs, social links, hidden sections | `src/lib/site.ts` |
| Chamber schedule (Kushtia = 2nd Friday, Daulatpur = 4th Friday, Dhaka other days) | `src/lib/schedule.ts` |
| Booking API (validates, saves, sends "booking received" SMS) | `src/app/api/bookings/route.ts` |
| Blog: public pages, and writing posts from `/admin` | `src/app/blog/`, `src/app/admin/BlogAdmin.tsx`, `supabase/migrations/0002_posts.sql` |
| Email to the clinic for each new booking | `src/lib/email.ts` |
| Admin page: list bookings, verify TrxID, set date + time (sends SMS), complete/cancel | `/admin` → `src/app/admin/page.tsx` |
| Day-of reminder SMS (runs 7:00 am Dhaka time) | `src/app/api/cron/reminders/route.ts`, `vercel.json` |
| Telemedicine counter (base 262 + real confirmed bookings) | `src/lib/stats.ts` |
| Database table | `supabase/migrations/0001_bookings.sql` |

## Booking flow

1. Patient picks **chamber + date** (or telemedicine + Bangladesh/abroad), enters details, pays.
   Today, payment is **bKash send money + TrxID**. Online bKash/card checkout shows "coming soon"
   until a gateway is connected (`site.onlinePaymentEnabled`).
2. The booking is saved with a reference like `GHC-261215-4821`, and the patient gets an SMS.
3. Staff open **/admin**, check the TrxID, set the date and time, press **Confirm** → patient gets the confirmation SMS.
4. On the appointment day at 7 am, the cron sends a reminder SMS.

## Setup

1. **Database**: in Supabase → SQL editor, run `supabase/migrations/0001_bookings.sql`.
2. **Environment variables**: copy `.env.example` and fill in the values (locally in `.env.local`, in production in Vercel).
3. **Run locally**:
   ```bash
   npm install
   npm run dev
   ```
4. **Deploy**: import the GitHub repo in Vercel, add the env vars, then add the domain
   `globalhomeopathyclinic.com` under Project → Settings → Domains and set the DNS records Vercel shows at your registrar.

## Before launch, fill in (`src/lib/site.ts` / `src/lib/i18n.ts`)

- `bkashNumber`: the bKash number patients send money to
- `fees.chamber`: chamber serial fee (0 = pay at the chamber)
- `youtube.introVideoId` and `youtube.videoIds`
- `social.*`: Facebook, YouTube, Instagram, Facebook review links
- Registration number, Dhaka chamber hours, Daulatpur street address (search for `[` in `i18n.ts`)
- Turn on `show.videos` / `show.reviews` when content is ready
