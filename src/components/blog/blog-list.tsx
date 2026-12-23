import { BlogCard } from "@/components/blog/blog-card";
import type { BlogPost } from "@/lib/types";

/** Posts are already sorted newest-first by `getPosts`. */
export function BlogList({ posts }: { posts: BlogPost[] }) {
  return (
    <ul className="space-y-2">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </ul>
  );
}
