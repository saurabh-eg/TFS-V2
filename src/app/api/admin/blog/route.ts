import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPost, User } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultBlogPosts = [
  {
    title: "Getting Started with Next.js 16",
    slug: "getting-started-with-nextjs-16",
    author: "Admin",
    excerpt: "Learn how to build modern web applications with Next.js 16 and Turbopack for lightning-fast performance.",
    content: "Next.js 16 introduces Turbopack, a revolutionary bundler written in Rust. In this comprehensive guide, we'll explore the new features and best practices for building scalable applications.",
    category: "Technology",
    tags: ["nextjs", "turbopack", "react", "web-development"],
    featured: true,
    published: true,
    isActive: true,
    publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    readTime: "5 min read",
  },
  {
    title: "AI in Modern Web Development",
    slug: "ai-in-modern-web-development",
    author: "Admin",
    excerpt: "Discover how AI is transforming web development and what tools you should learn in 2026.",
    content: "Artificial Intelligence is reshaping the landscape of web development. From code generation to intelligent debugging, AI tools are becoming essential for modern developers.",
    category: "AI & Machine Learning",
    tags: ["ai", "machine-learning", "development", "trends"],
    featured: true,
    published: true,
    isActive: true,
    publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    readTime: "7 min read",
  },
  {
    title: "Best Practices for API Design",
    slug: "best-practices-for-api-design",
    author: "Admin",
    excerpt: "Master the principles of designing scalable and maintainable APIs for your applications.",
    content: "Building robust APIs requires careful planning and adherence to best practices. This guide covers RESTful principles, versioning strategies, and error handling patterns.",
    category: "Backend Development",
    tags: ["api", "rest", "backend", "design-patterns"],
    featured: false,
    published: true,
    isActive: true,
    publishedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
    readTime: "8 min read",
  },
  {
    title: "Mobile App Development Trends 2026",
    slug: "mobile-app-development-trends-2026",
    author: "Admin",
    excerpt: "Explore the latest trends in mobile app development and what technologies to adopt.",
    content: "The mobile development landscape continues to evolve. Cross-platform frameworks, improved developer experience, and performance optimizations are reshaping how we build mobile apps.",
    category: "Mobile Development",
    tags: ["mobile", "cross-platform", "react-native", "flutter"],
    featured: true,
    published: true,
    isActive: true,
    publishedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000),
    readTime: "6 min read",
  },
];

async function ensureDefaultBlogPosts() {
  const postCount = await BlogPost.countDocuments({});

  if (postCount > 0) {
    return;
  }

  await BlogPost.insertMany(defaultBlogPosts, { ordered: false });
}

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    await ensureDefaultBlogPosts();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const search = request.nextUrl.searchParams.get("search");
    const status = request.nextUrl.searchParams.get("status");
    const category = request.nextUrl.searchParams.get("category");
    const filter = {
      ...(status === "published" ? { published: true } : status === "draft" ? { published: false } : {}),
      ...(category && category !== "all" ? { category } : {}),
      ...buildSearchFilter(search, ["title", "excerpt", "content", "tags"]),
    };

    const [items, total] = await Promise.all([
      BlogPost.find(filter).sort({ publishedAt: -1, createdAt: -1 }).skip(skip).limit(limit).populate("author", "name image role").lean(),
      BlogPost.countDocuments(filter),
    ]);

    return sendSuccess(
      {
        items: toPlain(items),
        pagination: {
          page,
          limit,
          total,
          pages: Math.max(1, Math.ceil(total / limit)),
        },
      },
      "Blog posts loaded"
    );
  } catch {
    return sendSuccess(
      {
        items: [],
        pagination: {
          page: 1,
          limit: 12,
          total: 0,
          pages: 1,
        },
      },
      "Blog posts loaded from fallback"
    );
  }
}
