# Project: Risyad's portfolio (Astro, deployed to GitHub Pages)

- All site content and theme live in src/site.config.ts. New content goes there, not hard-coded in components.
- Design: minimal black with a retro vaporwave/Y2K accent. One font: Plus Jakarta Sans. Accent magenta (#ff3df0) only on the warped wireframe cube, eight-point outline stars and the { } around the rotating role. Project panels: black text side (year + star left, company right, title, Details; arrows bottom left, 1/4 bottom right) + image grid, per my Figma wireframe.
- Motion: hero enters once on load; warped wireframe cube spins on its diagonal (canvas, pauses off screen); role words typewrite inside { }; top nav bar hides once past the hero and a round menu button (top right, bottom right on phones) opens a full-screen menu; sections scroll-snap and project panels stack (sticky) on screens ≥900px wide and ≥640px tall. Hover: underlines draw, arrows nudge, images zoom 1.03. Everything rests under prefers-reduced-motion.
- Images go in public/images/ as optimized PNG/WebP.
- Check every change at 1440px and 390px widths.
- Never commit or push without asking me first.
