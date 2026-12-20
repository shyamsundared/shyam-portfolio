# Shyam Sundar B · Portfolio

Personal portfolio built on the [Magic UI portfolio template](https://github.com/magicuidesign/portfolio) (Next.js, Tailwind CSS, shadcn/ui, Magic UI; MIT licensed, see `LICENSE`). It exports as a static site, so it can be hosted for free on GitHub Pages, Netlify or Vercel.

## Edit the content

All text (intro, internships, education, skills, projects, contact links) is in `src/data/resume.tsx`.

- **Photo:** replace `public/me.jpg` with another square image. If `avatarUrl` is empty, your initials are shown.
- **Resume:** replace `public/resume.pdf`, and `public/resume-preview.webp` with an image of its first page.
- **Company or school logos:** put the image in `public/` and set that entry's `logoUrl`, e.g. `"/altair.png"`. Without one, initials are shown.
- **Project demos:** each card shows a 16:10 GIF from `public/demos/`, set with the project's `image`. Save a still with the same name (`tyox.gif` and `tyox.png`) for visitors who turn animations off. `imageAlt` describes the demo and `imageNote` adds a small label. Without an `image` or `video`, the card shows the project's `flow` steps.
- **More social links (LinkedIn, X):** add them under `contact.social`; `navbar: true` puts them in the bottom bar.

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
