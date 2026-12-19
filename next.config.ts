import type { NextConfig } from "next";

// GitHub Pages serves this site under /care-and-fair-salon/ .
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH=/care-and-fair-salon so
// assets resolve correctly there, while local dev (no env var) stays at /.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
