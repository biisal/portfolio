import { BlogList } from "@/components/blog/blog-list";
import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import type { BlogPost } from "@/lib/types";

export default function ProjectsPage({ projects }: { projects: BlogPost[] }) {
  return (
    <PageShell>
      <PageHeader>
        <a href="/" className="text-man-accent underline underline-offset-4">
          ← biisal(1)
        </a>
      </PageHeader>
      <div className="mb-14">
        <h1 className="font-mono text-2xl font-bold text-man-bright">
          FILES ({projects.length})
        </h1>
        <p className="mt-3 font-mono text-[15px] leading-7 text-man-text">
          A collection of things I&apos;ve built.
        </p>
      </div>

      {projects.length === 0 ? (
        <p className="font-mono text-[15px] text-man-text">
          No projects found.
        </p>
      ) : (
        <BlogList posts={projects} />
      )}
    </PageShell>
  );
}
