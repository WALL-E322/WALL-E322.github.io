import type { NextConfig } from "next";

// GitHub Pages build: plain static files. Static export has no proxy, so the Pages workflow removes
// src/proxy.ts and copies the English pages to the site root instead (see the build:pages script).
const pages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(pages && { output: "export", trailingSlash: true, images: { unoptimized: true } }),
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
