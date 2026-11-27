import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostClient from "./BlogPostClient";
import type { BlogPostData } from "./types";
import { getAllPosts, getPost, type BlogPost } from "@/lib/content/blog";
import { siteConfig } from "@/config/site";

// Posts come from content/blog/*.md and are built as static HTML at deploy time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

function toClientPost(post: BlogPost, withContent = true): BlogPostData {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: withContent ? post.content : "",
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

  const title = `${post.title} | Tech Field Solution`;
  const seoTitle = title.length > 60 ? `${title.slice(0, 57).trimEnd()}...` : title;
  const description = post.excerpt.length > 155 ? `${post.excerpt.slice(0, 152).trimEnd()}...` : post.excerpt;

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
      authors: [post.author],
      tags: post.tags,
      images: [{ url: absolute(post.image), width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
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
      faqs.push({ question, answer: answer.join(" ").replace(/\s+/g, " ").trim() });
    }
    answer = [];
  };
  for (const line of markdown.split("\n")) {
    const t = line.trim();
    if ((t.startsWith("##") || t.startsWith("**")) && t.endsWith("?")) {
      flush();
      question = t.replace(/^#+\s*/, "").replace(/^\*\*Q:\s*/, "").replace(/^\*\*\s*/, "").replace(/\*\*$/, "").trim();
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
  const faqs = extractFaqs(post.content);

  const schemas: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: absolute(post.image),
      ...(isoDate ? { datePublished: isoDate, dateModified: isoDate } : {}),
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
