import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // This project is the workspace root (a stray lockfile exists on the Desktop).
  outputFileTracingRoot: path.join(__dirname),
  eslint: {
    // Keep the production build green; run `npm run lint` for style checks.
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async rewrites() {
    // Optional: proxy /api-server/* to the Express backend to avoid CORS in dev.
    const api = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
    return [{ source: "/api-server/:path*", destination: `${api}/api/:path*` }];
  },
};

export default nextConfig;
