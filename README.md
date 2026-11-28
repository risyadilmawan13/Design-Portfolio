# Risyad's portfolio

Built with [Astro](https://astro.build). Deploys to GitHub Pages on every push to `main`.

## Edit the site

Almost everything lives in **one file: `src/site.config.ts`**.
Text, nav links, projects, about, contact, colors and font.

- Images: put them in `public/images/`, then reference them as `"/images/name.png"`.
- Resume: put it in `public/` (e.g. `public/resume.pdf`) and set `about.resume: "/resume.pdf"`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Deploy (first time)

1. Create a GitHub repo and push this folder to its `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. In `src/site.config.ts`, set `url` and `base`:
   - Repo named `<username>.github.io`: `url: "https://<username>.github.io"`, `base: "/"`.
   - Any other repo name, e.g. `portfolio`: `url: "https://<username>.github.io"`, `base: "/portfolio"`.
   - Custom domain: `url: "https://yourdomain.com"`, `base: "/"`, and add a `public/CNAME` file containing the domain.
4. Push. The site goes live in about a minute (see the **Actions** tab).
# Design-Portfolio

## Change fonts

Fonts are bundled with the site through npm (no Google Fonts request).

1. Install the font: `npm install @fontsource/<font-name>` (find names at fontsource.org).
2. In `src/layouts/Base.astro`, swap the matching `import "@fontsource/..."` line.
3. In `src/styles/global.css`, update `--font-display`, `--font-body` or `--font-mono`.
