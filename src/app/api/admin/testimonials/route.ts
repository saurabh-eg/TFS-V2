import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Testimonial } from "@/lib/db/models";
import { parsePagination, sendError, sendSuccess, toPlain } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const defaultTestimonials = [
  {
    clientName: "Sarah Johnson",
    clientRole: "CEO & Founder",
    company: "TechStartup Inc.",
    content: "Working with Tech Field Solution was transformative. Their team delivered a cutting-edge web application that exceeded our expectations in every way.",
    rating: 5,
    featured: true,
    isActive: true,
    order: 1,
  },
  {
    clientName: "Michael Chen",
    clientRole: "Product Manager",
    company: "Digital Innovations",
    content: "The team's expertise in mobile development is unmatched. They built our iOS and Android apps with exceptional attention to detail and performance.",
    rating: 5,
    featured: true,
    isActive: true,
    order: 2,
  },
  {
    clientName: "Emma Rodriguez",
    clientRole: "CTO",
    company: "CloudTech Solutions",
    content: "From infrastructure design to deployment, Tech Field Solution provided comprehensive cloud solutions that improved our system reliability by 40%.",
    rating: 5,
    featured: true,
    isActive: true,
    order: 3,
  },
  {
    clientName: "David Wilson",
    clientRole: "Director of Operations",
    company: "Enterprise Corp",
    content: "Professional, reliable, and innovative. Tech Field Solution consistently delivers high-quality solutions on time and within budget.",
    rating: 5,
    featured: false,
    isActive: true,
    order: 4,
  },
];

async function ensureDefaultTestimonials() {
  const testimonialCount = await Testimonial.countDocuments({});

  if (testimonialCount > 0) {
    return;
  }

  await Testimonial.insertMany(defaultTestimonials, { ordered: false });
}

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    await ensureDefaultTestimonials();

    const { page, limit, skip } = parsePagination(new URL(request.url));
    const status = request.nextUrl.searchParams.get("status");
    const featured = request.nextUrl.searchParams.get("featured");
    const filter = {
      ...(status === "published" ? { isActive: true } : status === "draft" ? { isActive: false } : {}),
      ...(featured === "true" ? { featured: true } : {}),
    };

    const [items, total] = await Promise.all([
      Testimonial.find(filter).sort({ featured: -1, order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      Testimonial.countDocuments(filter),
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
      "Testimonials loaded"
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
      "Testimonials loaded from fallback"
    );
  }
}
