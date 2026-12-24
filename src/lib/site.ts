/**
 * Clinic settings. Change values here to update the whole site.
 * Anything marked TODO must be filled in before launch.
 */
export const site = {
  url: "https://globalhomeopathyclinic.com",
  serialPhone: "01711345387",
  serialPhoneIntl: "+8801711345387",
  email: "ghc.bd2000@gmail.com",

  /** Number shown on the telemedicine counter before any online bookings. */
  telemedicineBase: 262,

  fees: {
    /** Telemedicine consultation fee in taka. Medicine is billed separately later. */
    telemedicine: 1000,
    /** TODO: chamber serial fee in taka. Leave 0 to let patients pay at the chamber. */
    chamber: 0,
  },

  /** bKash merchant number. Patients use "Payment" in the app, not "Send Money". */
  bkashNumber: "01711345387",

  /** Bangla QR (ONE Bank / OK Wallet merchant account). It holds no amount, so the patient types it. */
  banglaQr: { image: "/images/bangla-qr.png", merchantName: "GLOBAL HOMEOPATHY CLINIC" },

  /** Online bKash / card checkout. Turn on once a payment gateway is connected. */
  onlinePaymentEnabled: false,

  maps: {
    dhakaLink: "https://maps.app.goo.gl/dsiY7E3DwF6hU8Sp9",
    dhakaEmbed:
      "https://www.google.com/maps?q=Ruhani+Super+Market,+Mirpur+2,+Dhaka&z=16&output=embed",
  },

  youtube: {
    /** TODO: YouTube ID of the intro video (the part after watch?v=). Unlisted videos work. */
    introVideoId: "",
    /** TODO: more YouTube video IDs for the videos section. */
    videoIds: [] as string[],
  },

  social: {
    /** WhatsApp chat link: country code + number, digits only. */
    whatsapp: "https://wa.me/8801711345387",
    facebook: "https://www.facebook.com/GLOBALHOMEOPATHYCLINIC/",
    facebookReview: "https://www.facebook.com/GLOBALHOMEOPATHYCLINIC/reviews",
    youtube: "https://www.youtube.com/@dranwarhbiswas4197",
    /** TODO: real page link */
    instagram: "https://www.instagram.com/",
  },

  /** Sections that are hidden until content is ready. */
  show: {
    videos: false,
    reviews: false,
  },
} as const;

export type Chamber = "dhaka" | "kushtia" | "daulatpur";
export type Service = "chamber" | "tele";
