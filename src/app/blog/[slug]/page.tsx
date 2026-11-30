import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient from "./BlogPostClient";
import type { BlogFAQ, BlogPostData } from "./types";
import { getAllPosts, getPost, type BlogPost } from "@/lib/content/blog";
import { siteConfig } from "@/config/site";

// Posts come from content/blog/*.md and are built as static HTML at deploy time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

/**
 * Splits a post at its "## Frequently Asked Questions" section. Questions are
 * "### Q: ...?", "### ...?" or "**...?**" lines; each answer is the Markdown
 * up to the next question. The section ends at the next "## " heading.
 */
function splitFaqSection(markdown: string): { before: string; faqs: BlogFAQ[]; after: string } {
  const lines = markdown.split("\n");
  const start = lines.findIndex((l) => /^##\s+(faqs?|frequently asked questions)\s*$/i.test(l.trim()));
  if (start === -1) return { before: markdown, faqs: [], after: "" };
  let end = lines.findIndex((l, i) => i > start && /^##\s/.test(l.trim()));
  if (end === -1) end = lines.length;

  const faqs: BlogFAQ[] = [];
  let current: BlogFAQ | null = null;
  const body: string[] = [];
  const push = () => {
    if (current) {
      current.answer = body.join("\n").trim();
      if (current.answer) faqs.push(current);
    }
    body.length = 0;
  };
  for (const line of lines.slice(start + 1, end)) {
    const t = line.trim();
    const plain = t.replace(/^#+\s*/, "").replace(/^\*\*/, "").replace(/\*\*$/, "").replace(/^Q:\s*/, "").trim();
    if ((t.startsWith("#") || (t.startsWith("**") && t.endsWith("**"))) && plain.endsWith("?")) {
      push();
      current = { question: plain, answer: "" };
    } else if (current) {
      body.push(line);
    }
  }
  push();

  if (faqs.length === 0) return { before: markdown, faqs: [], after: "" };
  return {
    before: lines.slice(0, start).join("\n").trim(),
    faqs,
    after: lines.slice(end).join("\n").trim(),
  };
}

/** Markdown to plain text for schema: links keep their text, emphasis and code marks go. */
function plainText(markdown: string) {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|`/g, "")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

function toClientPost(post: BlogPost, withContent = true): BlogPostData {
  const split = withContent ? splitFaqSection(post.content) : { before: "", faqs: [], after: "" };
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: split.before,
    faqs: split.faqs,
    contentAfter: split.after,
    image: post.image,
    category: post.category,
    categoryLabel: post.categoryLabel,
    author: post.author,
    authorRole: post.authorRole,
    authorImage: post.authorImage,
    authorBio: post.authorBio,
    date: post.dateLabel,
    readTime: post.readTime,
    tags: post.tags,
  };
}

const absolute = (url: string) => (url.startsWith("http") ? url : `${siteConfig.url}${url}`);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post Not Found" };

  // An explicit seoTitle wins. Otherwise add the brand only when it fits, and never cut a title mid-word.
  const branded = `${post.title} | Tech Field Solution`;
  const seoTitle = post.seoTitle || (branded.length <= 60 ? branded : post.title);
  const description = post.seoDescription || post.excerpt;

  return {
    title: { absolute: seoTitle },
    description,
    alternates: { canonical: `${siteConfig.url}/blog/${post.slug}` },
    keywords: post.tags,
    authors: [{ name: post.author }],
    openGraph: {
      title: seoTitle,
      description,
      type: "article",
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      authors: [post.author],
      tags: post.tags,
      images: [{ url: absolute(post.image), width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: [absolute(post.image)],
    },
  };
}

/**
 * Questions written in the post itself (a "## ...?" or "**...?**" line followed
 * by its answer). Only these go into FAQ schema: Google requires FAQ markup to
 * match questions visible on the page.
 */
function extractFaqs(markdown: string) {
  const faqs: Array<{ question: string; answer: string }> = [];
  let question = "";
  let answer: string[] = [];
  const flush = () => {
    if (question && answer.length > 0) {
      // Plain text for the schema: links keep their text, bold and code marks go.
      const text = answer
        .join(" ")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/\*\*|`/g, "")
        .replace(/\s+/g, " ")
        .trim();
      faqs.push({ question, answer: text });
    }
    answer = [];
  };
  for (const line of markdown.split("\n")) {
    const t = line.trim();
    // "## Q: ...?", "### ...?" or a bold line "**...?**"; the "Q:" prefix is not part of the question.
    const plain = t.replace(/^#+\s*/, "").replace(/^\*\*/, "").replace(/\*\*$/, "").replace(/^Q:\s*/, "").trim();
    if ((t.startsWith("##") || t.startsWith("**")) && plain.endsWith("?")) {
      flush();
      question = plain;
    } else if (t.startsWith("#")) {
      // Any other heading ends the current answer.
      flush();
      question = "";
    } else if (question && t && !t.startsWith("-") && !t.startsWith("*") && !t.startsWith("#")) {
      answer.push(t);
    }
  }
  flush();
  return faqs;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Same category first, then the newest others, up to three.
  const others = getAllPosts().filter((p) => p.slug !== post.slug);
  const relatedPosts = [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category),
  ]
    .slice(0, 3)
    .map((p) => toClientPost(p, false));

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const isoDate = post.date ? new Date(post.date).toISOString() : undefined;
  const isoUpdated = post.updated ? new Date(post.updated).toISOString() : isoDate;
  // The FAQ section when the post has one (exactly what the accordion shows), otherwise any question headings.
  const sectionFaqs = splitFaqSection(post.content).faqs;
  const faqs =
    sectionFaqs.length > 0
      ? sectionFaqs.map((f) => ({ question: f.question, answer: plainText(f.answer) }))
      : extractFaqs(post.content);

  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: absolute(post.image),
      ...(isoDate ? { datePublished: isoDate, dateModified: isoUpdated } : {}),
      ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
      author: { "@type": "Organization", name: post.author, url: siteConfig.url },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        logo: { "@type": "ImageObject", url: `${siteConfig.url}/favicon-32x32.png` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  if (faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <BlogPostClient post={toClientPost(post)} relatedPosts={relatedPosts} />
    </>
  );
}
