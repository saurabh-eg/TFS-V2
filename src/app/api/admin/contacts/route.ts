import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Contact } from "@/lib/db/models";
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

    const filter = {
      ...(status && ["new", "read", "replied", "archived"].includes(status)
        ? { status }
        : {}),
      ...buildSearchFilter(search, ["name", "email", "company", "message"]),
    };

    const [items, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Contact.countDocuments(filter),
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
      "Contacts loaded"
    );
  } catch {
    return sendError("Failed to load contacts", 500);
  }
}
