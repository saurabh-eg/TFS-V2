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

    // Counts and status breakdowns
    const [
      servicesTotal,
      servicesActive,
      projectsTotal,
      projectsActive,
      projectsFeatured,
      blogTotal,
      blogPublished,
      blogFeatured,
      teamTotal,
      teamActive,
      testimonialsTotal,
      testimonialsActive,
      testimonialsFeatured,
      contactsTotal,
      contactsNew,
      contactsRead,
      contactsReplied,
      contactsArchived,
      usersTotal,
      usersActive,
    ] = await Promise.all([
      Service.countDocuments({}),
      Service.countDocuments({ isActive: true }),
      Project.countDocuments({}),
      Project.countDocuments({ isActive: true }),
      Project.countDocuments({ featured: true }),
      BlogPost.countDocuments({}),
      BlogPost.countDocuments({ published: true }),
      BlogPost.countDocuments({ featured: true }),
      Team.countDocuments({}),
      Team.countDocuments({ isActive: true }),
      Testimonial.countDocuments({}),
      Testimonial.countDocuments({ isActive: true }),
      Testimonial.countDocuments({ featured: true }),
      Contact.countDocuments({}),
      Contact.countDocuments({ status: "new" }),
      Contact.countDocuments({ status: "read" }),
      Contact.countDocuments({ status: "replied" }),
      Contact.countDocuments({ status: "archived" }),
      User.countDocuments({}),
      User.countDocuments({ isActive: true }),
    ]);

    // Recent activity: 5 most recent items across all content collections
    const [recentServices, recentProjects, recentBlog, recentTeam, recentTestimonials, recentContacts] =
      await Promise.all([
        Service.find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .select("_id title createdAt")
          .lean(),
        Project.find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .select("_id title createdAt")
          .lean(),
        BlogPost.find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .select("_id title createdAt")
          .lean(),
        Team.find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .select("_id name createdAt")
          .lean(),
        Testimonial.find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .select("_id clientName createdAt")
          .lean(),
        Contact.find({})
          .sort({ createdAt: -1 })
          .limit(5)
          .select("_id name email status createdAt")
          .lean(),
      ]);

    // Merge and sort content items to get the 5 most recent across all types
    const allContentItems = [
      ...recentServices.map((item) => ({
        _id: item._id,
        title: item.title,
        type: "service" as const,
        createdAt: item.createdAt,
      })),
      ...recentProjects.map((item) => ({
        _id: item._id,
        title: item.title,
        type: "project" as const,
        createdAt: item.createdAt,
      })),
      ...recentBlog.map((item) => ({
        _id: item._id,
        title: item.title,
        type: "blog" as const,
        createdAt: item.createdAt,
      })),
      ...recentTeam.map((item) => ({
        _id: item._id,
        title: item.name,
        type: "team" as const,
        createdAt: item.createdAt,
      })),
      ...recentTestimonials.map((item) => ({
        _id: item._id,
        title: item.clientName,
        type: "testimonial" as const,
        createdAt: item.createdAt,
      })),
    ];

    // Sort by createdAt descending and take top 5
    const recentActivity = allContentItems
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);

    // Recent contacts with status indicators
    const recentContactSubmissions = recentContacts.map((contact) => ({
      _id: contact._id,
      name: contact.name,
      email: contact.email,
      status: contact.status,
      createdAt: contact.createdAt,
    }));

    return sendSuccess(
      {
        services: {
          total: servicesTotal,
          active: servicesActive,
          inactive: Math.max(0, servicesTotal - servicesActive),
        },
        projects: {
          total: projectsTotal,
          active: projectsActive,
          inactive: Math.max(0, projectsTotal - projectsActive),
          featured: projectsFeatured,
        },
        blog: {
          total: blogTotal,
          published: blogPublished,
          draft: Math.max(0, blogTotal - blogPublished),
          featured: blogFeatured,
        },
        team: {
          total: teamTotal,
          active: teamActive,
          inactive: Math.max(0, teamTotal - teamActive),
        },
        testimonials: {
          total: testimonialsTotal,
          active: testimonialsActive,
          inactive: Math.max(0, testimonialsTotal - testimonialsActive),
          featured: testimonialsFeatured,
        },
        contacts: {
          total: contactsTotal,
          new: contactsNew,
          read: contactsRead,
          replied: contactsReplied,
          archived: contactsArchived,
        },
        users: {
          total: usersTotal,
          active: usersActive,
        },
        recentActivity,
        recentContacts: recentContactSubmissions,
      },
      "Dashboard stats loaded"
    );
  } catch (error) {
    return sendValidationError(error);
  }
}