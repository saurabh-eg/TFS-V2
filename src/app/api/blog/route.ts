import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPost } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendSuccess, toPlain } from "@/lib/api/http";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const category = request.nextUrl.searchParams.get("category");
    const search = request.nextUrl.searchParams.get("search");
    const filter = {
      published: true,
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
