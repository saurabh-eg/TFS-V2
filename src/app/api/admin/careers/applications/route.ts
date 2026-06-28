import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { JobApplication } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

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
    const jobId = request.nextUrl.searchParams.get("jobId");

    const filter: Record<string, unknown> = {
      ...buildSearchFilter(search, ["name", "email", "phone"]),
    };

    if (status) {
      filter.status = status;
    }
    
    if (jobId) {
      filter.jobId = jobId;
    }

    const [items, total] = await Promise.all([
      JobApplication.find(filter)
        .populate("jobId", "title department location")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      JobApplication.countDocuments(filter),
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
      "Job applications loaded"
    );
  } catch (error) {
    console.error("Admin applications loading error:", error);
    return sendError("Failed to load applications", 500);
  }
}
