import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Job } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, toPlain } from "@/lib/api/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const search = request.nextUrl.searchParams.get("search");
    
    const filter = {
      isActive: true,
      ...buildSearchFilter(search, ["title", "department", "location", "description"]),
    };

    const [items, total] = await Promise.all([
      Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Job.countDocuments(filter),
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
      "Careers loaded"
    );
  } catch (error) {
    console.error("Failed to load careers:", error);
    return sendSuccess(
      {
        items: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          pages: 1,
        },
      },
      "Careers loaded from fallback"
    );
  }
}
