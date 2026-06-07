import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPost } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { createBlogPostSchema } from "@/lib/validations/blog";
import slugify from "slugify";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();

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
    return sendError("Failed to load blog posts", 500);
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const body = await request.json();

    const result = createBlogPostSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Auto-generate slug from title if not provided
    if (!data.slug) {
      data.slug = slugify(data.title, { lower: true, strict: true });
    }

    // Assign author from authenticated user's ID
    data.author = access.userId;

    await connectDB();

    const post = await BlogPost.create(data);

    return sendSuccess(toPlain(post.toObject()), "Blog post created", 201);
  } catch (error) {
    return sendError(
      error instanceof Error ? error.message : "Failed to create blog post",
      500
    );
  }
}
