import type { NextConfig } from "next";

const strapi = process.env.STRAPI_URL ? new URL(process.env.STRAPI_URL) : null;

/** True for addresses that only exist on this machine or inside Docker's private network ("localhost", "cms", 127.x...). */
const isInternalHost = (host: string) => host === "localhost" || !host.includes(".") || /^(127\.|10\.|192\.168\.)/.test(host);

// CSP is built per-request in middleware.ts (needs a fresh nonce each time); headers() here can only set
// static headers. frame-ancestors (in the CSP) replaces X-Frame-Options in modern browsers (both are set,
// for older ones). CMS images go through Next's /_next/image optimizer (server-side fetch), so browsers
// only need 'self' for img-src.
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
    const robotsHeader = process.env.ALLOW_INDEXING === "true"
      ? []
      : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [{ source: "/:path*", headers: [...STATIC_SECURITY_HEADERS, ...robotsHeader] }];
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
