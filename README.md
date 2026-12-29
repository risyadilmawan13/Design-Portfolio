# Risyad's portfolio

Built with [Astro](https://astro.build). Deploys to GitHub Pages on every push to `main`.

## Edit in the browser

Run `npm run dev` and open http://localhost:4321/Design-Portfolio/. The buttons are in the bottom left corner:

- **Edit page** (on a case study): type on the page. It saves to the `.md` file as you go. Type `/` on an empty line to add a block, select text to format it, drop in images.
- **Edit cards** (on the home page): change, reorder or add project cards, and start a new case study.
- **Publish**: lists what changed, then commits and pushes it to `main`. Only case studies, cards and images are included, never code.

The editor (`editor/`) only runs with `npm run dev`; it isn't part of the live site. `npm test` checks that opening and saving a page never changes it.

## Edit the files

Project cards are in `src/projects.json`, case studies in `src/case-studies/`. Almost everything else lives in **one file: `src/site.config.ts`**.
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
