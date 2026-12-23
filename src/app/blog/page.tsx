import type { Metadata } from "next";
import { BlogList, BlogShell } from "@/components/Blog";
import { getPosts, toCard } from "@/lib/blog";

// Read on every visit so a new post shows as soon as it is published.
export const dynamic = "force-dynamic";

const title = "ব্লগ | গ্লোবাল হোমিওপ্যাথিক ক্লিনিক";
const description = "ডাঃ আনোয়ার এইচ বিশ্বাসের লেখা স্বাস্থ্য ও হোমিওপ্যাথি বিষয়ক পরামর্শ।";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "/blog", title, description, images: ["/og.jpg"] },
};

export default async function BlogPage() {
  const posts = await getPosts().catch((e: Error) => {
    console.error("[blog] list failed:", e.message);
    return null;
  });
  return (
    <BlogShell>
      <BlogList
        posts={posts && posts.map(toCard)}
      />
    </BlogShell>
  );
}
