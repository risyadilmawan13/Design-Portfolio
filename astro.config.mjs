import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { site } from "./src/site.config.ts";

// Markdown images written as "/images/..." get the site's base path
// (e.g. /Design-Portfolio) and load lazily, like images in components.
const base = site.base.replace(/\/$/, "");
const imagesWithBase = {
  name: "images-with-base",
  element: {
    filter: ["img"],
    visit(node, ctx) {
      const src = node.properties.src;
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
  markdown: { processor: satteri({ hastPlugins: [imagesWithBase] }) },
});
