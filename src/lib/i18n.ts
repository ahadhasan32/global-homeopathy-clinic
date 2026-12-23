import { parseIso } from "./schedule";

export type Lang = "bn" | "en";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
const MONTHS_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS_BN = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
const DAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function num(lang: Lang, n: number | string): string {
  const s = String(n);
  return lang === "bn" ? s.replace(/\d/g, (x) => BN_DIGITS[Number(x)]) : s;
}

export function money(lang: Lang, n: number): string {
  return "৳" + num(lang, n.toLocaleString("en-US"));
}

export function count(lang: Lang, n: number): string {
  return num(lang, n.toLocaleString("en-US"));
}

export function toLatinDigits(s: string): string {
  return s.replace(/[০-৯]/g, (c) => String(BN_DIGITS.indexOf(c)));
}

export function monthName(lang: Lang, m: number): string {
  return (lang === "bn" ? MONTHS_BN : MONTHS_EN)[m];
}

/** "8 January" / "৮ জানুয়ারি" */
export function fmtDate(lang: Lang, iso: string): string {
  const p = parseIso(iso);
  if (!p) return "";
  return lang === "bn" ? `${num(lang, p.d)} ${MONTHS_BN[p.m]}` : `${p.d} ${MONTHS_EN[p.m]}`;
}

/** "Fri, 8 January" / "শুক্রবার, ৮ জানুয়ারি" */
export function fmtDay(lang: Lang, iso: string): string {
  const p = parseIso(iso);
  if (!p) return "";
  const wd = new Date(Date.UTC(p.y, p.m, p.d)).getUTCDay();
  return `${(lang === "bn" ? DAYS_BN : DAYS_EN)[wd]}, ${fmtDate(lang, iso)}`;
}

