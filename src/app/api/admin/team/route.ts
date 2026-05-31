import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Team } from "@/lib/db/models";
import { buildSearchFilter, parsePagination, sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultTeamMembers = [
  {
    name: "John Developer",
    slug: "john-developer",
    position: "Lead Full Stack Developer",
    bio: "Expert in Next.js, Node.js, and Cloud Technologies with 8+ years of experience.",
    image: "/images/team/member-1.jpg",
    email: "john@techfieldsolution.com",
    socialLinks: {
      linkedin: "https://linkedin.com/in/johndeveloper",
      github: "https://github.com/johndeveloper",
      twitter: "https://twitter.com/johndeveloper",
    },
    isActive: true,
    order: 1,
  },
  {
    name: "Sarah Designer",
    slug: "sarah-designer",
    position: "Senior UI/UX Designer",
    bio: "Creative designer specialized in user experience and modern design systems.",
    image: "/images/team/member-2.jpg",
    email: "sarah@techfieldsolution.com",
    socialLinks: {
      linkedin: "https://linkedin.com/in/sarahdesigner",
      dribbble: "https://dribbble.com/sarahdesigner",
      twitter: "https://twitter.com/sarahdesigner",
    },
    isActive: true,
    order: 2,
  },
  {
    name: "Alex Manager",
    slug: "alex-manager",
    position: "Project Manager",
    bio: "Experienced project manager ensuring timely delivery of high-quality solutions.",
    image: "/images/team/member-3.jpg",
    email: "alex@techfieldsolution.com",
    socialLinks: {
      linkedin: "https://linkedin.com/in/alexmanager",
      twitter: "https://twitter.com/alexmanager",
    },
    isActive: true,
    order: 3,
  },
  {
    name: "Maria DevOps",
    slug: "maria-devops",
    position: "DevOps Engineer",
    bio: "Cloud infrastructure expert specializing in AWS, Docker, and Kubernetes.",
    image: "/images/team/member-4.jpg",
    email: "maria@techfieldsolution.com",
    socialLinks: {
      linkedin: "https://linkedin.com/in/mariadevops",
      github: "https://github.com/mariadevops",
    },
    isActive: true,
    order: 4,
  },
];

async function ensureDefaultTeamMembers() {
  const teamCount = await Team.countDocuments({});

  if (teamCount > 0) {
    return;
  }

  await Team.insertMany(defaultTeamMembers, { ordered: false });
}

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    await ensureDefaultTeamMembers();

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
