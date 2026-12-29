import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { site } from "./src/site.config.ts";
import editor from "./editor/integration.mjs";

// Markdown images written as "/images/..." get the site's base path
// (e.g. /Design-Portfolio) and load lazily, like images in components.
// An .mp4 or .webm becomes a silent looping video.
const base = site.base.replace(/\/$/, "");
const imagesWithBase = {
  name: "images-with-base",
  element: {
    filter: ["img"],
    visit(node, ctx) {
      const { src, alt } = node.properties;
      if (typeof src === "string" && /\.(mp4|webm)$/i.test(src)) {
        ctx.replaceNode(node, {
          type: "element",
          tagName: "video",
          properties: { src: src.startsWith("/") ? base + src : src, ariaLabel: alt, autoplay: true, muted: true, loop: true, playsinline: true },
          children: [],
        });
        return;
      }
      if (typeof src === "string" && src.startsWith("/")) ctx.setProperty(node, "src", base + src);
      ctx.setProperty(node, "loading", "lazy");
      ctx.setProperty(node, "decoding", "async");
    },
  },
};

// Deployment settings come from src/site.config.ts — no need to edit this file.
export default defineConfig({
  site: site.url,
  base: site.base,
  integrations: [editor()], // npm run dev only: the in-browser editor
  markdown: { processor: satteri({ hastPlugins: [imagesWithBase] }) },
});
