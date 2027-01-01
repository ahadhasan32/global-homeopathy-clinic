import type { StaticImageData } from "next/image";
import type { Lang } from "./i18n";

import heroDhaka from "@/photos/hero-dhaka.webp";
import heroKushtia from "@/photos/hero-kushtia.webp";
import heroDaulatpur from "@/photos/hero-daulatpur.webp";
import heroCollege from "@/photos/hero-college.webp";
import chamberDhaka from "@/photos/chamber-dhaka.webp";
import chamberKushtia from "@/photos/chamber-kushtia.webp";
import chamberDaulatpur from "@/photos/chamber-daulatpur.webp";
import collegeColleagues from "@/photos/college-colleagues.webp";
import collegeOffice from "@/photos/college-office.webp";
import collegeGate from "@/photos/college-gate.webp";
import collegeHospital from "@/photos/college-hospital.webp";
import with1 from "@/photos/with-1.webp";
import with2 from "@/photos/with-2.webp";
import with3 from "@/photos/with-3.webp";
import with4 from "@/photos/with-4.webp";
import with5 from "@/photos/with-5.webp";
import foundationHospital from "@/photos/foundation-hospital.webp";
import foundationMadrasa from "@/photos/foundation-madrasa.webp";
import foundationLibrary from "@/photos/foundation-library.webp";
import caseForehead from "@/photos/case-forehead.webp";
import caseCheek from "@/photos/case-cheek.webp";
import caseTongue from "@/photos/case-tongue.webp";
import caseLip from "@/photos/case-lip.webp";
import caseHand from "@/photos/case-hand.webp";
import caseBumps from "@/photos/case-bumps.webp";
import casePalm from "@/photos/case-palm.webp";
import caseAnkle from "@/photos/case-ankle.webp";
import caseSole from "@/photos/case-sole.webp";
import caseSwelling from "@/photos/case-swelling.webp";
import caseHeel from "@/photos/case-heel.webp";
import veilForehead from "@/photos/veil/case-forehead.webp";
import veilCheek from "@/photos/veil/case-cheek.webp";
import veilTongue from "@/photos/veil/case-tongue.webp";
import veilLip from "@/photos/veil/case-lip.webp";
import veilHand from "@/photos/veil/case-hand.webp";
import veilBumps from "@/photos/veil/case-bumps.webp";
import veilPalm from "@/photos/veil/case-palm.webp";
import veilAnkle from "@/photos/veil/case-ankle.webp";
import veilSole from "@/photos/veil/case-sole.webp";
import veilSwelling from "@/photos/veil/case-swelling.webp";
import veilHeel from "@/photos/veil/case-heel.webp";
import workExam from "@/photos/work-exam.webp";
import workBp from "@/photos/work-bp.webp";
import workDesk from "@/photos/work-desk.webp";
import campThroat from "@/photos/camp-throat.webp";
import campBanner from "@/photos/camp-banner.webp";
import campTable from "@/photos/camp-table.webp";
import campPoster from "@/photos/camp-poster.webp";
import campTent from "@/photos/camp-tent.webp";
import villageExam from "@/photos/village-exam.webp";
import villageWaiting from "@/photos/village-waiting.webp";
import casePlaques from "@/photos/case-plaques.webp";
import caseBack from "@/photos/case-back.webp";
import casePatch from "@/photos/case-patch.webp";
import caseNail from "@/photos/case-nail.webp";
import veilPlaques from "@/photos/veil/case-plaques.webp";
import veilBack from "@/photos/veil/case-back.webp";
import veilPatch from "@/photos/veil/case-patch.webp";
import veilNail from "@/photos/veil/case-nail.webp";

/**
 * Every photo on the site, with its caption. Each one is used in one place only. The files in src/photos are already cropped,
 * compressed and stripped of location data. Patient faces in the "case" photos are blurred
 * inside the image file itself: never replace one with an unblurred original.
 */
export type Photo = {
  img: StaticImageData;
  cap: Record<Lang, string>;
  /** Which part to keep when the photo is cropped to fit (CSS object-position). */
  pos?: string;
};

