import { PageHeader } from "@/components/page-header";
import { PageShell } from "@/components/page-shell";
import { PULL_REQUESTS } from "@/lib/repos";

const linkClass = "text-man-accent underline underline-offset-4";

function getPrNumber(url: string) {
  const match = url.match(/\/pull\/(\d+)/);
  return match ? `#${match[1]}` : "pr";
}

export default function OpenSourcePage() {
  const repoCount = PULL_REQUESTS.length;
  const prCount = PULL_REQUESTS.reduce((sum, r) => sum + r.prs.length, 0);

  return (
    <PageShell>
      <PageHeader>
        <a href="/" className={linkClass}>
          ← biisal(1)
        </a>
      </PageHeader>

      <main className="pt-6">
        <section>
          <h1 className="font-bold text-man-bright">OPEN SOURCE</h1>
          <div className="mt-2 sm:pl-[4ch]">
            <p>
              {prCount} pull requests across {repoCount} open source projects.
            </p>
          </div>
        </section>

        {PULL_REQUESTS.map((item) => (
          <section key={item.repo} className="mt-10">
            <h2 className="font-bold text-man-bright">
              {item.repoUrl ? (
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  {item.repo}
                </a>
              ) : (
                item.repo
              )}
            </h2>
            <ul className="mt-2 space-y-2 sm:pl-[4ch]">
              {item.prs.map((pr) => (
                <li key={pr.prUrl} className="gap-[2ch] sm:flex">
                  <a
                    href={pr.prUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${linkClass} shrink-0`}
                  >
                    {getPrNumber(pr.prUrl)}
                  </a>
                  <br className="sm:hidden" />
                  <span>{pr.title}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </PageShell>
  );
}
