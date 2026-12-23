import { useEffect, useState } from "react";

interface SocialShareProps {
  title: string;
  excerpt: string;
}

export default function SocialShare({ title, excerpt }: SocialShareProps) {
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const copyLink = async () => {
    const url = shareUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const links = [
    {
      label: "x(1)",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`,
    },
    {
      label: "linkedin(1)",
      href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}&summary=${encodeURIComponent(excerpt)}`,
    },
    {
      label: "reddit(1)",
      href: `https://www.reddit.com/submit?url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}`,
    },
    {
      label: "whatsapp(1)",
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} - ${shareUrl}`)}`,
    },
    {
      label: "telegram(1)",
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`,
    },
  ];

  return (
    <section className="mt-14">
      <h2 className="font-bold text-man-bright">SHARE</h2>
      <p className="mt-2 sm:pl-[4ch]">
        {links.map((item) => (
          <span key={item.label}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-man-accent underline underline-offset-4"
            >
              {item.label}
            </a>
            {", "}
          </span>
        ))}
        <button
          type="button"
          onClick={copyLink}
          className="cursor-pointer text-man-accent underline underline-offset-4"
        >
          {copied ? "copied" : "copy-link(1)"}
        </button>
      </p>
    </section>
  );
}
