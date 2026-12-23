import Giscus from "@giscus/react";

import { useTheme } from "@/lib/theme";

export function Comments() {
  const theme = useTheme();

  return (
    <Giscus
      repo="biisal/blog-comments"
      repoId="R_kgDOTgVedA"
      category="Announcements"
      categoryId="DIC_kwDOTgVedM4DBvQu"
      mapping="pathname"
      strict="0"
      reactionsEnabled="1"
      emitMetadata="1"
      inputPosition="bottom"
      theme={theme === "dark" ? "noborder_dark" : "noborder_light"}
      lang="en"
      loading="lazy"
    />
  );
}
