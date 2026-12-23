import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { BlogPost, BlogShell } from "@/components/Blog";
import { excerpt, getPost } from "@/lib/blog";

export const dynamic = "force-dynamic";

const load = cache(getPost);
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await load((await params).slug);
  if (!post) return {};
  const description = excerpt(post.body, 180);
  const images = [post.image_url ?? "/og.jpg"];
  return {
    title: `${post.title} | ডাঃ আনোয়ার এইচ বিশ্বাস`,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", url: `/blog/${post.slug}`, title: post.title, description, images, publishedTime: post.created_at },
    twitter: { card: "summary_large_image", title: post.title, description, images },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await load((await params).slug);
  if (!post) notFound();
  const { title, body, image_url, image_w, image_h, created_at } = post;
  return (
    <BlogShell>
      <BlogPost post={{ title, body, image_url, image_w, image_h, created_at }} />
    </BlogShell>
  );
}
