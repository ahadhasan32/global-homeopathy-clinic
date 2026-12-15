import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin · Global Homeopathic Clinic",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#F3F6FA]">{children}</div>;
}
