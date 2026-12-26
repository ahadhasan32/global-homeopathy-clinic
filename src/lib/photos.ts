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
import with6 from "@/photos/with-6.webp";
import with7 from "@/photos/with-7.webp";
import foundationHospital from "@/photos/foundation-hospital.webp";
import foundationOrphanage from "@/photos/foundation-orphanage.webp";
import foundationLibrary from "@/photos/foundation-library.webp";
import foundationSpeech from "@/photos/foundation-speech.webp";
import libraryReaders from "@/photos/library-readers.webp";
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

/**
 * Every photo on the site, with its caption. The files in src/photos are already cropped,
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

export const collegePhoto: Photo = {
  img: collegeColleagues,
  cap: { bn: "সরকারি হোমিওপ্যাথিক মেডিকেল কলেজ, মিরপুর ১৪, ঢাকা", en: "Govt. Homeopathic Medical College, Mirpur 14, Dhaka" },
};

/** Patients who agreed to be shown with the doctor. */
export const patientPhotos: Photo[] = [
  { img: with2, cap: DHAKA, pos: "50% 25%" },
  { img: with7, cap: DAULATPUR },
  { img: with1, cap: DHAKA, pos: "50% 25%" },
  { img: with5, cap: DAULATPUR },
  { img: with3, cap: DHAKA, pos: "50% 15%" },
  { img: with6, cap: DAULATPUR },
  { img: with4, cap: DAULATPUR },
];

/** `veil` is a small, heavily blurred copy shown until the visitor taps to see the photo. */
export type CasePhoto = Photo & { veil: StaticImageData };

/** Captions name the affected area only. They are not a diagnosis. */
export const casePhotos: CasePhoto[] = [
  { img: caseBumps, veil: veilBumps, cap: { bn: "ত্বকে গুটি", en: "Bumps on the skin" } },
  { img: caseForehead, veil: veilForehead, cap: { bn: "কপালে কালো দাগ", en: "Dark patches on the forehead" }, pos: "50% 40%" },
  { img: caseCheek, veil: veilCheek, cap: { bn: "গালে লালচে দাগ", en: "Redness on the cheek" } },
  { img: caseHand, veil: veilHand, cap: { bn: "হাত ও আঙুলে কালচে দাগ", en: "Dark patches on the hand" }, pos: "50% 70%" },
  { img: caseAnkle, veil: veilAnkle, cap: { bn: "পায়ে মোটা, খসখসে ত্বক", en: "Thick, rough skin on the leg" } },
  { img: caseSole, veil: veilSole, cap: { bn: "পায়ের তলার শক্ত ত্বক", en: "Hardened skin on the sole" } },
  { img: caseHeel, veil: veilHeel, cap: { bn: "গোড়ালিতে ক্ষত", en: "Sore on the heel" }, pos: "60% 50%" },
  { img: caseSwelling, veil: veilSwelling, cap: { bn: "পা ফোলা", en: "Swelling of the foot" }, pos: "50% 60%" },
  { img: casePalm, veil: veilPalm, cap: { bn: "হাতের তালুতে ঘা", en: "Sore on the palm" }, pos: "50% 25%" },
  { img: caseTongue, veil: veilTongue, cap: { bn: "জিহ্বায় সাদাটে আবরণ", en: "Whitish coating on the tongue" }, pos: "50% 70%" },
  { img: caseLip, veil: veilLip, cap: { bn: "ঠোঁট ও মুখের চারপাশে ক্ষত", en: "Sores around the mouth" }, pos: "50% 60%" },
];

export const foundationPhotos: { hospital: Photo; orphanage: Photo; library: Photo } = {
  hospital: {
    img: foundationHospital,
    cap: { bn: "আবুল হোসেন বিশ্বাস মেমোরিয়াল হসপিটাল", en: "Abul Hossain Biswas Memorial Hospital" },
    pos: "40% 45%",
  },
  orphanage: { img: foundationOrphanage, cap: { bn: "এতিমখানার মাদ্রাসা", en: "The orphanage's madrasa" }, pos: "45% 50%" },
  library: { img: foundationLibrary, cap: { bn: "হাফিজ স্মৃতি পাঠাগার", en: "Hafiz Smriti Library" }, pos: "45% 40%" },
};

export type GalleryGroup = "dhaka" | "kushtia" | "daulatpur" | "college" | "foundation";

/** Photo page. Everything that does not need to be on the home page lives here. */
export const gallery: Record<GalleryGroup, Photo[]> = {
  dhaka: [heroPhotos[0], chamberPhotos.dhaka, patientPhotos[0], patientPhotos[2], patientPhotos[4]],
  kushtia: [heroPhotos[1], chamberPhotos.kushtia],
  daulatpur: [heroPhotos[2], chamberPhotos.daulatpur, patientPhotos[1], patientPhotos[3], patientPhotos[5], patientPhotos[6]],
  college: [
    heroPhotos[3],
    { img: collegeOffice, cap: { bn: "কলেজে ডাক্তারের কক্ষ", en: "The doctor's room at the college" }, pos: "50% 25%" },
    { img: collegeHospital, cap: { bn: "মেডিকেল কলেজ হাসপাতাল, মিরপুর ১৪", en: "Medical college hospital, Mirpur 14" } },
    { img: collegeGate, cap: { bn: "মেডিকেল কলেজের প্রধান ফটক", en: "Main gate of the medical college" }, pos: "50% 40%" },
    collegePhoto,
  ],
  foundation: [
    foundationPhotos.hospital,
    foundationPhotos.orphanage,
    { img: foundationSpeech, cap: { bn: "পুরস্কার বিতরণী অনুষ্ঠান, জুলাই ২০২৬", en: "Prize-giving ceremony, July 2026" } },
    foundationPhotos.library,
    { img: libraryReaders, cap: { bn: "পাঠাগারে পাঠকেরা", en: "Readers at the library" } },
  ],
};
