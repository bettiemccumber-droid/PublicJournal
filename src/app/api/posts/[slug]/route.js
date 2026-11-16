import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getPublishedBody, removePublishedPost, StorageError } from "../../../../../lib/publish/posts-store.js";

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

export async function GET(_request, context) {
  const { slug } = await Promise.resolve(context.params);
  if (!slug) return NextResponse.json({ error: "Article not found" }, { status: 404 });
  try {
    const bodyHtml = await getPublishedBody(slug);
    if (bodyHtml == null) return NextResponse.json({ error: "Article not found" }, { status: 404 });
    return NextResponse.json({ bodyHtml });
  } catch (error) {
    if (error instanceof StorageError) return NextResponse.json({ error: "Blob storage is not configured" }, { status: 503 });
    return NextResponse.json({ error: "Could not read the article" }, { status: 500 });
  }
}

export async function DELETE(request, context) {
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { slug } = await Promise.resolve(context.params);
  if (!slug) return NextResponse.json({ error: "Article not found" }, { status: 404 });
  try {
    await removePublishedPost(slug);
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof StorageError) return NextResponse.json({ error: "Blob storage is not configured" }, { status: 503 });
    const message = error instanceof Error ? error.message : "Could not delete the article";
    return NextResponse.json({ error: message.slice(0, 180) }, { status: 500 });
  }
}
