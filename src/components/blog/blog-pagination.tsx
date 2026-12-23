import { Link } from "@/components/link";

interface BlogPostLink {
  title: string;
  slug: string;
}

interface BlogPaginationProps {
  prevPost?: BlogPostLink | null;
  nextPost?: BlogPostLink | null;
}

export default function BlogPagination({
  prevPost,
  nextPost,
}: BlogPaginationProps) {
  if (!prevPost && !nextPost) return null;

  return (
    <section className="mt-14">
      <h2 className="font-bold text-man-bright">SEE ALSO</h2>
      <div className="mt-2 space-y-2 sm:pl-[4ch]">
        {prevPost && (
          <p>
            <span className="text-man-dim">prev  </span>
            <Link
              to={`/blog/${prevPost.slug}`}
              className="text-man-accent underline underline-offset-4"
            >
              {prevPost.title}
            </Link>
          </p>
        )}
        {nextPost && (
          <p>
            <span className="text-man-dim">next  </span>
            <Link
              to={`/blog/${nextPost.slug}`}
              className="text-man-accent underline underline-offset-4"
            >
              {nextPost.title}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
