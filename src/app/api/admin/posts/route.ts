import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isAdmin } from "@/lib/auth";
import { BLOG_BUCKET, type Post } from "@/lib/blog";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const MAX_IMAGE = 4 * 1024 * 1024;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

async function guard(): Promise<{ client: SupabaseClient } | { res: NextResponse }> {
  if (!(await isAdmin())) return { res: fail("unauthorized", 401) };
  const client = db();
  return client ? { client } : { res: fail("not-configured", 503) };
}

function dbFail(where: string, message: string) {
  console.error(`[posts] ${where} failed:`, message);
  return fail("db", 500);
}

/** Checks the file's real type from its first bytes, not from its name. */
function imageType(b: Buffer): { ext: string; mime: string } | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { ext: "png", mime: "image/png" };
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  return null;
}

type ImageFields = Pick<Post, "image_path" | "image_url" | "image_w" | "image_h">;

async function saveImage(client: SupabaseClient, form: FormData): Promise<ImageFields | string | null> {
  const file = form.get("image");
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > MAX_IMAGE) return "image-too-big";
  const buf = Buffer.from(await file.arrayBuffer());
  const type = imageType(buf);
  if (!type) return "image-type";
  const path = `${Date.now()}-${randomBytes(6).toString("hex")}.${type.ext}`;
  const { error } = await client.storage.from(BLOG_BUCKET).upload(path, buf, { contentType: type.mime, cacheControl: "31536000" });
  if (error) {
    console.error("[posts] image upload failed:", error.message);
    return "image-upload";
  }
  const dim = (k: string) => {
    const n = Math.round(Number(form.get(k)));
    return n > 0 && n <= 10000 ? n : null;
  };
  return {
    image_path: path,
    image_url: client.storage.from(BLOG_BUCKET).getPublicUrl(path).data.publicUrl,
    image_w: dim("imageW"),
    image_h: dim("imageH"),
  };
}

async function dropImage(client: SupabaseClient, path: string | null) {
  if (!path) return;
  const { error } = await client.storage.from(BLOG_BUCKET).remove([path]);
  if (error) console.error("[posts] old image not removed:", error.message);
}

const text = (form: FormData, key: string) => {
  const v = form.get(key);
  return typeof v === "string" ? v.replace(/\r\n/g, "\n").trim() : null;
};
const titleError = (t: string) => (t.length < 3 || t.length > 200 ? "title" : null);
const bodyError = (b: string) => (b.length < 1 || b.length > 60000 ? "body" : null);

export async function GET() {
  const g = await guard();
  if ("res" in g) return g.res;
  const { data, error } = await g.client.from("posts").select("*").order("created_at", { ascending: false }).limit(200);
  if (error) return dbFail("list", error.message);
  return NextResponse.json({ posts: data });
}

export async function POST(req: Request) {
  const g = await guard();
  if ("res" in g) return g.res;
  const form = await req.formData().catch(() => null);
  if (!form) return fail("bad-request", 400);

  const title = text(form, "title") ?? "";
  const body = text(form, "body") ?? "";
  const bad = titleError(title) || bodyError(body);
  if (bad) return fail(bad, 400);

  const image = await saveImage(g.client, form);
  if (typeof image === "string") return fail(image, 400);

  // Bangla in a URL turns into long %E0%A6… codes when shared, so only Latin words are used.
  const words = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  const slug = `${words || "post"}-${randomBytes(4).toString("hex")}`;
  const { data, error } = await g.client.from("posts").insert({ slug, title, body, ...image }).select("*").single();
  if (error) {
    await dropImage(g.client, image?.image_path ?? null);
    return dbFail("create", error.message);
  }
  revalidatePath("/"); // the home page shows recent posts
  return NextResponse.json({ post: data });
}

export async function PATCH(req: Request) {
  const g = await guard();
  if ("res" in g) return g.res;
  const form = await req.formData().catch(() => null);
  const id = form && text(form, "id");
  if (!form || !id) return fail("bad-request", 400);

  const { data: current, error: getErr } = await g.client.from("posts").select("*").eq("id", id).maybeSingle();
  if (getErr) return dbFail("read", getErr.message);
  if (!current) return fail("not-found", 404);

  const update: Partial<Post> = { updated_at: new Date().toISOString() };
  const title = text(form, "title");
  const body = text(form, "body");
  const bad = (title !== null && titleError(title)) || (body !== null && bodyError(body));
  if (bad) return fail(bad, 400);
  if (title !== null) update.title = title;
  if (body !== null) update.body = body;
  const published = text(form, "published");
  if (published !== null) update.published = published === "true";

  const image = await saveImage(g.client, form);
  if (typeof image === "string") return fail(image, 400);
  if (image) Object.assign(update, image);
  else if (text(form, "removeImage") === "true") Object.assign(update, { image_path: null, image_url: null, image_w: null, image_h: null });

  const { data, error } = await g.client.from("posts").update(update).eq("id", id).select("*").single();
  if (error) {
    await dropImage(g.client, image?.image_path ?? null);
    return dbFail("update", error.message);
  }
  if ("image_path" in update) await dropImage(g.client, (current as Post).image_path);
  revalidatePath("/"); // the home page shows recent posts
  return NextResponse.json({ post: data });
}

export async function DELETE(req: Request) {
  const g = await guard();
  if ("res" in g) return g.res;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return fail("bad-request", 400);
  const { data, error } = await g.client.from("posts").delete().eq("id", id).select("*").maybeSingle();
  if (error) return dbFail("delete", error.message);
  if (!data) return fail("not-found", 404);
  await dropImage(g.client, (data as Post).image_path);
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
