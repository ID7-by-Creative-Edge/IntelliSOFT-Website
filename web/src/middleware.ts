import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// next/head and RSC hydration inject inline scripts, so a nonce (forwarded to Server Components via the
// x-nonce request header, read with next/headers) replaces 'unsafe-inline' for script-src. 'unsafe-eval' is
// only needed for dev HMR. frame-ancestors replaces X-Frame-Options in modern browsers (both are set, for
// older ones). CMS images go through Next's /_next/image optimizer (server-side fetch), so browsers only
// need 'self' for img-src.
// IMPORTANT: there's no 'unsafe-inline' here. Any inline <script> added anywhere in the app (see
// src/lib/analytics/gtm.tsx, src/lib/seo/schema.tsx) must read the nonce via headers().get("x-nonce") and
// pass it as a `nonce` prop, or the browser silently drops that script in production.
function buildCsp(nonce: string, isDev: boolean) {
  const connectExtra = isDev ? " ws://localhost:* wss://localhost:*" : "";
  const scriptExtra = isDev ? " 'unsafe-eval'" : "";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'${scriptExtra} https://www.googletagmanager.com https://www.google-analytics.com https://app.cal.com`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https://i.ytimg.com https://www.google-analytics.com https://www.googletagmanager.com https://fonts.gstatic.com",
    "media-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
    "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://cal.com https://app.cal.com",
    `connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com${connectExtra}`,
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = buildCsp(nonce, process.env.NODE_ENV === "development");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