const DHAKA = { bn: "ঢাকা চেম্বার", en: "Dhaka chamber" };
const KUSHTIA = { bn: "কুষ্টিয়া চেম্বার", en: "Kushtia chamber" };
const DAULATPUR = { bn: "দৌলতপুর চেম্বার", en: "Daulatpur chamber" };

/** First screen of the home page. */
export const heroPhotos: Photo[] = [
  { img: heroDhaka, cap: { bn: "ঢাকা চেম্বার, মিরপুর ২", en: "Dhaka chamber, Mirpur 2" }, pos: "50% 25%" },
  { img: heroKushtia, cap: { bn: "কুষ্টিয়া চেম্বার, চৌড়হাস", en: "Kushtia chamber, Chourhash" }, pos: "50% 30%" },
  { img: heroDaulatpur, cap: { bn: "দৌলতপুর চেম্বার, কুষ্টিয়া", en: "Daulatpur chamber, Kushtia" }, pos: "50% 75%" },
  { img: heroCollege, cap: { bn: "সরকারি হোমিওপ্যাথিক মেডিকেল কলেজ, ঢাকা", en: "Govt. Homeopathic Medical College, Dhaka" }, pos: "50% 60%" },
];

export const chamberPhotos: Record<"dhaka" | "kushtia" | "daulatpur", Photo> = {
  dhaka: { img: chamberDhaka, cap: DHAKA, pos: "50% 15%" },
  kushtia: { img: chamberKushtia, cap: KUSHTIA, pos: "50% 35%" },
  daulatpur: { img: chamberDaulatpur, cap: DAULATPUR, pos: "50% 25%" },
};

/** Where the doctor teaches. */
export const collegePhotos: Photo[] = [
  { img: collegeColleagues, cap: { bn: "সরকারি হোমিওপ্যাথিক মেডিকেল কলেজ, মিরপুর ১৪", en: "Govt. Homeopathic Medical College, Mirpur 14" } },
  { img: collegeOffice, cap: { bn: "কলেজে ডাক্তারের কক্ষ", en: "The doctor's room at the college" }, pos: "50% 25%" },
  { img: collegeHospital, cap: { bn: "মেডিকেল কলেজ হাসপাতাল", en: "The medical college hospital" } },
  { img: collegeGate, cap: { bn: "মেডিকেল কলেজের প্রধান ফটক", en: "Main gate of the medical college" }, pos: "50% 40%" },
];

/** Patients who agreed to be shown with the doctor. */
export const patientPhotos: Photo[] = [
  { img: workExam, cap: DHAKA, pos: "50% 40%" },
  { img: with2, cap: DHAKA, pos: "50% 25%" },
  { img: with5, cap: DAULATPUR },
  { img: with1, cap: DHAKA, pos: "50% 25%" },
  { img: with3, cap: DHAKA, pos: "50% 15%" },
  { img: workDesk, cap: DHAKA, pos: "50% 45%" },
  { img: workBp, cap: { bn: "রোগীর রক্তচাপ মাপছেন ডাক্তার", en: "The doctor checking a patient's blood pressure" }, pos: "50% 35%" },
  { img: with4, cap: DAULATPUR },
];

/** `veil` is a small, heavily blurred copy shown until the visitor taps to see the photo. */
export type CasePhoto = Photo & { veil: StaticImageData };

