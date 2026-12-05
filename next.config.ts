import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain HTML/CSS/JS in out/, served by Caddy in a small container on Fly.io
  // (see Dockerfile and Caddyfile; no Node server).
  output: "export",
  // next/image can't resize at request time without a server; the photos in
  // public/ are already sized and saved as WebP.
  images: { unoptimized: true },
};

export default nextConfig;
