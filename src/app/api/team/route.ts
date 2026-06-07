import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Team } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendSuccess, toPlain } from "@/lib/api/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const search = request.nextUrl.searchParams.get("search");
    const filter = {
      isActive: true,
      ...buildSearchFilter(search, ["name", "position", "bio"]),
    };

    const [items, total] = await Promise.all([
      Team.find(filter).sort({ order: 1, createdAt: 1 }).skip(skip).limit(limit).lean(),
      Team.countDocuments(filter),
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
      "Team members loaded"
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
      "Team members loaded from fallback"
    );
  }
}
