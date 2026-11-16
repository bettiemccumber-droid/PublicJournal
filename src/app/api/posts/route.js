import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  parsePublishBody,
  serverDate,
  slugifyTitle,
  toPublicPost,
  toStoredPost,
  uniqueSlug,
} from "../../../../lib/publish/post-record.js";
import { articlePath } from "../../../../lib/publish/site-config.js";
import { appendPublishedPost, listPublishedPosts, StorageError } from "../../../../lib/publish/posts-store.js";

export const dynamic = "force-dynamic";

function authorized(request) {
  const token = (process.env.PUBLISH_TOKEN || "").trim();
  if (!token) return false;
  const header = request.headers.get("authorization") || "";
  const expected = `Bearer ${token}`;
  const actualBuf = Buffer.from(header);
  const expectedBuf = Buffer.from(expected);
  if (actualBuf.length !== expectedBuf.length) return false;
  return timingSafeEqual(actualBuf, expectedBuf);
}

function originFrom(request) {
  const configured = (process.env.SITE_ORIGIN || "").trim().replace(/\/$/, "");
  if (configured) return configured;
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "").split(",")[0].trim();
  const proto = (request.headers.get("x-forwarded-proto") || "https").split(",")[0].trim() || "https";
  return host ? `${proto}://${host}` : "";
}

function failure(error, fallback) {
  if (error instanceof StorageError) return NextResponse.json({ error: "Blob storage is not configured" }, { status: 503 });
  const detail = error instanceof Error ? error.message : "";
  const safe = detail.replace(/Bearer\s+\S+/gi, "Bearer [redacted]").slice(0, 180);
  return NextResponse.json({ error: safe ? `${fallback}: ${safe}` : fallback }, { status: 500 });
}

export async function GET() {
  try {
    const posts = await listPublishedPosts();
    return NextResponse.json(posts.map((post) => toPublicPost(post)));
  } catch (error) {
    return failure(error, "Could not read published articles");
  }
}

export async function POST(request) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be JSON" }, { status: 400 });
  }
  const parsed = parsePublishBody(payload);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  try {
    const saved = await appendPublishedPost((taken) => {
      const slug = uniqueSlug(slugifyTitle(parsed.value.title), taken);
      return toStoredPost(parsed.value, slug, Date.now(), serverDate());
    });
    const slug = String(saved.slug);
    return NextResponse.json({ slug, url: `${originFrom(request)}${articlePath(slug)}` });
  } catch (error) {
    return failure(error, "Could not save the article");
  }
}
