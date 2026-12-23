import { BlogList } from "@/components/blog/blog-list";
import type { BlogPost } from "@/lib/types";

export default function BlogIndex({ allPosts }: { allPosts: BlogPost[] }) {
  return (
    <div className="mx-auto max-w-[68ch] px-6 font-mono text-[15px] leading-7 break-words text-man-text">
      <header className="py-8 text-[13px]">
        <a href="/" className="text-man-accent underline underline-offset-4">
          ← biisal(1)
        </a>
      </header>

      <main className="pt-6 pb-20">
        <h1 className="mb-6 font-bold text-man-bright">NOTES</h1>
        {allPosts.length === 0 ? <p>No posts found.</p> : <BlogList posts={allPosts} />}
      </main>
    </div>
  );
}
