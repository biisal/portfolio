import { BlogList } from "@/components/blog/blog-list";
import { PageHeader } from "@/components/page-header";
import type { BlogPost } from "@/lib/types";

export default function BlogIndex({ allPosts }: { allPosts: BlogPost[] }) {
  return (
    <div className="mx-auto max-w-[68ch] px-6 font-mono text-[15px] leading-7 break-words text-man-text">
      <PageHeader>
        <a href="/" className="text-man-accent underline underline-offset-4">
          ← biisal(1)
        </a>
      </PageHeader>

      <h1 className="pt-6 mb-6 font-bold text-man-bright">NOTES</h1>
      <main className="  pl-4">
        {allPosts.length === 0 ? (
          <p>No posts found.</p>
        ) : (
          <BlogList posts={allPosts} />
        )}
      </main>
    </div>
  );
}
