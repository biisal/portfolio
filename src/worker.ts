import { isCliRequest } from "./lib/cli-request";

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
}

// Cloudflare static-assets worker: only `/` runs through here, everything
// else is served straight from ./dist.
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/" && isCliRequest(request)) {
      const manPage = await env.ASSETS.fetch(
        new Request(new URL("/man.txt", url), request)
      );
      if (manPage.ok) {
        return new Response(manPage.body, {
          status: manPage.status,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=0, must-revalidate",
            Vary: "User-Agent",
          },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};
