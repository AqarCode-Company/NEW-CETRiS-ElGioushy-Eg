import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [],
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
