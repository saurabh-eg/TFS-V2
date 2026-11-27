import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Contact, Job, JobApplication } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Admin dashboard: only what the admin still manages — inquiries, job
 * openings and applications. Site content (services, projects, blog, FAQs,
 * team, testimonials) lives in the codebase since 2026-11-27.
 */
export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();

    const [
      contactsTotal,
      contactsNew,
      jobsTotal,
      jobsActive,
      applicationsTotal,
      applicationsNew,
      recentContacts,
    ] = await Promise.all([
      Contact.countDocuments({}),
      Contact.countDocuments({ status: "new" }),
      Job.countDocuments({}),
      Job.countDocuments({ isActive: true }),
      JobApplication.countDocuments({}),
      JobApplication.countDocuments({ status: "applied" }),
      Contact.find({})
        .sort({ createdAt: -1 })
        .limit(10)
        .select("_id name email company service status createdAt")
        .lean(),
    ]);

    return sendSuccess(
      {
        contacts: { total: contactsTotal, new: contactsNew },
        jobs: { total: jobsTotal, active: jobsActive },
        applications: { total: applicationsTotal, new: applicationsNew },
        recentContacts: recentContacts.map((c) => ({
          _id: c._id,
          name: c.name,
          email: c.email,
          company: c.company,
          service: c.service,
          status: c.status,
          createdAt: c.createdAt,
        })),
      },
      "Dashboard stats loaded"
    );
  } catch (error) {
    return sendValidationError(error);
  }
}
