import type { NextConfig } from "next";

/*
 * Static export: `npm run build` writes plain HTML/CSS/JS to out/, which any free static host serves
 * (Render static site, Netlify, GitHub Pages). trailingSlash makes /slug/ resolve to /slug/index.html everywhere.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