/** Captions name the affected area only. They are not a diagnosis. */
export const casePhotos: CasePhoto[] = [
  { img: caseBumps, veil: veilBumps, cap: { bn: "ত্বকে গুটি", en: "Bumps on the skin" } },
  { img: casePlaques, veil: veilPlaques, cap: { bn: "হাতে আঁশযুক্ত লালচে চাকা", en: "Scaly red patches on the arm" } },
  { img: casePatch, veil: veilPatch, cap: { bn: "মাথায় গোল করে চুল পড়া", en: "Round patch of hair loss" } },
  { img: caseForehead, veil: veilForehead, cap: { bn: "কপালে কালো দাগ", en: "Dark patches on the forehead" }, pos: "50% 40%" },
  { img: caseCheek, veil: veilCheek, cap: { bn: "গালে লালচে দাগ", en: "Redness on the cheek" } },
  { img: caseHand, veil: veilHand, cap: { bn: "হাত ও আঙুলে কালচে দাগ", en: "Dark patches on the hand" }, pos: "50% 70%" },
  { img: caseAnkle, veil: veilAnkle, cap: { bn: "পায়ে মোটা, খসখসে ত্বক", en: "Thick, rough skin on the leg" } },
  { img: caseSole, veil: veilSole, cap: { bn: "পায়ের তলার শক্ত ত্বক", en: "Hardened skin on the sole" } },
  { img: caseBack, veil: veilBack, cap: { bn: "পিঠে ছড়ানো আঁশযুক্ত চাকা", en: "Scaly patches across the back" } },
  { img: caseNail, veil: veilNail, cap: { bn: "পায়ের নখ নষ্ট হয়ে যাওয়া", en: "Damaged toenail" } },
  { img: caseHeel, veil: veilHeel, cap: { bn: "গোড়ালিতে ক্ষত", en: "Sore on the heel" }, pos: "60% 50%" },
  { img: caseSwelling, veil: veilSwelling, cap: { bn: "পা ফোলা", en: "Swelling of the foot" }, pos: "50% 60%" },
  { img: casePalm, veil: veilPalm, cap: { bn: "হাতের তালুতে ঘা", en: "Sore on the palm" }, pos: "50% 25%" },
  { img: caseTongue, veil: veilTongue, cap: { bn: "জিহ্বায় সাদাটে আবরণ", en: "Whitish coating on the tongue" }, pos: "50% 70%" },
  { img: caseLip, veil: veilLip, cap: { bn: "ঠোঁট ও মুখের চারপাশে ক্ষত", en: "Sores around the mouth" }, pos: "50% 60%" },
];

/** Free medical camps. Dhaka first. */
export const campPhotos: Photo[] = [
  { img: campThroat, cap: { bn: "ফ্রি মেডিকেল ক্যাম্প, মিরপুর ২, ঢাকা", en: "Free medical camp, Mirpur 2, Dhaka" }, pos: "45% 50%" },
  { img: campTable, cap: { bn: "ক্যাম্পে রোগী দেখা, মিরপুর ২", en: "Seeing patients at the camp, Mirpur 2" } },
  { img: campPoster, cap: { bn: "বৃহত্তর মিরপুরে ফ্রি মেডিকেল ক্যাম্প", en: "Free medical camp in greater Mirpur" } },
  { img: campBanner, cap: { bn: "মে দিবসে ফ্রি মেডিকেল ক্যাম্প, ঢাকা", en: "May Day free medical camp, Dhaka" }, pos: "50% 60%" },
  { img: campTent, cap: { bn: "হাফিজ স্মৃতি পাঠাগারের ফ্রি মেডিকেল ক্যাম্প", en: "Hafiz Smriti Library free medical camp" } },
];

export const foundationPhotos: Photo[] = [
  { img: foundationHospital, cap: { bn: "আবুল হোসেন বিশ্বাস মেমোরিয়াল হসপিটাল", en: "Abul Hossain Biswas Memorial Hospital" }, pos: "85% 50%" },
  { img: villageExam, cap: { bn: "গ্রামীণ স্বাস্থ্য সেবা কার্যক্রম", en: "Village Health Care Program" }, pos: "50% 60%" },
  { img: villageWaiting, cap: { bn: "হাসপাতালে সেবার অপেক্ষায় গ্রামের মানুষ", en: "Villagers waiting at the hospital" } },
  { img: foundationMadrasa, cap: { bn: "শেরপুর দারুল উলুম মাদ্রাসা", en: "Sherpur Darul Ulum Madrasa" }, pos: "45% 50%" },
  { img: foundationLibrary, cap: { bn: "হাফিজ স্মৃতি পাঠাগার", en: "Hafiz Smriti Library" }, pos: "45% 40%" },
];
