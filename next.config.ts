import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static files for Cloudflare Worker assets. No server runtime.
  output: "export",
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
