import type { Metadata } from "next";
import { BlogShell } from "@/components/Blog";
import { Gallery } from "@/components/Photos";

const title = "ছবি | গ্লোবাল হোমিওপ্যাথিক ক্লিনিক";
const description = "ডাঃ আনোয়ার এইচ বিশ্বাসের ঢাকা, কুষ্টিয়া ও দৌলতপুর চেম্বার, মেডিকেল কলেজ ও বিশ্বাস ফাউন্ডেশনের ছবি।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gallery" },
  openGraph: { type: "website", url: "/gallery", title, description, images: ["/og.jpg"] },
};

export default function GalleryPage() {
  return (
    <BlogShell>
      <Gallery />
    </BlogShell>
  );
}
