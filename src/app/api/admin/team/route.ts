import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Team } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, sendValidationError, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";
import { createTeamSchema } from "@/lib/validations/team";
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
    const filter = {
      ...(status === "active" ? { isActive: true } : status === "inactive" ? { isActive: false } : {}),
      ...buildSearchFilter(search, ["name", "position", "bio"]),
    };

    const [items, total] = await Promise.all([
      Team.find(filter).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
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
    return sendError("Failed to load team members", 500);
  }
}

export async function POST(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    const body = await request.json();

    const result = createTeamSchema.safeParse(body);

    if (!result.success) {
      return sendValidationError(result.error);
    }

    const data = result.data;

    // Auto-generate slug from name if not provided
    if (!data.slug) {
      data.slug = slugify(data.name, { lower: true, strict: true });
    }

    // Auto-generate SEO fields if empty
    if (!data.seo) {
      data.seo = { metaTitle: "", metaDescription: "", ogImage: "" };
    }
    if (!data.seo.metaTitle) {
      data.seo.metaTitle = `${data.name} - ${data.position || "Team Member"} | Tech Field Solution`;
    }
    if (!data.seo.metaDescription) {
      const cleanBio = data.bio ? data.bio.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ") : "";
      data.seo.metaDescription = cleanBio
        ? `${data.name} is a ${data.position || "Team Member"} at Tech Field Solution. ${cleanBio.slice(0, 100)}`
        : `${data.name} is a ${data.position || "Team Member"} at Tech Field Solution.`;
      data.seo.metaDescription = data.seo.metaDescription.slice(0, 160);
    }
    if (!data.seo.ogImage && data.image) {
      data.seo.ogImage = data.image;
    }

    await connectDB();

    const member = await Team.create(data);

    return sendSuccess(toPlain(member.toObject()), "Team member created", 201);
  } catch (error) {
    return sendError(
      error instanceof Error ? error.message : "Failed to create team member",
      500
    );
  }
}
