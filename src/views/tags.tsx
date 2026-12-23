import { Link } from "@/components/link";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";

export default function TagsIndexPage({
  tags,
}: {
  tags: { name: string; count: number }[];
}) {
  return (
    <PageShell>
      <PageHeader>
        <Link
          to="/blog"
          className="text-man-accent underline underline-offset-4"
        >
          ← all writing
        </Link>
      </PageHeader>
      <div className="mb-14">
        <h1 className="font-mono text-2xl font-bold text-man-bright">
          TAGS ({tags.length})
        </h1>
      </div>

      {tags.length === 0 ? (
        <p className="font-mono text-[15px] text-man-text">No tags found.</p>
      ) : (
        <div className="flex flex-wrap gap-x-5 gap-y-2.5 font-mono text-[14px]">
          {tags.map((tag) => (
            <Link
              key={tag.name}
              to={`/tags/${encodeURIComponent(tag.name)}`}
              className="text-man-accent underline underline-offset-4"
            >
              #{tag.name}{" "}
              <span className="text-man-dim no-underline">({tag.count})</span>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
