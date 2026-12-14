import type { NextConfig } from "next";

const strapi = process.env.STRAPI_URL ? new URL(process.env.STRAPI_URL) : null;

/** True for addresses that only exist on this machine or inside Docker's private network ("localhost", "cms", 127.x...). */
const isInternalHost = (host: string) => host === "localhost" || !host.includes(".") || /^(127\.|10\.|192\.168\.)/.test(host);

// next/head and RSC hydration inject inline scripts, so script-src must include 'unsafe-inline'.
// frame-ancestors replaces X-Frame-Options in modern browsers (both are set for older ones).
// CMS images go through Next's /_next/image optimizer (server-side fetch), so browsers only need 'self' for img-src.
// In dev, HMR uses a WebSocket so connect-src allows ws://localhost:*.
function buildCsp(isDev: boolean) {
  const connectExtra = isDev ? " ws://localhost:* wss://localhost:*" : "";
  return [
    "default-src 'self'",
    // translate.google.com / translate.googleapis.com / www.gstatic.com (style-src, img-src) were only for the
    // Google Translate widget, disabled in layout.tsx — re-add if it's switched back on (see docs/ARCHITECTURE.md §i18n).
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://app.cal.com",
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

const STATIC_SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    const isDev = process.env.NODE_ENV === "development";
    const cspHeader = { key: "Content-Security-Policy", value: buildCsp(isDev) };
    const robotsHeader = process.env.ALLOW_INDEXING === "true"
      ? []
      : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [{ source: "/:path*", headers: [cspHeader, ...STATIC_SECURITY_HEADERS, ...robotsHeader] }];
  },
  // A small self-contained server for Docker (see web/Dockerfile). Does not change `npm run dev`.
  output: "standalone",
  images: {
    // Rule: every image is delivered as WebP. Files in /public are pre-converted (scripts/optimize-images.mjs) and
    // served untouched (see components/ui/SiteImage.tsx); CMS uploads are resized and converted to WebP at quality 85
    // by Next's image optimiser. Do not set a custom `loader`: Next switches its optimiser off when you do.
    formats: ["image/webp"],
    qualities: [85],
    // Next refuses to fetch images from private addresses unless told otherwise. The CMS is exactly that on a laptop
    // (localhost) and in Docker (http://cms:1337), so it is allowed, and only for the one CMS host in remotePatterns below.
    dangerouslyAllowLocalIP: Boolean(strapi && isInternalHost(strapi.hostname)),
    remotePatterns: [
      // YouTube thumbnails: our server fetches and resizes them, so visitors never contact YouTube before pressing play
      { protocol: "https", hostname: "i.ytimg.com", pathname: "/vi_webp/**" },
      ...(strapi
        ? [
            {
              protocol: strapi.protocol.replace(":", "") as "http" | "https",
              hostname: strapi.hostname,
              port: strapi.port,
              pathname: "/uploads/**",
            },
          ]
        : []),
    ],
  },
};

export default config;
