import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Strapi preview button: /api/preview?secret=…&path=/ . `path` must be a local path. */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const path = searchParams.get("path") ?? "/";
  if (!process.env.STRAPI_PREVIEW_SECRET || searchParams.get("secret") !== process.env.STRAPI_PREVIEW_SECRET) {
    return new Response("Invalid token", { status: 401 });
  }
  (await draftMode()).enable();
  redirect(path.startsWith("/") && !path.startsWith("//") ? path : "/");
}
