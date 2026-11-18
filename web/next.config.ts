import type { NextConfig } from "next";

const strapi = process.env.STRAPI_URL ? new URL(process.env.STRAPI_URL) : null;

/** True for addresses that only exist on this machine or inside Docker's private network ("localhost", "cms", 127.x...). */
const isInternalHost = (host: string) => host === "localhost" || !host.includes(".") || /^(127\.|10\.|192\.168\.)/.test(host);

const config: NextConfig = {
  poweredByHeader: false,
  // Until launch (ALLOW_INDEXING=true is not set) tell search engines not to index anything, including files and images.
  async headers() {
    if (process.env.ALLOW_INDEXING === "true") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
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
