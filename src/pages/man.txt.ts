import { getPosts } from "@/lib/blogs";
import { renderManPage } from "@/lib/man-page";

export const GET = () =>
  new Response(renderManPage(getPosts("all", 4)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
