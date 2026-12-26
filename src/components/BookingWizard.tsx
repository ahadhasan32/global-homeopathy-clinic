"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";
import { useBooking } from "./BookingContext";
import { CalendarIcon, CheckIcon, ClockIcon, PhoneIcon } from "./Icons";
import { fmtDay, money, num, toLatinDigits } from "@/lib/i18n";
import { districtOn, isValidChamberDate, todayDhaka, upcomingDates } from "@/lib/schedule";
import { site, type Chamber, type Service } from "@/lib/site";
import { isBdMobile, isIntlPhone, isTrxId } from "@/lib/validation";

type PayMethod = "bkash" | "card" | "send";

const field =
  "min-h-12 w-full rounded-[10px] border-[1.5px] bg-white px-3.5 text-base font-normal text-ink placeholder:text-[#8A97B0]";

function Choice({
  on,
  onClick,
  label,
  hint,
  disabled,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={`liftb flex min-h-14 flex-col items-center justify-center rounded-xl border-[1.5px] px-2 py-1.5 leading-tight font-bold tiny:px-1 tiny:text-[0.92rem] disabled:cursor-not-allowed disabled:opacity-50 ${
        on ? "border-navy bg-navy text-white" : "border-[#C9D6EA] bg-white text-navy"
      }`}
    >
      <span>{label}</span>
      {hint && <span className="text-xs font-medium opacity-85">{hint}</span>}
    </button>
  );
}

