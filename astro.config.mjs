import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import { isCliUserAgent } from "./src/lib/cli-request.ts";

// In `astro dev`, rewrite `/` to the man page for curl/wget. Production uses
// redirects in vercel.json and src/worker.ts for Cloudflare.
const cliManPage = {
  name: "cli-man-page",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      const path = req.url?.split("?")[0];
      if (path === "/" && isCliUserAgent(req.headers["user-agent"])) {
        req.url = "/man.txt";
      }
      next();
    });
  },
};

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
  vite: { plugins: [tailwindcss(), cliManPage] },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
});
