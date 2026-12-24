export const FILES = [
  {
    name: "bAI",
    href: "https://bai.codeltix.com",
    external: true,
    description:
      "my coding-agent harness. It snapshots what the agent changes, so I can roll it back.",
  },
  {
    name: "RowSQL",
    href: "/blog/i-built-a-multi-database-management-tool-rowsql",
    external: false,
    description:
      "a web admin panel for PostgreSQL, MySQL and SQLite. Paste a connection string and edit your data.",
  },
  {
    name: "GODO",
    href: "/blog/i-built-my-own-ai-agent-godo",
    external: false,
    description:
      "a terminal AI agent that manages tasks, runs shell commands and remembers context across sessions.",
  },
  {
    name: "CodeLtix",
    href: "/blog/linux-learnig-platform-with-live-terminal",
    external: false,
    description:
      "a platform for learning Linux and full-stack development, with courses and a live terminal.",
  },
  {
    name: "GitaLink",
    href: "https://gitalink.in",
    external: true,
    description:
      "a Bhagavad Gita reading site for busy people. It took me 1.5 years to ship.",
  },
] as const;

export const FEATURED_PATCHES = [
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

export const ENVIRONMENT =
  "Go, Python, TypeScript, Next.js, React, FastAPI, NestJS, PostgreSQL, MongoDB, Redis, Prisma, Docker, AWS, Nginx, Linux, Git, Turborepo";

export function formatYearMonth(date: Date) {
  const d = new Date(date);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}
