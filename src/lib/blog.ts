import { db } from "./db";

export type Post = {
  id: string;
  slug: string;
  title: string;
  body: string;
  image_path: string | null;
  image_url: string | null;
  image_w: number | null;
  image_h: number | null;
  published: boolean;
  created_at: string;
  updated_at: string;
};

export const BLOG_BUCKET = "blog";

/** First part of a post as plain text, for cards and link previews. */
export function excerpt(body: string, max = 150): string {
  const text = body
    .replace(/^\s*(#{1,4}|[-*•])\s+/gm, "")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, "")}…` : text;
}

/** What a post card shows. */
export const toCard = (p: Post) => ({ slug: p.slug, title: p.title, excerpt: excerpt(p.body), image_url: p.image_url, created_at: p.created_at });

/** Published posts, newest first. Throws if the database cannot be read. */
export async function getPosts(limit = 200): Promise<Post[]> {
  const client = db();
  if (!client) throw new Error("database not configured");
  const { data, error } = await client.from("posts").select("*").eq("published", true).order("created_at", { ascending: false }).limit(limit);
  if (error) throw new Error(error.message);
  return data as Post[];
}

export async function getPost(slug: string): Promise<Post | null> {
  const client = db();
  if (!client) throw new Error("database not configured");
  const { data, error } = await client.from("posts").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  if (error) throw new Error(error.message);
  return data as Post | null;
}