const bn = {
  langBtn: "English",
  clinic: "গ্লোবাল হোমিওপ্যাথিক ক্লিনিক",
  drName: "ডাঃ আনোয়ার এইচ বিশ্বাস",
  degrees: "BHMS (DU), MPH, MSS (DU)",
  certified: "সনদপ্রাপ্ত হোমিওপ্যাথিক চিকিৎসক",
  topLeft: "সনদপ্রাপ্ত হোমিওপ্যাথিক চিকিৎসক · ৩০,০০০+ রোগীর আস্থা",
  serialLbl: "সিরিয়াল:",
  nav: { about: "চিকিৎসক", chambers: "চেম্বার ও সূচি", tele: "টেলিমেডিসিন", videos: "ভিডিও", reviews: "রিভিউ", blog: "ব্লগ" },
  bookNow: "সিরিয়াল নিন",
  menu: "মেনু",

  heroTitle: "বিশ্বস্ত হোমিওপ্যাথি, ২৬ বছরের অভিজ্ঞতায়",
  heroSub: "সনদপ্রাপ্ত হোমিওপ্যাথিক চিকিৎসকের কাছে ঢাকা ও কুষ্টিয়ার চেম্বারে চিকিৎসা নিন, অথবা দেশ-বিদেশের যেকোনো জায়গা থেকে টেলিমেডিসিনে।",
  cta1: "সিরিয়াল নিন",
  cta2: "চেম্বার সূচি দেখুন",
  trust: ["২৬+ বছরের অভিজ্ঞতা", "সরকারি হোমিওপ্যাথিক মেডিকেল কলেজের প্রভাষক", "দেশ-বিদেশে টেলিমেডিসিন"],
  trustNum: "৩০,০০০+",
  trustLbl: "রোগীর আস্থা",
  nextDistrict: "পরবর্তী জেলা চেম্বার",

  qa: [
    { title: "চেম্বারে সিরিয়াল", sub: "ঢাকা, কুষ্টিয়া ও দৌলতপুর" },
    { title: "টেলিমেডিসিন", sub: "পরামর্শ ফি ৳১,০০০" },
    { title: "কল করে সিরিয়াল", sub: "01711345387" },
  ],

  aboutEyebrow: "চিকিৎসক পরিচিতি",
  aboutTitle: "ডাক্তারের কাছ থেকে শুনুন",
  videoTitle: "কেন হোমিওপ্যাথি গুরুত্বপূর্ণ?",
  videoSub: "২৬ বছরের অভিজ্ঞতা থেকে ডাঃ আনোয়ার এইচ বিশ্বাস বলছেন হোমিওপ্যাথিক চিকিৎসার মূল কথা।",
  videoSoon: "ভিডিও শিগগিরই আসছে",
  regNo: "রেজিস্ট্রেশন নং: [নম্বর]",
  lectLbl: "শিক্ষকতা",
  lectVal: "প্রভাষক, সরকারি হোমিওপ্যাথিক ডিগ্রি মেডিকেল কলেজ ও হাসপাতাল, ঢাকা",
  yearsNum: "২৬+ বছর",
  yearsLbl: "চিকিৎসা অভিজ্ঞতা",
  patientsLbl: "রোগী চিকিৎসা নিয়েছেন",

  chEyebrow: "চেম্বার ও সূচি",
  chTitle: "কোথায়, কবে ডাক্তার বসেন",
  todayLbl: "আজ:",
  mainCh: "প্রধান চেম্বার",
  directions: "গুগল ম্যাপে দেখুন",
  nextLbl: "পরবর্তী:",
  chambers: {
    dhaka: { name: "ঢাকা চেম্বার", short: "ঢাকা", addr: "রুহানী সুপার মার্কেট, মিরপুর ২, ঢাকা", rule: "প্রতিদিন (২য় ও ৪র্থ শুক্রবার ছাড়া)" },
    kushtia: { name: "কুষ্টিয়া চেম্বার", short: "কুষ্টিয়া", addr: "নুরুন নাহার হাসপাতাল, চৌড়হাস, কুষ্টিয়া", rule: "প্রতি মাসের ২য় শুক্রবার" },
    daulatpur: { name: "দৌলতপুর চেম্বার", short: "দৌলতপুর", addr: "দৌলতপুর, কুষ্টিয়া", rule: "প্রতি মাসের ৪র্থ শুক্রবার" },
  },
  dhakaHours: "[চেম্বারের সময়]",
  bookAny: "যেকোনো দিনে সিরিয়াল নিন",
  bookThis: "পরবর্তী তারিখে সিরিয়াল নিন",
  districtTitle: "পরবর্তী কুষ্টিয়া ও দৌলতপুর চেম্বারের তারিখ",
  nextChamber: "পরবর্তী চেম্বার",
  laterDates: "পরের তারিখ:",
  schedNote: "২য় ও ৪র্থ শুক্রবার ঢাকা চেম্বার বন্ধ থাকে। বাকি সব দিন ঢাকায় সিরিয়াল নেওয়া যাবে।",

  teleEyebrow: "টেলিমেডিসিন সেবা",
  teleTitle: "দেশে বা বিদেশে, যেখানেই থাকুন",
  teleSub: "চেম্বারে না এসেও ডাক্তারের পরামর্শ নিন। বুকিংয়ের পর আমাদের টিম আপনার সাথে যোগাযোগ করে সময় নিশ্চিত করবে, আর প্রয়োজনীয় ওষুধ পৌঁছে যাবে আপনার ঠিকানায়।",
  feeLbl: "পরামর্শ ফি",
  medLater: "+ ওষুধের দাম (পরে আলাদাভাবে)",
  live: "চলমান",
  counterLbl: "জন টেলিমেডিসিনে চিকিৎসা নিয়েছেন",
  teleSteps: [
    { a: "বুক ও পেমেন্ট", b: "অনলাইনে বুকিং করে ফি পরিশোধ করুন" },
    { a: "সময় নিশ্চিত", b: "অ্যাডমিন আপনাকে কল করে সময় জানাবেন, এসএমএসও পাবেন" },
    { a: "ডাক্তারের পরামর্শ", b: "নির্ধারিত সময়ে ডাক্তার বিস্তারিত শুনে প্রেসক্রিপশন দেবেন" },
    { a: "ওষুধ ডেলিভারি", b: "ওষুধের দাম পরিশোধের পর দেশে বা বিদেশে পাঠানো হবে" },
  ],
  anywhere: "পৃথিবীর যেকোনো দেশ থেকে নিজের বা দেশে থাকা পরিবারের জন্য টেলিমেডিসিন বুক করতে পারবেন।",
  teleBook: "টেলিমেডিসিন বুক করুন",

  bookEyebrow: "অ্যাপয়েন্টমেন্ট",
  bookTitle: "অনলাইনে বুকিং করুন",
  bookSub: "কয়েক মিনিটেই বুকিং সম্পন্ন করুন। বাকিটা আমরা দেখব।",
  howSteps: [
    { a: "অনলাইনে বুকিং", b: "চেম্বার ও তারিখ বা টেলিমেডিসিন বেছে নিন" },
    { a: "এসএমএস নিশ্চিতকরণ", b: "বুকিং নম্বরসহ সাথে সাথে এসএমএস পাবেন" },
    { a: "সময় নিশ্চিত", b: "অ্যাডমিন সময় নির্ধারণ করে এসএমএসে জানাবেন" },
    { a: "দিনের রিমাইন্ডার", b: "অ্যাপয়েন্টমেন্টের দিন আবার এসএমএস পাবেন" },
  ],
  callBook: "কল করে সিরিয়াল: 01711345387",
  tabCh: "চেম্বারে সিরিয়াল",
  tabTele: "টেলিমেডিসিন",
  stepsCh: ["চেম্বার ও তারিখ", "রোগীর তথ্য", "পেমেন্ট"],
  stepsTele: ["লোকেশন", "রোগীর তথ্য", "পেমেন্ট"],
  fChamber: "চেম্বার বেছে নিন",
  anyDay: "প্রায় প্রতিদিন",
  fixedDay: "মাসে একদিন",
  dateAny: "তারিখ বেছে নিন",
  dateFixed: "নির্ধারিত তারিখ বেছে নিন",
  dhakaNote: "২য় ও ৪র্থ শুক্রবার ডাক্তার জেলা চেম্বারে থাকেন, ওই দিন ঢাকায় সিরিয়াল হবে না।",
  fixedK: "কুষ্টিয়ায় ডাক্তার প্রতি মাসের ২য় শুক্রবার বসেন।",
  fixedD: "দৌলতপুরে ডাক্তার প্রতি মাসের ৪র্থ শুক্রবার বসেন।",
  timeLater: "সিরিয়ালের সঠিক সময় অ্যাডমিন নিশ্চিত করে এসএমএসে জানাবেন।",
  fWhere: "আপনি কোথা থেকে পরামর্শ নেবেন?",
  inBd: "বাংলাদেশ",
  inBdH: "দেশের যেকোনো জায়গা",
  abroad: "বিদেশ",
  abroadH: "যেকোনো দেশ",
  teleFeeLine: "টেলিমেডিসিন পরামর্শ ফি",
  medLine: "ওষুধের দাম",
  medLater2: "পরামর্শের পর জানানো হবে",
  teleTimeNote: "টেলিমেডিসিনের সময় নির্দিষ্ট নয়। বুকিংয়ের পর অ্যাডমিন আপনার সাথে যোগাযোগ করে সময় নিশ্চিত করবেন।",
  fName: "রোগীর নাম",
  phName: "পূর্ণ নাম লিখুন",
  fPhoneBd: "মোবাইল নম্বর",
  fPhoneIntl: "হোয়াটসঅ্যাপ / মোবাইল (দেশের কোডসহ)",
  fAge: "বয়স",
  phAge: "যেমন: ৩৫",
  optional: "(ঐচ্ছিক)",
  fProb: "সমস্যার সংক্ষিপ্ত বিবরণ",
  phProb: "কত দিন ধরে, কী কী লক্ষণ, আগে কোনো ওষুধ খেয়েছেন কিনা",
  smsNote: "বুকিং নিশ্চিতকরণ ও রিমাইন্ডার এই নম্বরে এসএমএসে যাবে।",
  errName: "রোগীর নাম লিখুন",
  errPhoneBd: "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (01XXXXXXXXX)",
  errPhoneIntl: "দেশের কোডসহ সঠিক নম্বর দিন (যেমন +9715XXXXXXXX)",
  errDate: "একটি তারিখ বেছে নিন",
  errBlocked: "এই দিন ডাক্তার জেলা চেম্বারে থাকবেন। অন্য একটি তারিখ বেছে নিন।",
  errTrx: "বিকাশ ট্রানজেকশন আইডি (TrxID) দিন",
  errServer: "বুকিং পাঠানো যায়নি। আবার চেষ্টা করুন অথবা 01711345387 নম্বরে কল করুন।",
  payNow: "পরিশোধযোগ্য",
  tlTimeOnly: "সময় নিশ্চিতকরণ",
  payMethod: "পেমেন্ট পদ্ধতি",
  pBkash: "বিকাশ পেমেন্ট",
  pBkashH: "বিকাশ অ্যাপে সরাসরি পেমেন্ট",
  pCard: "ডেবিট / ক্রেডিট কার্ড",
  pCardH: "ভিসা, মাস্টারকার্ড, অ্যামেক্স",
  pSend: "বিকাশে সেন্ড মানি + TrxID",
  pSendH: "টাকা পাঠিয়ে ট্রানজেকশন আইডি দিন",
  soon: "শিগগিরই",
  sendTo: "এই নম্বরে সেন্ড মানি করুন:",
  bkashMissing: "[বিকাশ নম্বর]",
  trxLbl: "ট্রানজেকশন আইডি (TrxID)",
  back: "পেছনে",
  next: "পরবর্তী ধাপ",
  submit: "বুকিং সম্পন্ন করুন",
  sending: "পাঠানো হচ্ছে…",
  okTitle: "বুকিং গ্রহণ করা হয়েছে",
  refLbl: "বুকিং নম্বর:",
  tl: [
    { a: "বুকিং গ্রহণ", b: "নিশ্চিতকরণ এসএমএস পাঠানো হয়েছে" },
    { a: "পেমেন্ট যাচাই ও সময় নিশ্চিতকরণ", b: "অ্যাডমিন সময় নির্ধারণ করে এসএমএসে জানাবেন" },
    { a: "অ্যাপয়েন্টমেন্টের দিন রিমাইন্ডার", b: "ওই দিন সকালে আবার এসএমএস পাবেন" },
    { a: "চিকিৎসা", b: "নির্ধারিত সময়ে ডাক্তারের পরামর্শ নিন" },
  ],
  keepRef: "বুকিং নম্বরটি সংরক্ষণ করুন। যেকোনো প্রয়োজনে 01711345387 নম্বরে কল করুন।",
  again: "নতুন বুকিং",

  vidEyebrow: "ভিডিও ও স্বাস্থ্য পরামর্শ",
  vidTitle: "আমাদের ভিডিও",
  blogTitle: "স্বাস্থ্য পরামর্শ ও ব্লগ",
  blogSub: "ডাঃ আনোয়ার এইচ বিশ্বাসের লেখা স্বাস্থ্য ও হোমিওপ্যাথি বিষয়ক পরামর্শ।",
  blogEmpty: "শীঘ্রই নতুন লেখা আসছে।",
  blogError: "লেখাগুলো এখন দেখানো যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
  blogAll: "সব লেখা দেখুন",
  blogCta: "চিকিৎসকের পরামর্শ নিতে চান?",
  followTitle: "আমাদের ফলো করুন",
  followSub: "নিয়মিত স্বাস্থ্য পরামর্শ ও আপডেট পেতে",
  revEyebrow: "রোগীদের অভিজ্ঞতা",
  revTitle: "রোগীরা যা বলছেন",
  fbTitle: "আপনিও চিকিৎসা নিয়েছেন?",
  fbSub: "ফেসবুক পেজে আপনার অভিজ্ঞতা লিখে অন্য রোগীদের সাহায্য করুন।",
  fbBtn: "ফেসবুকে রিভিউ দিন",

  faqEyebrow: "সাধারণ প্রশ্ন",
  faqTitle: "আপনার প্রশ্নের উত্তর",
  faqs: [
    { q: "টেলিমেডিসিনের খরচ কত?", a: "পরামর্শ ফি ৳১,০০০। ওষুধের দাম পরামর্শের পর আলাদাভাবে জানানো হবে।" },
    { q: "বিদেশ থেকে কি চিকিৎসা নেওয়া যাবে?", a: "হ্যাঁ। যেকোনো দেশ থেকে টেলিমেডিসিন বুক করা যায়।" },
    { q: "পেমেন্ট কীভাবে করব?", a: "বিকাশে সেন্ড মানি করে ট্রানজেকশন আইডি (TrxID) দিন। অনলাইন বিকাশ ও কার্ড পেমেন্ট শিগগিরই চালু হবে।" },
    { q: "সিরিয়ালের সময় কীভাবে জানব?", a: "বুকিংয়ের পর অ্যাডমিন সময় নিশ্চিত করে এসএমএসে জানাবেন। অ্যাপয়েন্টমেন্টের দিন আবার রিমাইন্ডার এসএমএস যাবে।" },
  ],

  copy: "© ২০২৬ গ্লোবাল হোমিওপ্যাথিক ক্লিনিক (GHC)",
  disclaimer: "জরুরি অবস্থায় নিকটস্থ হাসপাতালে যোগাযোগ করুন।",
  fab: "কল করে সিরিয়াল",
};

