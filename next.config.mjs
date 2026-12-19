// Static export: `npm run build` writes a plain HTML/CSS/JS site to `out/`,
// which any static host (GitHub Pages, Netlify, Vercel) can serve.
//
// On GitHub Pages a repo named anything other than `<user>.github.io` is served
// from a sub-path (e.g. /shyam-portfolio/). The deploy workflow passes that
// sub-path in PAGES_BASE_PATH; locally it is empty, so the site runs at /.
const basePath = process.env.PAGES_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
  // Exposed to the browser so plain <img> tags for files in /public get the prefix.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
