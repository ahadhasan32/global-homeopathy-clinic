import { NextResponse } from "next/server";
import { ADMIN_COOKIE, checkPassword, cookieOptions, makeToken, passwordProblem } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const { password } = (await req.json().catch(() => ({}))) as { password?: string };
  // Small delay slows down password guessing.
  await new Promise((r) => setTimeout(r, 400));
  const problem = passwordProblem();
  if (problem) return NextResponse.json({ error: problem }, { status: 503 });
  if (typeof password !== "string" || !checkPassword(password)) {
    return NextResponse.json({ error: "wrong-password" }, { status: 401 });
  }
  const token = makeToken();
  if (!token) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, cookieOptions);
  return res;
}