export type Dict = typeof bn;

const en: Dict = {
  langBtn: "বাংলা",
  clinic: "Global Homeopathic Clinic",
  drName: "Dr. Anwar H Biswas",
  degrees: "BHMS (DU), MPH, MSS (DU)",
  certified: "Certified Homeopathic Physician",
  topLeft: "Certified Homeopathic Physician · Trusted by 30,000+ patients",
  serialLbl: "Serial:",
  nav: { about: "Doctor", chambers: "Chambers & schedule", tele: "Telemedicine", videos: "Videos", reviews: "Reviews", blog: "Blog" },
  bookNow: "Get a serial",
  menu: "Menu",

  heroTitle: "Trusted homeopathy, backed by 26 years of experience",
  heroSub: "See a certified homeopathic physician at our Dhaka and Kushtia chambers, or through telemedicine from anywhere in Bangladesh or abroad.",
  cta1: "Get a serial",
  cta2: "See chamber schedule",
  trust: ["26+ years of experience", "Lecturer at the Govt. Homoeopathic Medical College", "Telemedicine at home and abroad"],
  trustNum: "30,000+",
  trustLbl: "patients' trust",
  nextDistrict: "Next district chamber",

  qa: [
    { title: "Chamber serial", sub: "Dhaka, Kushtia & Daulatpur" },
    { title: "Telemedicine", sub: "Consultation fee ৳1,000" },
    { title: "Call for a serial", sub: "01711345387" },
  ],

  aboutEyebrow: "About the doctor",
  aboutTitle: "Hear it from the doctor",
  videoTitle: "Why does homeopathy matter?",
  videoSub: "Drawing on 26 years of practice, Dr. Anwar H Biswas explains the core of homeopathic treatment.",
  videoSoon: "Video coming soon",
  regNo: "Registration no.: [number]",
  lectLbl: "Teaching",
  lectVal: "Lecturer, Govt. Homoeopathic Degree Medical College & Hospital, Dhaka",
  yearsNum: "26+ years",
  yearsLbl: "of clinical practice",
  patientsLbl: "patients treated",

  chEyebrow: "Chambers & schedule",
  chTitle: "Where and when the doctor sits",
  todayLbl: "Today:",
  mainCh: "Main chamber",
  directions: "Open in Google Maps",
  nextLbl: "Next:",
  chambers: {
    dhaka: { name: "Dhaka chamber", short: "Dhaka", addr: "Ruhani Super Market, Mirpur 2, Dhaka", rule: "Every day (except the 2nd & 4th Friday)" },
    kushtia: { name: "Kushtia chamber", short: "Kushtia", addr: "Nurun Nahar Hospital, Chourhash, Kushtia", rule: "2nd Friday of every month" },
    daulatpur: { name: "Daulatpur chamber", short: "Daulatpur", addr: "Daulatpur, Kushtia", rule: "4th Friday of every month" },
  },
  dhakaHours: "[chamber hours]",
  bookAny: "Book any day",
  bookThis: "Book the next date",
  districtTitle: "Next Kushtia & Daulatpur chamber dates",
  nextChamber: "Next chamber",
  laterDates: "Later dates:",
  schedNote: "The Dhaka chamber is closed on the 2nd and 4th Friday. Serials are open in Dhaka on every other day.",

  teleEyebrow: "Telemedicine",
  teleTitle: "At home or abroad, wherever you are",
  teleSub: "Consult the doctor without visiting a chamber. After you book, our team contacts you to confirm a time, and your medicines are delivered to your address.",
  feeLbl: "Consultation fee",
  medLater: "+ medicine cost (billed later)",
  live: "Live",
  counterLbl: "patients treated through telemedicine",
  teleSteps: [
    { a: "Book & pay", b: "Book online and pay the consultation fee" },
    { a: "Time confirmed", b: "An admin calls to set your time, and you get an SMS" },
    { a: "Consultation", b: "At the set time the doctor listens in detail and prescribes" },
    { a: "Medicine delivery", b: "Sent at home or abroad once the medicine cost is paid" },
  ],
  anywhere: "Book telemedicine from any country, for yourself or for family back home.",
  teleBook: "Book telemedicine",

  bookEyebrow: "Appointments",
  bookTitle: "Book online",
  bookSub: "Book in a few minutes. We take care of the rest.",
  howSteps: [
    { a: "Book online", b: "Choose a chamber and date, or telemedicine" },
    { a: "SMS confirmation", b: "You get an SMS with your booking number right away" },
    { a: "Time confirmed", b: "An admin sets your time and sends it by SMS" },
    { a: "Day-of reminder", b: "Another SMS on the day of your appointment" },
  ],
  callBook: "Call for a serial: 01711345387",
  tabCh: "Chamber serial",
  tabTele: "Telemedicine",
  stepsCh: ["Chamber & date", "Patient details", "Payment"],
  stepsTele: ["Location", "Patient details", "Payment"],
  fChamber: "Choose a chamber",
  anyDay: "Almost every day",
  fixedDay: "Once a month",
  dateAny: "Choose a date",
  dateFixed: "Choose a scheduled date",
  dhakaNote: "On the 2nd and 4th Friday the doctor is at the district chambers, so there are no Dhaka serials on those days.",
  fixedK: "The doctor sits in Kushtia on the 2nd Friday of every month.",
  fixedD: "The doctor sits in Daulatpur on the 4th Friday of every month.",
  timeLater: "The exact serial time is set by an admin and sent to you by SMS.",
  fWhere: "Where will you consult from?",
  inBd: "Bangladesh",
  inBdH: "Anywhere in the country",
  abroad: "Abroad",
  abroadH: "Any country",
  teleFeeLine: "Telemedicine consultation fee",
  medLine: "Medicine cost",
  medLater2: "Shared after the consultation",
  teleTimeNote: "Telemedicine has no fixed time. After you book, an admin will contact you to confirm a time.",
  fName: "Patient name",
  phName: "Full name",
  fPhoneBd: "Mobile number",
  fPhoneIntl: "WhatsApp / mobile (with country code)",
  fAge: "Age",
  phAge: "e.g. 35",
  optional: "(optional)",
  fProb: "Briefly describe the problem",
  phProb: "How long, what symptoms, any medicines taken before",
  smsNote: "Booking confirmation and reminders will be sent to this number by SMS.",
  errName: "Enter the patient's name",
  errPhoneBd: "Enter a valid 11-digit mobile number (01XXXXXXXXX)",
  errPhoneIntl: "Enter a valid number with country code (e.g. +9715XXXXXXXX)",
  errDate: "Choose a date",
  errBlocked: "The doctor is at a district chamber that day. Please choose another date.",
  errTrx: "Enter your bKash transaction ID (TrxID)",
  errServer: "The booking could not be sent. Please try again or call 01711345387.",
  payNow: "Amount to pay",
  tlTimeOnly: "Time confirmation",
  payMethod: "Payment method",
  pBkash: "bKash payment",
  pBkashH: "Pay directly in the bKash app",
  pCard: "Debit / credit card",
  pCardH: "Visa, Mastercard, Amex",
  pSend: "bKash send money + TrxID",
  pSendH: "Send money and enter the transaction ID",
  soon: "Coming soon",
  sendTo: "Send money to:",
  bkashMissing: "[bKash number]",
  trxLbl: "Transaction ID (TrxID)",
  back: "Back",
  next: "Next step",
  submit: "Complete booking",
  sending: "Sending…",
  okTitle: "Booking received",
  refLbl: "Booking number:",
  tl: [
    { a: "Booking received", b: "Confirmation SMS sent" },
    { a: "Payment check & time confirmation", b: "An admin will set your time and send it by SMS" },
    { a: "Day-of reminder", b: "You will get another SMS that morning" },
    { a: "Treatment", b: "See the doctor at your set time" },
  ],
  keepRef: "Keep your booking number. For anything else, call 01711345387.",
  again: "New booking",

  vidEyebrow: "Videos & health advice",
  vidTitle: "Our videos",
  blogTitle: "Health advice and blog",
  blogSub: "Articles on health and homeopathy by Dr. Anwar H Biswas.",
  blogEmpty: "New articles are coming soon.",
  blogError: "Articles cannot be shown right now. Please try again shortly.",
  blogAll: "See all articles",
  blogCta: "Want to consult the doctor?",
  followTitle: "Follow us",
  followSub: "For regular health advice and updates",
  revEyebrow: "Patient stories",
  revTitle: "What patients are saying",
  fbTitle: "Been treated by us?",
  fbSub: "Share your experience on our Facebook page and help other patients.",
  fbBtn: "Review us on Facebook",

  faqEyebrow: "FAQ",
  faqTitle: "Answers to common questions",
  faqs: [
    { q: "How much does telemedicine cost?", a: "The consultation fee is ৳1,000. The medicine cost is shared separately after the consultation." },
    { q: "Can I consult from abroad?", a: "Yes. Telemedicine can be booked from any country." },
    { q: "How do I pay?", a: "Send money by bKash and enter the transaction ID (TrxID). Online bKash and card payment is coming soon." },
    { q: "How will I know my serial time?", a: "After you book, an admin confirms your time by SMS. You get another reminder SMS on the day of your appointment." },
  ],

  copy: "© 2026 Global Homeopathic Clinic (GHC)",
  disclaimer: "In an emergency, go to your nearest hospital.",
  fab: "Call for a serial",
};

export const dictionaries: Record<Lang, Dict> = { bn, en };
