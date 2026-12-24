import { PageHeader } from "@/components/page-header";
import { email } from "@/lib/config";
import { experience } from "@/lib/experience";
import {
  ENVIRONMENT,
  FEATURED_PATCHES,
  FILES,
  formatYearMonth,
} from "@/lib/portfolio";
import { PULL_REQUESTS } from "@/lib/repos";
import type { BlogPost } from "@/lib/types";

const linkClass = "text-man-accent underline underline-offset-4";

export default function Home({ latestPosts }: { latestPosts: BlogPost[] }) {
  const repoCount = PULL_REQUESTS.length;
  const prCount = PULL_REQUESTS.reduce((sum, r) => sum + r.prs.length, 0);

  return (
    <div className="mx-auto max-w-[68ch] px-6 font-mono text-[15px] leading-7 break-words text-man-text">
      <PageHeader>
        <span>BIISAL(1)</span>
      </PageHeader>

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
              <b className="text-man-bright">biisal</b> [--software-engineer]
              [--fullstack]
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="font-bold text-man-bright">DESCRIPTION</h2>
          <div className="mt-2 space-y-4 sm:pl-[4ch]">
            <p>Hi I'm Avisek.</p>
            <p>
              I love tweaking things and seeing what happens. :0
              <br />
              maybe I love Databases too
            </p>
            <p>No Bloat.. You found the place; stay as long as you like.</p>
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
            <p>
              <a href="/os" className={linkClass}>
                all contributions →
              </a>
            </p>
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
    </div>
  );
}
