import { BlogPageClient } from "./BlogPageClient";
import { getBlogCards } from "@/lib/content/cards";

// Static: built from content/blog/*.md at deploy time.
export default function BlogPage() {
  return <BlogPageClient posts={getBlogCards()} />;
}
