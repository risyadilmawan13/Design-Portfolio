# Project: Risyad's portfolio (Astro, deployed to GitHub Pages)

- All site content and theme live in src/site.config.ts. New content goes there, not hard-coded in components.
- Design: minimal black with a retro vaporwave/Y2K accent. One font: Plus Jakarta Sans. Accent green (#00ff99, set in site.config.ts) only on the wireframe object (it changes shape with the role: cube, open book, stack of cards; joystick and bust to come), eight-point outline stars and the { } around the rotating role. Projects: grid of tall full-screen cards, two per row (one on phones), full-bleed thumbnail; year top left; star + company, title and arrow at the bottom; summary + result revealed on hover (always shown on touch screens), per my Figma wireframe.
- Motion: hero enters once on load; wireframe object morphs between role shapes (canvas, pauses off screen); clicking the role text or the object shows the next role (typed out); after 3s idle (autoShuffle in site.config.ts) it shuffles to a random other role, paused on hover/focus and off screen; top nav bar hides once past the hero and a round menu button (top right, bottom right on phones) opens a full-screen menu; sections and project rows scroll-snap on screens ≥900px wide and ≥640px tall. Hover: underlines draw, arrows nudge, images zoom 1.03. Everything rests under prefers-reduced-motion.
- Images go in public/images/ as optimized PNG/WebP.
- Check every change at 1440px and 390px widths.
- Never commit or push without asking me first.
