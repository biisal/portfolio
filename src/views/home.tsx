import { email } from "@/lib/config";
import { experience } from "@/lib/experience";
import { PULL_REQUESTS } from "@/lib/repos";
import type { BlogPost } from "@/lib/types";

const linkClass = "text-man-accent underline underline-offset-4";

const FILES = [
  {
    name: "bAI",
    href: "https://bai.codeltix.com",
    external: true,
    description: "my coding-agent harness. It snapshots what the agent changes, so I can roll it back.",
  },
  {
    name: "RowSQL",
    href: "/blog/i-built-a-multi-database-management-tool-rowsql",
    external: false,
    description: "a web admin panel for PostgreSQL, MySQL and SQLite. Paste a connection string and edit your data.",
  },
  {
    name: "GODO",
    href: "/blog/i-built-my-own-ai-agent-godo",
    external: false,
    description: "a terminal AI agent that manages tasks, runs shell commands and remembers context across sessions.",
  },
  {
    name: "CodeLtix",
    href: "/blog/linux-learnig-platform-with-live-terminal",
    external: false,
    description: "a platform for learning Linux and full-stack development, with courses and a live terminal.",
  },
  {
    name: "GitaLink",
    href: "https://gitalink.in",
    external: true,
    description: "a Bhagavad Gita reading site for busy people. It took me 1.5 years to ship.",
  },
] as const;

const FEATURED_PATCHES = [
  {
    repo: "vercel-labs/skills",
    prs: [
      {
        num: "#2271",
        href: "https://github.com/vercel-labs/skills/pull/2271",
      },
    ],
  },
  {
    repo: "pnpm",
    prs: [
      { num: "#14593", href: "https://github.com/pnpm/pnpm/pull/14593" },
      { num: "#14918", href: "https://github.com/pnpm/pnpm/pull/14918" },
    ],
  },
  {
    repo: "nestjs",
    prs: [
      { num: "#3548", href: "https://github.com/nestjs/nest-cli/pull/3548" },
      { num: "#2", href: "https://github.com/nestjs/marketing-ui/pull/2" },
    ],
  },
  {
    repo: "teambit/bit",
    prs: [
      { num: "#10800", href: "https://github.com/teambit/bit/pull/10800" },
      { num: "#10902", href: "https://github.com/teambit/bit/pull/10902" },
    ],
  },
] as const;

const ENVIRONMENT =
  "Go, Python, TypeScript, Next.js, React, FastAPI, NestJS, PostgreSQL, MongoDB, Redis, Prisma, Docker, AWS, Nginx, Linux, Git, Turborepo";

function formatYearMonth(date: Date) {
  const d = new Date(date);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

export default function Home({
  latestPosts,
}: {
  latestPosts: BlogPost[];
  projects?: BlogPost[];
}) {
  const repoCount = PULL_REQUESTS.length;
  const prCount = PULL_REQUESTS.reduce((sum, r) => sum + r.prs.length, 0);

  return (
    <div className="mx-auto max-w-[68ch] px-6 font-mono text-[15px] leading-7 break-words text-man-text">
      <header className="flex justify-between py-8 text-[13px] text-man-dim">
        <span>BIISAL(1)</span>
        <span>BIISAL(1)</span>
      </header>

      <main className="pt-[8vh] pb-[14vh]">
        <section className="mt-14">
          <h2 className="font-bold text-man-bright">NAME</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <p>
              <b className="text-man-bright">biisal</b> - Avisek Ray, somewhere
              quiet on the internet
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">SYNOPSIS</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <p>
              <b className="text-man-bright">biisal</b> [--backend] [--fullstack]
              [--quiet]
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">DESCRIPTION</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <p>
              Full-stack developer from India, these days focused on the
              backend.
            </p>
            <p>
              I enjoy learning new technologies, but I love exploring how the
              old ones actually work.
            </p>
            <p>
              Currently building{" "}
              <a
                href="https://bai.codeltix.com"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                bAI
              </a>
              .
            </p>
            <p>You found the place; stay as long as you like.</p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">HISTORY</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            {experience.map((item) => (
              <p key={`${item.company}-${item.role}`}>
                {item.period}
                <br />
                <span className="text-man-bright">
                  {item.role}, {item.company}
                </span>
                {item.summary ? (
                  <>
                    <br />
                    {item.summary}
                  </>
                ) : null}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">MY PROJECTS</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <ul className="space-y-4">
              {FILES.map((file) => (
                <li key={file.name}>
                  <a
                    href={file.href}
                    target={file.external ? "_blank" : undefined}
                    rel={file.external ? "noopener noreferrer" : undefined}
                    className={linkClass}
                  >
                    {file.name}
                  </a>
                  <span className="block">{file.description}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">PATCHES</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <p>
              About {prCount} pull requests across {repoCount} open source
              projects. A few:
            </p>
            <ul>
              {FEATURED_PATCHES.map((item) => (
                <li key={item.repo}>
                  <span className="text-man-bright">{item.repo}</span>{" "}
                  {item.prs.map((pr, idx) => (
                    <span key={pr.href}>
                      {idx > 0 ? " " : null}
                      <a
                        href={pr.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {pr.num}
                      </a>
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">NOTES</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <ul className="space-y-2">
              {latestPosts.map((post) => (
                <li key={post.id} className="gap-[2ch] sm:flex">
                  <span className="shrink-0 text-man-dim">
                    {formatYearMonth(post.created_at)}
                  </span>
                  <br className="sm:hidden" />
                  <a href={`/blog/${post.slug}`} className={linkClass}>
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
            <p>
              <a href="/blog" className={linkClass}>
                all writing →
              </a>
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">ENVIRONMENT</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <p>{ENVIRONMENT}</p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">SEE ALSO</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <p>
              <a
                href="https://github.com/biisal"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                github(1)
              </a>
              ,{" "}
              <a
                href="https://linkedin.com/in/biisal"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                linkedin(1)
              </a>
              ,{" "}
              <a
                href="https://x.com/biisal18"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                x(1)
              </a>
              ,{" "}
              <a
                href="https://youtube.com/@biisal18/streams"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                youtube(1)
              </a>
              ,{" "}
              <a href={`mailto:${email}`} className={linkClass}>
                mail(1)
              </a>
            </p>
            <p className="pt-4">
              ${" "}
              <span className="inline-block h-[1.1em] w-[1ch] align-text-bottom bg-man-accent animate-pulse motion-reduce:animate-none" />
            </p>
          </div>
        </section>
      </main>

      <footer className="flex justify-between py-8 text-[13px] text-man-dim">
        <span>codeltix.com</span>
        <span>2026</span>
      </footer>
    </div>
  );
}
