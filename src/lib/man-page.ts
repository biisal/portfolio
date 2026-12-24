import { email } from "@/lib/config";
import { experience } from "@/lib/experience";
import {
  ENVIRONMENT,
  FEATURED_PATCHES,
  FILES,
  formatYearMonth,
} from "@/lib/portfolio";
import { SITE } from "@/lib/site";
import type { BlogPost } from "@/lib/types";

const WIDTH = 78;
const INDENT = "    ";

// Dark theme man-page palette from globals.css, as 24-bit ANSI (no background).
const TEXT = "\x1b[38;2;169;172;166m";
const BASE = TEXT;
const RESET = "\x1b[0m";
const BOLD_BRIGHT = "\x1b[1m\x1b[38;2;232;230;223m";
const BRIGHT = "\x1b[38;2;232;230;223m";
const DIM = "\x1b[38;2;125;128;121m";
const ACCENT = "\x1b[4m\x1b[38;2;217;168;102m";

const paint = (text: string, style: string) => `${style}${text}${RESET}${BASE}`;

const hyperlink = (label: string, href: string) =>
  `\x1b]8;;${href}\x1b\\${label}\x1b]8;;\x1b\\`;

const absolute = (href: string) =>
  /^(https?:|mailto:)/.test(href) ? href : `${SITE}${href}`;

const link = (label: string, href: string) =>
  paint(hyperlink(label, absolute(href)), ACCENT);

const line = (...parts: string[]) => `${BASE}${parts.join("")}${RESET}`;

const blank = () => "";

function wrapPlain(text: string, width: number): string[] {
  return text.split("\n").flatMap((paragraph) => {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (!words.length) return [""];
    const lines: string[] = [];
    let current = "";
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= width) {
        current += ` ${word}`;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  });
}

function spread(left: string, center: string, right: string) {
  const gap = WIDTH - left.length - center.length - right.length;
  const leftGap = Math.max(2, Math.floor(gap / 2));
  const rightGap = Math.max(2, gap - leftGap);
  return `${left}${" ".repeat(leftGap)}${center}${" ".repeat(rightGap)}${right}`;
}

export function renderManPage(latestPosts: BlogPost[]): string {
  const out: string[] = [];
  const heading = (title: string) => out.push(line(paint(title, BOLD_BRIGHT)));
  const paragraph = (text: string) => {
    for (const wrapped of wrapPlain(text, WIDTH - INDENT.length)) {
      out.push(line(INDENT + wrapped));
    }
  };

  const repoCount = FEATURED_PATCHES.length;
  const prCount = FEATURED_PATCHES.reduce(
    (sum, item) => sum + item.prs.length,
    0
  );

  out.push(
    line(
      paint(spread("BIISAL(1)", "General Commands Manual", "BIISAL(1)"), DIM)
    )
  );
  out.push(blank());

  heading("NAME");
  out.push(
    line(
      INDENT +
        paint("biisal", BOLD_BRIGHT) +
        " - Avisek Ray, somewhere quiet on the internet"
    )
  );
  out.push(blank());

  heading("SYNOPSIS");
  out.push(
    line(
      INDENT +
        paint("biisal", BOLD_BRIGHT) +
        " [--software-engineer] [--fullstack]"
    )
  );
  out.push(blank());

  heading("DESCRIPTION");
  paragraph("Hi I'm Avisek.");
  paragraph(
    "I love tweaking things and seeing what happens. :0\nmaybe I love Databases too"
  );
  paragraph("No Bloat.. You found the place; stay as long as you like.");
  out.push(blank());

  heading("HISTORY");
  experience.forEach((item, index) => {
    if (index > 0) out.push(blank());
    if (item.period) out.push(line(INDENT + item.period));
    out.push(line(INDENT + paint(`${item.role}, ${item.company}`, BRIGHT)));
    if (item.summary) paragraph(item.summary);
  });
  out.push(blank());

  heading("PATCHES");
  paragraph(
    `About ${prCount} pull requests across ${repoCount} open source projects. A few:`
  );
  for (const item of FEATURED_PATCHES) {
    const links = item.prs.map((pr) => link(pr.num, pr.href)).join(" ");
    out.push(line(INDENT + paint(item.repo, BRIGHT) + " " + links));
  }
  out.push(line(INDENT + link("all contributions →", "/os")));
  out.push(blank());

  heading("NOTES");
  for (const post of latestPosts) {
    const date = formatYearMonth(post.created_at);
    const prefix = INDENT + paint(date, DIM) + "  ";
    const continuation = INDENT + " ".repeat(date.length + 2);
    const titleWidth = WIDTH - INDENT.length - date.length - 2;
    wrapPlain(post.title, titleWidth).forEach((titleLine, index) => {
      out.push(
        line(
          index === 0 ? prefix : continuation,
          link(titleLine, `/blog/${post.slug}`)
        )
      );
    });
  }
  out.push(line(INDENT + link("all writing →", "/blog")));
  out.push(blank());

  heading("MY PROJECTS");
  FILES.forEach((file, index) => {
    if (index > 0) out.push(blank());
    out.push(line(INDENT + link(file.name, file.href)));
    paragraph(file.description);
  });
  out.push(blank());

  heading("ENVIRONMENT");
  paragraph(ENVIRONMENT);
  out.push(blank());

  heading("SEE ALSO");
  const seeAlso = [
    { label: "github(1)", href: "https://github.com/biisal" },
    { label: "linkedin(1)", href: "https://linkedin.com/in/biisal" },
    { label: "x(1)", href: "https://x.com/biisal18" },
    {
      label: "youtube(1)",
      href: "https://youtube.com/@biisal18/streams",
    },
    { label: "mail(1)", href: `mailto:${email}` },
  ];
  out.push(
    line(INDENT + seeAlso.map((item) => link(item.label, item.href)).join(", "))
  );
  out.push(blank());
  out.push(line(INDENT + "$ " + paint("█", "\x1b[38;2;217;168;102m")));
  out.push(blank());
  out.push(
    line(
      paint(
        `biis.al${" ".repeat(WIDTH - "biis.al".length - "2026".length)}2026`,
        DIM
      )
    )
  );

  return `${out.join("\n")}\n`;
}
