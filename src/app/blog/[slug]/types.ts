/** Shape of a post as handed to BlogPostClient. `date` is the display date. */
export interface BlogPostData {
  slug: string;
  title: string;
  excerpt: string;
  /** Markdown */
  content: string;
  image: string;
  category: string;
  categoryLabel: string;
  author: string;
  authorRole: string;
  authorImage: string;
  authorBio: string;
  date: string;
  readTime: string;
  tags: string[];
}
