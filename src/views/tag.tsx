import { BlogList } from "@/components/blog/blog-list";
import { Link } from "@/components/link";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import type { BlogPost } from "@/lib/types";

export default function TagsPage({
  tag,
  posts,
}: {
  tag: string;
  posts: BlogPost[];
}) {
  return (
    <PageShell>
      <PageHeader>
        <Link
          to="/tags"
          className="text-man-accent underline underline-offset-4"
        >
          ← all tags
        </Link>
      </PageHeader>
      <div className="mb-14">
        <h1 className="font-mono text-2xl font-bold text-man-bright">
          #{tag} ({posts.length})
        </h1>
      </div>

      {posts.length === 0 ? (
        <p className="font-mono text-[15px] text-man-text">
          No published posts tagged &quot;{tag}&quot;.
        </p>
      ) : (
        <BlogList posts={posts} />
      )}
    </PageShell>
  );
}
