# Shyam Sundar B · Portfolio

Personal portfolio built with Next.js (App Router, TypeScript). It exports as a static site, so it can be hosted for free on GitHub Pages, Netlify or Vercel.

## Edit the content

All text (intro, internships, projects, education, skills) is in `lib/data.ts`. Styles are in `app/globals.css`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

This writes the finished site to `out/`.

## Deploy to GitHub Pages

1. Create a public repo named `shyamsundared.github.io` on GitHub.
2. Push this project to its `main` branch.
3. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

Every push to `main` then builds and deploys the site with `.github/workflows/deploy.yml`. It goes live at https://shyamsundared.github.io.

If you use a different repo name (for example `portfolio`), the site is served from `/portfolio/`. In that case add `basePath: "/portfolio"` to `next.config.ts`.

## Deploy to Vercel or Netlify

Import the repo in Vercel or Netlify. Both detect Next.js automatically and need no settings.
