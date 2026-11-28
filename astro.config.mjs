import { defineConfig } from "astro/config";
import { site } from "./src/site.config.ts";

// Deployment settings come from src/site.config.ts — no need to edit this file.
export default defineConfig({
  site: site.url,
  base: site.base,
});
