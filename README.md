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

1. Create a public repo on GitHub (this one is `shyam-portfolio`).
2. Push this project to its `main` or `master` branch.
3. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

Every push to `main` or `master` then builds and deploys the site with `.github/workflows/deploy.yml`. It goes live at https://shyamsundared.github.io/shyam-portfolio/.

The workflow reads the repo's Pages sub-path and passes it to the build as `PAGES_BASE_PATH`, so renaming the repo (or naming it `shyamsundared.github.io` to serve from the root) needs no code change.

## Deploy to Vercel or Netlify

Import the repo in Vercel or Netlify. Both detect Next.js automatically and need no settings.
