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
  nav: { about: "চিকিৎসক", chambers: "চেম্বার ও সূচি", tele: "অনলাইন চিকিৎসা", videos: "ভিডিও", patients: "রোগীরা", blog: "ব্লগ" },
  bookNow: "সিরিয়াল নিন",
  menu: "মেনু",

  heroTitle: "বিশ্বস্ত হোমিওপ্যাথি, ২৬ বছরের অভিজ্ঞতায়",
  cta2: "চেম্বার সূচি দেখুন",
  expNum: "২৬+",
  expLbl: "বছরের অভিজ্ঞতা",
  trustNum: "৩০,০০০+",
  trustLbl: "রোগীর আস্থা",

  waysTitle: "কীভাবে ডাক্তার দেখাবেন?",
  photosLbl: "ছবি",
  prevPhoto: "আগের ছবি",
  nextPhoto: "পরের ছবি",
  close: "বন্ধ করুন",
  patTitle: "রোগীদের সাথে ডাক্তার",
  patSub: "ঢাকা ও দৌলতপুর চেম্বারে তোলা কিছু মুহূর্ত।",
  patAlt: "রোগীর সাথে ডাঃ আনোয়ার এইচ বিশ্বাস",
  caseTitle: "রোগীরা যেসব সমস্যা নিয়ে আসেন",
  caseSub: "চেম্বারে আসা কিছু সমস্যার ছবি। কিছু ছবি দেখতে অস্বস্তিকর লাগতে পারে, তাই ছবিগুলো ঝাপসা রাখা হয়েছে। দেখতে চাইলে ছবিতে চাপুন।",
  caseShow: "সব ছবি দেখুন",
  caseHide: "আবার ঝাপসা করুন",
  caseTap: "দেখতে চাপুন",
  caseNote: "রোগীর পরিচয় গোপন রাখতে মুখ ঝাপসা করা হয়েছে। ছবিগুলো শুধু সমস্যার ধরন বোঝানোর জন্য, এগুলো চিকিৎসার ফলাফল নয়। আপনার সমস্যার জন্য সরাসরি ডাক্তারের পরামর্শ নিন।",
  fndTitle: "নিজ গ্রামে মানুষের পাশে",
  fndSub: "কুষ্টিয়ার দৌলতপুরে নিজ এলাকায় বিশ্বাস ফাউন্ডেশনের মাধ্যমে ডাক্তারের উদ্যোগ।",
  barCall: "কল",
  barBook: "সিরিয়াল নিন",

  qa: [
    { title: "চেম্বারে সিরিয়াল", sub: "ঢাকা, কুষ্টিয়া ও দৌলতপুর" },
    { title: "অনলাইন চিকিৎসা", sub: "পরামর্শ ফি ৳১,০০০" },
    { title: "কল করে সিরিয়াল", sub: "01711345387" },
  ],

  aboutEyebrow: "চিকিৎসক পরিচিতি",
  aboutTitle: "ডাক্তারের কাছ থেকে শুনুন",
  meetTitle: "যোগ্যতা ও অভিজ্ঞতা",
  clipCap: "দৌলতপুর চেম্বারে রোগী দেখছেন",
  clipPlay: "ভিডিও চালান",
  clipPause: "ভিডিও থামান",
  videoTitle: "কেন হোমিওপ্যাথি গুরুত্বপূর্ণ?",
  videoSub: "২৬ বছরের অভিজ্ঞতা থেকে ডাঃ আনোয়ার এইচ বিশ্বাস বলছেন হোমিওপ্যাথিক চিকিৎসার মূল কথা।",
  videoSoon: "ভিডিও শিগগিরই আসছে",
  regNo: "রেজিস্ট্রেশন নং: H-472",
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
    daulatpur: { name: "দৌলতপুর চেম্বার", short: "দৌলতপুর", addr: "আবুল হোসেন বিশ্বাস মেমোরিয়াল হসপিটাল, শেরপুর, দৌলতপুর, কুষ্টিয়া", rule: "প্রতি মাসের ৪র্থ শুক্রবার" },
  },
  dhakaHours: "বিকাল ৫টা – রাত ৯টা",

  teleEyebrow: "অনলাইন চিকিৎসা",
  teleTitle: "দেশে বা বিদেশে, যেখানেই থাকুন",
  teleSub: "চেম্বারে না এসেও ডাক্তারের পরামর্শ নিন। বুকিংয়ের পর আমাদের টিম আপনার সাথে যোগাযোগ করে সময় নিশ্চিত করবে, আর প্রয়োজনীয় ওষুধ পৌঁছে যাবে আপনার ঠিকানায়।",
  feeLbl: "পরামর্শ ফি",
  medLater: "+ ওষুধের দাম (পরে আলাদাভাবে)",
  live: "চলমান",
  counterLbl: "জন অনলাইনে চিকিৎসা নিয়েছেন",
  teleSteps: [
    { a: "বুক ও পেমেন্ট", b: "অনলাইনে বুকিং করে ফি পরিশোধ করুন" },
    { a: "সময় নিশ্চিত", b: "আমরা আপনাকে কল করে সময় জানাব" },
    { a: "ডাক্তারের পরামর্শ", b: "নির্ধারিত সময়ে ডাক্তার বিস্তারিত শুনে প্রেসক্রিপশন দেবেন" },
    { a: "ওষুধ ডেলিভারি", b: "ওষুধের দাম পরিশোধের পর দেশে বা বিদেশে পাঠানো হবে" },
  ],
  anywhere: "পৃথিবীর যেকোনো দেশ থেকে নিজের বা দেশে থাকা পরিবারের জন্য অনলাইনে ডাক্তার দেখাতে পারবেন।",

  bookEyebrow: "অ্যাপয়েন্টমেন্ট",
  bookTitle: "অনলাইনে বুকিং করুন",
  bookSub: "কয়েক মিনিটেই বুকিং সম্পন্ন করুন। বাকিটা আমরা দেখব।",
  howSteps: [
    { a: "অনলাইনে বুকিং", b: "চেম্বার ও তারিখ বা অনলাইন চিকিৎসা বেছে নিন" },
    { a: "আমরা কল করব", b: "আপনার নম্বরে কল করে সিরিয়ালের সময় জানাব" },
    { a: "ডাক্তার দেখান", b: "নির্ধারিত সময়ে ডাক্তারের পরামর্শ নিন" },
  ],
  callBook: "কল করে সিরিয়াল: 01711345387",
  tabCh: "চেম্বারে সিরিয়াল",
  tabTele: "অনলাইন চিকিৎসা",
  stepsCh: ["চেম্বার ও তারিখ", "রোগীর তথ্য", "পেমেন্ট"],
  stepsTele: ["লোকেশন", "রোগীর তথ্য", "পেমেন্ট"],
  fChamber: "চেম্বার বেছে নিন",
  anyDay: "প্রতিদিন",
  fixedDay: "মাসে একদিন",
  dateAny: "তারিখ বেছে নিন",
  dateTap: "এখানে চেপে তারিখ দিন",
  dateFixed: "নির্ধারিত তারিখ বেছে নিন",
  dhakaNote: "২য় ও ৪র্থ শুক্রবার ডাক্তার জেলা চেম্বারে থাকেন, ওই দিন ঢাকায় সিরিয়াল হবে না।",
  fixedK: "কুষ্টিয়ায় ডাক্তার প্রতি মাসের ২য় শুক্রবার বসেন।",
  fixedD: "দৌলতপুরে ডাক্তার প্রতি মাসের ৪র্থ শুক্রবার বসেন।",
  timeLater: "সিরিয়ালের সঠিক সময় আমরা কল করে জানাব।",
  fWhere: "আপনি কোথা থেকে পরামর্শ নেবেন?",
  inBd: "বাংলাদেশ",
  inBdH: "দেশের যেকোনো জায়গা",
  abroad: "বিদেশ",
  abroadH: "যেকোনো দেশ",
  teleFeeLine: "অনলাইন পরামর্শ ফি",
  medLine: "ওষুধের দাম",
  medLater2: "পরামর্শের পর জানানো হবে",
  teleTimeNote: "অনলাইন চিকিৎসার সময় নির্দিষ্ট নয়। বুকিংয়ের পর অ্যাডমিন আপনার সাথে যোগাযোগ করে সময় নিশ্চিত করবেন।",
  fName: "রোগীর নাম",
  phName: "পূর্ণ নাম লিখুন",
  fPhoneBd: "মোবাইল নম্বর",
  fPhoneIntl: "হোয়াটসঅ্যাপ / মোবাইল (দেশের কোডসহ)",
  fAge: "বয়স",
  phAge: "যেমন: ৩৫",
  optional: "(ঐচ্ছিক)",
  fProb: "সমস্যার সংক্ষিপ্ত বিবরণ",
  phProb: "কত দিন ধরে, কী কী লক্ষণ, আগে কোনো ওষুধ খেয়েছেন কিনা",
  callNote: "সময় জানাতে আমরা এই নম্বরে কল করব। নম্বরটি সচল রাখুন।",
  errName: "রোগীর নাম লিখুন",
  errPhoneBd: "সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (01XXXXXXXXX)",
  errPhoneIntl: "দেশের কোডসহ সঠিক নম্বর দিন (যেমন +9715XXXXXXXX)",
  errDate: "একটি তারিখ বেছে নিন",
  errBlocked: "এই দিন ডাক্তার জেলা চেম্বারে থাকবেন। অন্য একটি তারিখ বেছে নিন।",
  errTrx: "বিকাশ ট্রানজেকশন আইডি (TrxID) দিন",
  errServer: "বুকিং পাঠানো যায়নি। আবার চেষ্টা করুন অথবা 01711345387 নম্বরে কল করুন।",
  payNow: "পরিশোধযোগ্য",
  payMethod: "পেমেন্ট পদ্ধতি",
  pBkash: "বিকাশ পেমেন্ট",
  pBkashH: "বিকাশ অ্যাপে সরাসরি পেমেন্ট",
  pCard: "ডেবিট / ক্রেডিট কার্ড",
  pCardH: "ভিসা, মাস্টারকার্ড, অ্যামেক্স",
  pSend: "বিকাশ মার্চেন্ট পেমেন্ট",
  pSendH: "বিকাশে পেমেন্ট করে TrxID লিখুন",
  soon: "শিগগিরই",
  paySteps: ["বিকাশ অ্যাপে “পেমেন্ট” অপশনে যান (“সেন্ড মানি” নয়)", "এই মার্চেন্ট নম্বরটি দিন:", "টাকার পরিমাণ দিন:", "পেমেন্ট শেষে পাওয়া TrxID নিচে লিখুন"],
  trxLbl: "ট্রানজেকশন আইডি (TrxID)",
  back: "পেছনে",
  next: "পরবর্তী ধাপ",
  submit: "বুকিং সম্পন্ন করুন",
  sending: "পাঠানো হচ্ছে…",
  okTitle: "বুকিং গ্রহণ করা হয়েছে",
  refLbl: "বুকিং নম্বর:",
  tl: [
    { a: "বুকিং গ্রহণ", b: "আপনার তথ্য আমরা পেয়েছি" },
    { a: "আমরা কল করব", b: "আপনার নম্বরে কল করে সময় নিশ্চিত করব" },
    { a: "চিকিৎসা", b: "নির্ধারিত সময়ে ডাক্তারের পরামর্শ নিন" },
  ],
  keepRef: "বুকিং নম্বরটি সংরক্ষণ করুন। যেকোনো প্রয়োজনে 01711345387 নম্বরে কল করুন।",
  again: "নতুন বুকিং",

  vidEyebrow: "ভিডিও ও স্বাস্থ্য পরামর্শ",
  vidTitle: "আমাদের ভিডিও",
  recentTitle: "ডাক্তারের সাম্প্রতিক লেখা",
  slidePause: "থামান",
  slidePlay: "চালান",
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
    { q: "অনলাইনে ডাক্তার দেখাতে খরচ কত?", a: "পরামর্শ ফি ৳১,০০০। ওষুধের দাম পরামর্শের পর আলাদাভাবে জানানো হবে।" },
    { q: "বিদেশ থেকে কি চিকিৎসা নেওয়া যাবে?", a: "হ্যাঁ। যেকোনো দেশ থেকে অনলাইনে ডাক্তার দেখানো যায়।" },
    { q: "পেমেন্ট কীভাবে করব?", a: "বিকাশ অ্যাপে “পেমেন্ট” অপশন থেকে আমাদের মার্চেন্ট নম্বর 01711345387-এ ফি দিন, তারপর বুকিং ফর্মে ট্রানজেকশন আইডি (TrxID) লিখুন। চেম্বারের সিরিয়ালে কোনো অগ্রিম পেমেন্ট লাগে না।" },
    { q: "সিরিয়ালের সময় কীভাবে জানব?", a: "বুকিংয়ের পর আমরা আপনার দেওয়া নম্বরে কল করে সময় জানাব।" },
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
  nav: { about: "Doctor", chambers: "Chambers & schedule", tele: "Online visit", videos: "Videos", patients: "Patients", blog: "Blog" },
  bookNow: "Get a serial",
  menu: "Menu",

  heroTitle: "Trusted homeopathy, backed by 26 years of experience",
  cta2: "See chamber schedule",
  expNum: "26+",
  expLbl: "years of experience",
  trustNum: "30,000+",
  trustLbl: "patients' trust",

  waysTitle: "How would you like to see the doctor?",
  photosLbl: "Photo",
  prevPhoto: "Previous photo",
  nextPhoto: "Next photo",
  close: "Close",
  patTitle: "The doctor with patients",
  patSub: "Moments from the Dhaka and Daulatpur chambers.",
  patAlt: "Dr. Anwar H Biswas with a patient",
  caseTitle: "Problems patients come with",
  caseSub: "Photos of some conditions seen at the chambers. A few can be uncomfortable to look at, so they are kept blurred. Tap a photo to see it.",
  caseShow: "Show all photos",
  caseHide: "Blur again",
  caseTap: "Tap to see",
  caseNote: "Faces are blurred to protect patients' identity. These photos only show the kind of problem. They do not show treatment results. For your own problem, please consult the doctor.",
  fndTitle: "Standing by his home village",
  fndSub: "The doctor's work through the Biswas Foundation in his home area, Daulatpur, Kushtia.",
  barCall: "Call",
  barBook: "Get a serial",

  qa: [
    { title: "Chamber serial", sub: "Dhaka, Kushtia & Daulatpur" },
    { title: "Online visit", sub: "Consultation fee ৳1,000" },
    { title: "Call for a serial", sub: "01711345387" },
  ],

  aboutEyebrow: "About the doctor",
  aboutTitle: "Hear it from the doctor",
  meetTitle: "Qualifications and experience",
  clipCap: "Seeing patients at the Daulatpur chamber",
  clipPlay: "Play video",
  clipPause: "Pause video",
  videoTitle: "Why does homeopathy matter?",
  videoSub: "Drawing on 26 years of practice, Dr. Anwar H Biswas explains the core of homeopathic treatment.",
  videoSoon: "Video coming soon",
  regNo: "Registration no.: H-472",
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
    daulatpur: { name: "Daulatpur chamber", short: "Daulatpur", addr: "Abul Hossain Biswas Memorial Hospital, Sherpur, Daulatpur, Kushtia", rule: "4th Friday of every month" },
  },
  dhakaHours: "5 PM – 9 PM",

  teleEyebrow: "Online visit",
  teleTitle: "At home or abroad, wherever you are",
  teleSub: "Consult the doctor without visiting a chamber. After you book, our team contacts you to confirm a time, and your medicines are delivered to your address.",
  feeLbl: "Consultation fee",
  medLater: "+ medicine cost (billed later)",
  live: "Live",
  counterLbl: "patients treated online",
  teleSteps: [
    { a: "Book & pay", b: "Book online and pay the consultation fee" },
    { a: "Time confirmed", b: "We call you to set your time" },
    { a: "Consultation", b: "At the set time the doctor listens in detail and prescribes" },
    { a: "Medicine delivery", b: "Sent at home or abroad once the medicine cost is paid" },
  ],
  anywhere: "Book an online visit from any country, for yourself or for family back home.",

  bookEyebrow: "Appointments",
  bookTitle: "Book online",
  bookSub: "Book in a few minutes. We take care of the rest.",
  howSteps: [
    { a: "Book online", b: "Choose a chamber and date, or an online visit" },
    { a: "We call you", b: "We call your number and tell you your serial time" },
    { a: "See the doctor", b: "Consult the doctor at your set time" },
  ],
  callBook: "Call for a serial: 01711345387",
  tabCh: "Chamber serial",
  tabTele: "Online visit",
  stepsCh: ["Chamber & date", "Patient details", "Payment"],
  stepsTele: ["Location", "Patient details", "Payment"],
  fChamber: "Choose a chamber",
  anyDay: "Every day",
  fixedDay: "Once a month",
  dateAny: "Choose a date",
  dateTap: "Tap to pick a date",
  dateFixed: "Choose a scheduled date",
  dhakaNote: "On the 2nd and 4th Friday the doctor is at the district chambers, so there are no Dhaka serials on those days.",
  fixedK: "The doctor sits in Kushtia on the 2nd Friday of every month.",
  fixedD: "The doctor sits in Daulatpur on the 4th Friday of every month.",
  timeLater: "We will call you with your exact serial time.",
  fWhere: "Where will you consult from?",
  inBd: "Bangladesh",
  inBdH: "Anywhere in the country",
  abroad: "Abroad",
  abroadH: "Any country",
  teleFeeLine: "Online visit fee",
  medLine: "Medicine cost",
  medLater2: "Shared after the consultation",
  teleTimeNote: "Online visits have no fixed time. After you book, an admin will contact you to confirm a time.",
  fName: "Patient name",
  phName: "Full name",
  fPhoneBd: "Mobile number",
  fPhoneIntl: "WhatsApp / mobile (with country code)",
  fAge: "Age",
  phAge: "e.g. 35",
  optional: "(optional)",
  fProb: "Briefly describe the problem",
  phProb: "How long, what symptoms, any medicines taken before",
  callNote: "We will call this number to set your time. Please keep it on.",
  errName: "Enter the patient's name",
  errPhoneBd: "Enter a valid 11-digit mobile number (01XXXXXXXXX)",
  errPhoneIntl: "Enter a valid number with country code (e.g. +9715XXXXXXXX)",
  errDate: "Choose a date",
  errBlocked: "The doctor is at a district chamber that day. Please choose another date.",
  errTrx: "Enter your bKash transaction ID (TrxID)",
  errServer: "The booking could not be sent. Please try again or call 01711345387.",
  payNow: "Amount to pay",
  payMethod: "Payment method",
  pBkash: "bKash payment",
  pBkashH: "Pay directly in the bKash app",
  pCard: "Debit / credit card",
  pCardH: "Visa, Mastercard, Amex",
  pSend: "bKash merchant payment",
  pSendH: "Pay in bKash, then enter the TrxID",
  soon: "Coming soon",
  paySteps: ["In the bKash app, choose “Payment” (not “Send Money”)", "Enter this merchant number:", "Enter the amount:", "After paying, type the TrxID below"],
  trxLbl: "Transaction ID (TrxID)",
  back: "Back",
  next: "Next step",
  submit: "Complete booking",
  sending: "Sending…",
  okTitle: "Booking received",
  refLbl: "Booking number:",
  tl: [
    { a: "Booking received", b: "We have your details" },
    { a: "We call you", b: "We will call your number to confirm the time" },
    { a: "Treatment", b: "See the doctor at your set time" },
  ],
  keepRef: "Keep your booking number. For anything else, call 01711345387.",
  again: "New booking",

  vidEyebrow: "Videos & health advice",
  vidTitle: "Our videos",
  recentTitle: "Recent articles by the doctor",
  slidePause: "Pause",
  slidePlay: "Play",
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
    { q: "How much does an online visit cost?", a: "The consultation fee is ৳1,000. The medicine cost is shared separately after the consultation." },
    { q: "Can I consult from abroad?", a: "Yes. You can book an online visit from any country." },
    { q: "How do I pay?", a: "Use “Payment” in the bKash app to pay our merchant number 01711345387, then enter the transaction ID (TrxID) in the booking form. Chamber serials need no advance payment." },
    { q: "How will I know my serial time?", a: "After you book, we call the number you gave us and tell you your time." },
  ],

  copy: "© 2026 Global Homeopathic Clinic (GHC)",
  disclaimer: "In an emergency, go to your nearest hospital.",
  fab: "Call for a serial",
};

export const dictionaries: Record<Lang, Dict> = { bn, en };
