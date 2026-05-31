import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { BlogPost, Contact, Project, Service, Team, Testimonial, User } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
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

    const [servicesTotal, servicesActive, projectsTotal, projectsFeatured, blogTotal, blogPublished, teamTotal, teamActive, testimonialsTotal, testimonialsFeatured, contactsTotal, contactsUnread, usersTotal, usersActive] =
      await Promise.all([
        Service.countDocuments({}),
        Service.countDocuments({ isActive: true }),
        Project.countDocuments({}),
        Project.countDocuments({ featured: true }),
        BlogPost.countDocuments({}),
        BlogPost.countDocuments({ published: true }),
        Team.countDocuments({}),
        Team.countDocuments({ isActive: true }),
        Testimonial.countDocuments({}),
        Testimonial.countDocuments({ featured: true }),
        Contact.countDocuments({}),
        Contact.countDocuments({ status: "new" }),
        User.countDocuments({}),
        User.countDocuments({ isActive: true }),
      ]);

    return sendSuccess(
      {
        services: {
          total: servicesTotal,
          active: servicesActive,
          inactive: Math.max(0, servicesTotal - servicesActive),
        },
        projects: {
          total: projectsTotal,
          featured: projectsFeatured,
        },
        blog: {
          total: blogTotal,
          published: blogPublished,
          drafts: Math.max(0, blogTotal - blogPublished),
        },
        team: {
          total: teamTotal,
          active: teamActive,
        },
        testimonials: {
          total: testimonialsTotal,
          featured: testimonialsFeatured,
        },
        contacts: {
          total: contactsTotal,
          unread: contactsUnread,
        },
        users: {
          total: usersTotal,
          active: usersActive,
        },
      },
      "Dashboard stats loaded"
    );
  } catch (error) {
    return sendValidationError(error);
  }
}