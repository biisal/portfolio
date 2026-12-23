import { Link } from "@/components/link";
import { cn } from "@/lib/utils";

interface BlogTagsProps {
  tags: string[];
  className?: string;
}

export function BlogTags({ tags, className }: BlogTagsProps) {
  if (!tags || tags.length === 0) return null;

  return (
    <section className={cn(className)}>
      <h2 className="font-bold text-man-bright">TAGS</h2>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 sm:pl-[4ch]">
        {tags.map((tag) => (
          <Link
            key={tag}
            to={`/tags/${encodeURIComponent(tag)}`}
            className="text-man-accent underline underline-offset-4"
          >
            #{tag}
          </Link>
        ))}
      </p>
    </section>
  );
}
