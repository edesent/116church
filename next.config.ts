import type { NextConfig } from "next";
import path from "path";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://116church.elijahdesent.com";
const isDemo = /(\.dfd\.llc|\.vercel\.app|\.elijahdesent\.com)$/.test(new URL(siteUrl).hostname);

const nextConfig: NextConfig = {
  // Pin the root so Turbopack never picks up a parent folder's lockfile.
  turbopack: {
    root: path.resolve(__dirname),
  },
  async headers() {
    // Belt and braces with src/app/robots.ts: the preview host must never be
    // indexed. Setting NEXT_PUBLIC_SITE_URL to the real domain turns this off.
    if (!isDemo) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    // Common old-site paths, so links people saved still land somewhere.
    return [
      { source: "/giving", destination: "/give", permanent: true },
      { source: "/donate", destination: "/give", permanent: true },
      { source: "/services", destination: "/gather", permanent: false },
      { source: "/bible-study", destination: "/gather", permanent: false },
      // The first version of this site used these names.
      { source: "/visit", destination: "/gather", permanent: false },
      { source: "/about", destination: "/who-we-are", permanent: false },
      { source: "/watch", destination: "/highway", permanent: false },
      { source: "/contact", destination: "/connect", permanent: false },
    ];
  },
};

export default nextConfig;
