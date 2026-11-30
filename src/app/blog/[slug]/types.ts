export interface BlogFAQ {
  question: string;
  /** Markdown */
  answer: string;
}

/** Shape of a post as handed to BlogPostClient. `date` is the display date. */
export interface BlogPostData {
  slug: string;
  title: string;
  excerpt: string;
  /** Markdown before the FAQ section (the whole post when it has none). */
  content: string;
  /** The post's FAQ section, shown as an accordion. Answers are Markdown. */
  faqs: BlogFAQ[];
  /** Markdown after the FAQ section, if any. */
  contentAfter: string;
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
