import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [],
  },
  // Without this, browsers re-check every file in public/ on each visit.
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
    ];
  },
  // Demo edits saved in localStorage may still reference the old PNG paths.
  async redirects() {
    return [
      {
        source: "/assets/products/cetris-hero.png",
        destination: "/assets/products/cetris-orange.webp",
        permanent: false,
      },
      {
        source: "/assets/products/cetris-:color(green|orange|purple|white).png",
        destination: "/assets/products/cetris-:color.webp",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
