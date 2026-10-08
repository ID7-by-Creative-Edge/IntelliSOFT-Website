import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { CACHE_TAG } from "@/lib/strapi/client";

/** Strapi webhook target (publish/unpublish/update). Configure header `x-revalidate-secret`. */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  revalidateTag(CACHE_TAG, "max");
  return NextResponse.json({ revalidated: true });
}
