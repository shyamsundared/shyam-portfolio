import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`,
// which any static host (GitHub Pages, Netlify, Vercel) can serve.
//
// On GitHub Pages a repo named anything other than `<user>.github.io` is served
// from a sub-path (e.g. /shyam-portfolio/). The deploy workflow passes that
// sub-path in PAGES_BASE_PATH; locally it is empty, so the site runs at /.
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
};

export default nextConfig;