export default function BookingWizard() {
  const { t, lang } = useLang();
  const { preset } = useBooking();

  const [service, setService] = useState<Service>("chamber");
  const [step, setStep] = useState(1);
  const [chamber, setChamber] = useState<Chamber>("dhaka");
  const [dhakaDate, setDhakaDate] = useState("");
  const [fixedIdx, setFixedIdx] = useState(0);
  const [loc, setLoc] = useState<"bd" | "abroad">("bd");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [problem, setProblem] = useState("");
  const [pay, setPay] = useState<PayMethod>("send");
  const [trx, setTrx] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverErr, setServerErr] = useState(false);
  const [doneRef, setDoneRef] = useState<string | null>(null);

  // Buttons elsewhere on the page preset the form.
  useEffect(() => {
    if (preset.nonce === 0) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setService(preset.service);
    if (preset.chamber) setChamber(preset.chamber);
    setFixedIdx(0);
    setStep(1);
    setTried(false);
    setDoneRef(null);
  }, [preset]);

  const tele = service === "tele";
  const isDhaka = chamber === "dhaka";
  const today = todayDhaka();
  const fixedDates: string[] = chamber === "dhaka" ? [] : upcomingDates(chamber, 3, today);
  const date = tele ? "" : isDhaka ? dhakaDate : fixedDates[fixedIdx] ?? "";
  const blocked = !tele && isDhaka && !!dhakaDate && districtOn(dhakaDate) !== null;
  const dateOk = tele || (!!date && isValidChamberDate(chamber, date, today));
  const intl = tele && loc === "abroad";
  const phoneOk = intl ? isIntlPhone(phone) : isBdMobile(phone);
  const nameOk = name.trim().length > 1;
  const amount = tele ? site.fees.telemedicine : site.fees.chamber;
  const needsPayment = amount > 0;
  const trxOk = !needsPayment || pay !== "send" || isTrxId(trx);
  const stepOk = step === 1 ? dateOk : step === 2 ? nameOk && phoneOk : trxOk;

  const totalSteps = needsPayment ? 3 : 2;
  const labels = (tele ? t.stepsTele : t.stepsCh).slice(0, totalSteps);
  const where = tele ? `${t.tabTele} · ${loc === "abroad" ? t.abroad : t.inBd}` : t.chambers[chamber].name;
  const when = tele ? t.teleTimeNote.split(/[।.]/)[0] : date ? fmtDay(lang, date) : "";

  function switchService(s: Service) {
    setService(s);
    setStep(1);
    setTried(false);
    setDoneRef(null);
  }

  async function next() {
    if (!stepOk) {
      setTried(true);
      // The error may be above the visible part of the screen: take the patient to it.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const bad = document.querySelector<HTMLElement>('#book [aria-invalid="true"]');
          bad?.scrollIntoView({ block: "center" });
          bad?.focus({ preventScroll: true });
        }),
      );
      return;
    }
    setTried(false);
    if (step < totalSteps) {
      setStep(step + 1);
      return;
    }
    setSending(true);
    setServerErr(false);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          chamber: tele ? null : chamber,
          date: tele ? null : date,
          location: tele ? loc : null,
          name: name.trim(),
          phone: toLatinDigits(phone).trim(),
          age: toLatinDigits(age).trim(),
          problem: problem.trim(),
          paymentMethod: needsPayment ? pay : "chamber",
          trxId: needsPayment && pay === "send" ? toLatinDigits(trx).trim().toUpperCase() : null,
          lang,
          website,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ref) throw new Error("failed");
      setDoneRef(data.ref);
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setServerErr(true);
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setDoneRef(null);
    setStep(1);
    setName("");
    setPhone("");
    setAge("");
    setProblem("");
    setTrx("");
    setDhakaDate("");
  }

  const border = (bad: boolean) => (bad ? "border-danger" : "border-[#C9D6EA]");

  return (
    <section id="book" className="bg-mist px-4 py-12 md:px-6 md:py-20">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 md:flex-row md:flex-wrap md:gap-9">
        {/* On phones the form comes straight after the heading; the steps and the call button follow it */}
        <div className="contents min-w-0 md:flex md:flex-[1_1_300px] md:flex-col md:gap-4">
          <h2 className="hd px-1 md:px-0 text-[clamp(1.7rem,3.4vw,2.6rem)] font-bold leading-tight">{t.bookTitle}</h2>
          <p className="-mt-2 px-1 text-muted md:mt-0 md:px-0">{t.bookSub}</p>
          <ol className="order-2 mt-3 flex flex-col gap-3 px-1 md:order-none md:mt-1 md:px-0">
            {t.howSteps.map((h, i) => (
              <li key={h.a} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-sun text-sm font-bold text-indigo">{num(lang, i + 1)}</span>
                <span className="flex flex-col leading-snug">
                  <span className="font-bold">{h.a}</span>
                  <span className="text-sm text-muted">{h.b}</span>
                </span>
              </li>
            ))}
          </ol>
          <a
            href={`tel:${site.serialPhone}`}
            className="order-2 mt-1 flex items-center gap-3 rounded-full border border-line md:order-none bg-white px-4 py-3.5 font-semibold text-ink hover:text-ink"
          >
            <PhoneIcon className="text-brand" />
            {t.callBook}
          </a>
        </div>

        <div className="order-1 flex w-full min-w-0 md:order-none md:w-auto md:flex-[1.5_1_480px] flex-col gap-5 rounded-[28px] border border-line bg-white p-[clamp(18px,3vw,32px)]">
          {doneRef ? (
            <div className="flex flex-col gap-5" role="status">
              <div className="flex items-center gap-3.5">
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-[#E3F4EA] text-[#167A43]">
                  <CheckIcon size={28} />
                </span>
                <span className="flex flex-col leading-snug">
                  <span className="hd text-2xl font-bold">{t.okTitle}</span>
                  <span className="text-[0.95rem] text-muted">
                    {t.refLbl} <b className="text-ink">{doneRef}</b>
                  </span>
                </span>
              </div>
              <div className="rounded-[14px] bg-mist px-4 py-3 text-[0.95rem]">
                <div className="font-semibold">{where}</div>
                {!tele && <div className="text-muted">{when}</div>}
              </div>
              <ol className="flex flex-col">
                {t.tl.map((x, i) => (
                  <li key={x.a} className="flex gap-3.5">
                    <span className="flex flex-col items-center">
                      <span
                        className={`flex h-7 w-7 flex-none items-center justify-center rounded-full border-2 text-[0.8rem] font-bold ${
                          i === 0 ? "border-wa bg-wa text-white" : i === 1 ? "border-brand text-brand" : "border-[#C9D6EA] text-[#6B7A96]"
                        }`}
                      >
                        {i === 0 ? "✓" : num(lang, i + 1)}
                      </span>
                      {i < t.tl.length - 1 && <span className="min-h-3.5 w-0.5 flex-1 bg-[#DCE5F2]" />}
                    </span>
                    <span className="flex flex-col pb-3.5 leading-snug">
                      <span className={`font-bold ${i < 2 ? "text-ink" : "text-muted"}`}>{x.a}</span>
                      <span className="text-sm text-muted">{x.b}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className="text-sm text-muted">{t.keepRef}</p>
              <button
                type="button"
                onClick={reset}
                className="liftb min-h-12 self-start rounded-[10px] border-[1.5px] border-navy bg-white px-5 font-semibold text-navy"
              >
                {t.again}
              </button>
            </div>
          ) : (
            <>
              <div role="tablist" className="flex gap-1.5 rounded-xl bg-mist p-1.5">
                {(["chamber", "tele"] as const).map((s) => (
                  <button
                    key={s}
                    role="tab"
                    type="button"
                    aria-selected={service === s}
                    onClick={() => switchService(s)}
                    className={`min-h-12 flex-1 rounded-[9px] px-1 font-semibold leading-snug tiny:text-[0.88rem] ${service === s ? "bg-navy text-white" : "text-navy"}`}
                  >
                    {s === "chamber" ? t.tabCh : t.tabTele}
                  </button>
                ))}
              </div>

              <div className="flex items-start gap-2" aria-label="Progress">
                {labels.map((l, i) => {
                  const active = i + 1 <= step;
                  return (
                    <div key={l} className="flex flex-1 flex-col gap-1.5">
                      <div className={`h-[5px] rounded ${active ? "bg-brand" : "bg-line"}`} />
                      <span className={`text-[0.8rem] font-semibold ${active ? "text-navy" : "text-[#6B7A96]"}`} aria-current={i + 1 === step ? "step" : undefined}>
                        {l}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Step 1: chamber & date */}
              {step === 1 && !tele && (
                <>
                  <fieldset className="flex flex-col gap-2">
                    <legend className="mb-2 text-[0.95rem] font-bold">{t.fChamber}</legend>
                    <div className="grid grid-cols-3 gap-2">
                      {(["dhaka", "kushtia", "daulatpur"] as const).map((c) => (
                        <Choice
                          key={c}
                          on={chamber === c}
                          onClick={() => {
                            setChamber(c);
                            setFixedIdx(0);
                            setTried(false);
                          }}
                          label={t.chambers[c].short}
                          hint={c === "dhaka" ? t.anyDay : t.fixedDay}
                        />
                      ))}
                    </div>
                  </fieldset>
                  <div className="flex flex-col gap-2">
                    <span className="text-[0.95rem] font-bold">{isDhaka ? t.dateAny : t.dateFixed}</span>
                    {isDhaka ? (
                      <>
                        {/* iPhones leave an empty date input blank, so the hint and the chosen date are drawn on top */}
                        <span className="date-field relative block w-full md:max-w-[340px]">
                          <input
                            type="date"
                            min={today}
                            value={dhakaDate}
                            onChange={(e) => setDhakaDate(e.target.value)}
                            aria-label={t.dateAny}
                            aria-invalid={(tried && !dateOk) || blocked}
                            className={`${field} block h-14 appearance-none ${border((tried && !dateOk) || blocked)}`}
                          />
                          <span aria-hidden="true" className={`date-face pointer-events-none absolute inset-[2px] flex items-center gap-2.5 rounded-lg bg-white px-3 ${dhakaDate ? "font-semibold text-ink" : "text-muted"}`}>
                            <CalendarIcon className="flex-none text-brand" />
                            <span className="min-w-0 truncate">{dhakaDate ? fmtDay(lang, dhakaDate) : t.dateTap}</span>
                          </span>
                        </span>
                        <span className="text-sm text-muted">{t.dhakaNote}</span>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-wrap gap-2">
                          {fixedDates.map((d, i) => (
                            <button
                              key={d}
                              type="button"
                              aria-pressed={fixedIdx === i}
                              onClick={() => setFixedIdx(i)}
                              className={`liftb min-h-12 rounded-xl border-[1.5px] px-4 font-semibold ${
                                fixedIdx === i ? "border-navy bg-navy text-white" : "border-[#C9D6EA] bg-white text-navy"
                              }`}
                            >
                              {fmtDay(lang, d)}
                            </button>
                          ))}
                        </div>
                        <span className="text-sm text-muted">{chamber === "kushtia" ? t.fixedK : t.fixedD}</span>
                      </>
                    )}
                    {(blocked || (tried && !dateOk)) && (
                      <span role="alert" className="text-sm text-danger">
                        {blocked ? t.errBlocked : t.errDate}
                      </span>
                    )}
                  </div>
                  <p className="flex items-start gap-2.5 rounded-xl bg-[#F5F9FD] px-3.5 py-3 text-sm text-muted">
                    <ClockIcon size={18} className="mt-0.5 flex-none text-brand" />
                    {t.timeLater}
                  </p>
                </>
              )}

              {/* Step 1: telemedicine location */}
              {step === 1 && tele && (
                <>
                  <fieldset className="flex flex-col gap-2">
                    <legend className="mb-2 text-[0.95rem] font-bold">{t.fWhere}</legend>
                    <div className="grid grid-cols-2 gap-2">
                      <Choice on={loc === "bd"} onClick={() => setLoc("bd")} label={t.inBd} hint={t.inBdH} />
                      <Choice on={loc === "abroad"} onClick={() => setLoc("abroad")} label={t.abroad} hint={t.abroadH} />
                    </div>
                  </fieldset>
                  <div className="flex flex-col gap-2 rounded-[14px] bg-[#F5F9FD] p-4 text-[0.95rem]">
                    <span className="flex justify-between gap-3">
                      <span>{t.teleFeeLine}</span>
                      <b>{money(lang, site.fees.telemedicine)}</b>
                    </span>
                    <span className="flex justify-between gap-3 text-muted">
                      <span>{t.medLine}</span>
                      <span>{t.medLater2}</span>
                    </span>
                    <span className="flex items-start gap-2.5 border-t border-[#DCE5F2] pt-2.5 text-sm text-muted">
                      <ClockIcon size={18} className="mt-0.5 flex-none text-brand" />
                      {t.teleTimeNote}
                    </span>
                  </div>
                </>
              )}

              {/* Step 2: patient */}
              {step === 2 && (
                <>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                    <label className="flex flex-col gap-1.5 text-[0.95rem] font-bold sm:col-span-1">
                      {t.fName}
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.phName}
                        autoComplete="name"
                        aria-invalid={tried && !nameOk}
                        className={`${field} ${border(tried && !nameOk)}`}
                      />
                      {tried && !nameOk && <span role="alert" className="text-[0.8rem] font-medium text-danger">{t.errName}</span>}
                    </label>
                    <label className="flex flex-col gap-1.5 text-[0.95rem] font-bold">
                      {intl ? t.fPhoneIntl : t.fPhoneBd}
                      <input
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={intl ? "+971 5X XXX XXXX" : "01XXXXXXXXX"}
                        inputMode="tel"
                        autoComplete="tel"
                        aria-invalid={tried && !phoneOk}
                        className={`${field} font-sans tabular-nums ${border(tried && !phoneOk)}`}
                      />
                      {tried && !phoneOk && (
                        <span role="alert" className="text-[0.8rem] font-medium text-danger">
                          {intl ? t.errPhoneIntl : t.errPhoneBd}
                        </span>
                      )}
                    </label>
                    <label className="flex flex-col gap-1.5 text-[0.95rem] font-bold">
                      {t.fAge}
                      <input value={age} onChange={(e) => setAge(e.target.value)} placeholder={t.phAge} inputMode="numeric" className={`${field} border-[#C9D6EA]`} />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1.5 text-[0.95rem] font-bold">
                    <span>
                      {t.fProb} <span className="text-sm font-normal text-muted">{t.optional}</span>
                    </span>
                    <textarea
                      rows={3}
                      value={problem}
                      onChange={(e) => setProblem(e.target.value)}
                      placeholder={t.phProb}
                      maxLength={1000}
                      className={`${field} resize-y border-[#C9D6EA] py-3`}
                    />
                  </label>
                  {!needsPayment && (
                    <div className="flex flex-col gap-1 rounded-[14px] bg-[#F5F9FD] p-4 text-[0.95rem]">
                      <span className="font-semibold">{where}</span>
                      <span className="text-muted">{when}</span>
                    </div>
                  )}
                  {/* Honeypot: hidden from people, bots fill it. */}
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="absolute left-[-9999px] h-0 w-0 opacity-0"
                    aria-hidden="true"
                  />
                  <span className="flex items-center gap-2.5 text-sm text-muted">
                    <PhoneIcon size={18} className="flex-none text-wa" />
                    {t.callNote}
                  </span>
                </>
              )}

              {/* Step 3: payment */}
              {step === 3 && (
                <>
                  <div className="flex flex-col gap-1.5 rounded-[14px] bg-[#F5F9FD] p-4 text-[0.95rem]">
                    <span className="flex justify-between gap-3">
                      <span>{where}</span>
                      <span className="text-right text-muted">{tele ? "" : when}</span>
                    </span>
                    <span className="flex justify-between gap-3 text-muted">
                      <span>{name}</span>
                      <span className="tabular-nums">{phone}</span>
                    </span>
                    <span className="mt-1 flex justify-between gap-3 border-t border-[#DCE5F2] pt-2 text-[1.05rem]">
                      <b>{t.payNow}</b>
                      <b className="hd text-navy">{money(lang, amount)}</b>
                    </span>
                  </div>

                  {needsPayment && (
                    <div className="flex flex-col gap-2">
                      <span className="text-[0.95rem] font-bold">{t.payMethod}</span>
                      {(
                        [
                          ["send", t.pSend, t.pSendH, "TrxID", "bg-bkash", true],
                          ["bkash", t.pBkash, t.pBkashH, "bKash", "bg-bkash", site.onlinePaymentEnabled],
                          ["card", t.pCard, t.pCardH, "CARD", "bg-navy", site.onlinePaymentEnabled],
                        ] as const
                      ).filter(([k, , , , , enabled]) => enabled || k === "card").map(([k, label, hint, logo, logoBg, enabled]) => (
                        <button
                          key={k}
                          type="button"
                          disabled={!enabled}
                          aria-pressed={pay === k}
                          onClick={() => setPay(k)}
                          className={`liftb flex min-h-14 items-center gap-3 rounded-xl border-[1.5px] px-3.5 py-2 text-left disabled:cursor-not-allowed disabled:opacity-55 ${
                            pay === k ? "border-navy bg-[#F3F7FD]" : "border-line bg-white"
                          }`}
                        >
                          <span className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 ${pay === k ? "border-navy" : "border-[#AAB8CF]"}`}>
                            {pay === k && <span className="h-2.5 w-2.5 rounded-full bg-navy" />}
                          </span>
                          <span className={`flex h-7 w-10 flex-none items-center justify-center rounded-md text-[0.65rem] font-extrabold text-white ${logoBg}`}>{logo}</span>
                          <span className="flex flex-1 flex-col leading-tight">
                            <span className="font-bold">{label}</span>
                            <span className="text-[0.8rem] text-muted">{hint}</span>
                          </span>
                          {!enabled && <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-navy">{t.soon}</span>}
                        </button>
                      ))}

                      {pay === "send" && (
                        <div className="mt-1 flex flex-col gap-2.5 rounded-[14px] border-[1.5px] border-dashed border-bkash bg-[#FFF5F9] px-4 py-3.5">
                          <ol className="flex list-decimal flex-col gap-1 pl-5 text-[0.95rem]">
                            <li>{t.paySteps[0]}</li>
                            <li>
                              {t.paySteps[1]} <b className="whitespace-nowrap text-[1.15rem] tabular-nums text-bkash">{site.bkashNumber}</b>
                            </li>
                            <li>
                              {t.paySteps[2]} <b>{money(lang, amount)}</b>
                            </li>
                            <li>{t.paySteps[3]}</li>
                          </ol>
                          <label className="flex flex-col gap-1.5 text-[0.95rem] font-bold">
                            {t.trxLbl}
                            <input
                              value={trx}
                              onChange={(e) => setTrx(e.target.value.toUpperCase())}
                              placeholder="8N7A2K4XQ1"
                              autoCapitalize="characters"
                              aria-invalid={tried && !trxOk}
                              className={`${field} font-sans tracking-wider ${border(tried && !trxOk)}`}
                            />
                            {tried && !trxOk && <span role="alert" className="text-[0.8rem] font-medium text-danger">{t.errTrx}</span>}
                          </label>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {serverErr && (
                <p role="alert" className="rounded-xl bg-[#FDECEA] px-4 py-3 text-sm text-danger">
                  {t.errServer}
                </p>
              )}

              <div className="flex items-center gap-2.5">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep(step - 1);
                      setTried(false);
                    }}
                    className="liftb min-h-14 rounded-xl border-[1.5px] border-[#C9D6EA] bg-white px-5 font-bold text-navy"
                  >
                    {t.back}
                  </button>
                )}
                <button
                  type="button"
                  onClick={next}
                  disabled={sending}
                  className="liftb min-h-14 flex-1 rounded-xl bg-navy text-lg font-bold text-white disabled:opacity-70"
                >
                  {sending ? t.sending : step < totalSteps ? t.next : t.submit}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
