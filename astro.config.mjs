import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Fully static output: every route (home, blog posts, tags) is prerendered to
// HTML at build time and served straight from Vercel's CDN. No adapter needed.
export default defineConfig({
  site: "https://biis.al",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  markdown: {
    shikiConfig: {
      themes: {
        light: "vitesse-light",
        dark: "vitesse-dark",
      },
      defaultColor: "light",
      transformers: [
        {
          pre(node) {
            this.addClassToHast(node, "code-block");
          },
        },
      ],
    },
  },
  integrations: [mdx(), react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
});
