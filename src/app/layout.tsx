import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

/** Body text: Hind Siliguri reads clearly at large sizes for older patients. */
const sans = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bn-sans",
  display: "swap",
});

/** Headlines: Baloo Da 2, bold and rounded with standard Bangla numerals. */
const display = Baloo_Da_2({
  subsets: ["bengali", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bn-display",
  display: "swap",
});

const title = "গ্লোবাল হোমিওপ্যাথিক ক্লিনিক | ডাঃ আনোয়ার এইচ বিশ্বাস";
const description =
  "সনদপ্রাপ্ত হোমিওপ্যাথিক চিকিৎসক ডাঃ আনোয়ার এইচ বিশ্বাস (BHMS, MPH)। ২৬+ বছরের অভিজ্ঞতা, ৩০,০০০+ রোগীর আস্থা। ঢাকা (মিরপুর ২), কুষ্টিয়া ও দৌলতপুর চেম্বার এবং দেশ-বিদেশে টেলিমেডিসিন। Global Homeopathic Clinic, Dhaka & Kushtia.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "হোমিও ডাক্তার",
    "হোমিওপ্যাথি",
    "হোমিও ডাক্তার মিরপুর",
    "হোমিও ডাক্তার কুষ্টিয়া",
    "homeopathy doctor Dhaka",
    "homeopathy Kushtia",
    "homeopathic telemedicine Bangladesh",
    "Dr. Anwar H Biswas",
    "Global Homeopathic Clinic",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Global Homeopathic Clinic",
    title,
    description,
    locale: "bn_BD",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Global Homeopathic Clinic – Dr. Anwar H Biswas" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0E2240",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Global Homeopathic Clinic",
  alternateName: "গ্লোবাল হোমিওপ্যাথিক ক্লিনিক",
  url: site.url,
  logo: `${site.url}/images/ghc-logo.png`,
  image: `${site.url}/og.jpg`,
  telephone: site.serialPhoneIntl,
  email: site.email,
  medicalSpecialty: "Homeopathic",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ruhani Super Market, Mirpur 2",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  hasMap: site.maps.dhakaLink,
  employee: {
    "@type": "Physician",
    name: "Dr. Anwar H Biswas",
    medicalSpecialty: "Homeopathic",
    description: "BHMS (DU), MPH, MSS (DU). Lecturer, Govt. Homoeopathic Degree Medical College & Hospital, Dhaka.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn" className={`${sans.variable} ${display.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
