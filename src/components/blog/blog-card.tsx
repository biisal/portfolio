import { Link } from "@/components/link";
import type { BlogPost } from "@/lib/types";

interface BlogCardProps {
  post: BlogPost;
}

function formatYearMonth(date: Date) {
  const d = new Date(date);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <li className="gap-[2ch] sm:flex">
      <span className="shrink-0 text-man-dim">
        {formatYearMonth(post.created_at)}
      </span>
      <br className="sm:hidden" />
      <Link
        to={`/blog/${post.slug}`}
        className="text-man-accent underline underline-offset-4"
      >
        {post.title}
      </Link>
    </li>
  );
}
