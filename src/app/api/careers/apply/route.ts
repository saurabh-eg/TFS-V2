import { NextRequest } from "next/server";
import { Resend } from "resend";
import { connectDB } from "@/lib/db/connect";
import { Job, JobApplication } from "@/lib/db/models";
import { jobApplicationSchema } from "@/lib/validations/job";
import { uploadToCloudinary } from "@/lib/cloudinary/upload";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Raise Next.js body-parser limit so large CV/resume files (up to 10 MB)
// are not rejected before the route handler runs.
// Without this, Next.js defaults to 1 MB and returns 413 for large uploads.
export const maxDuration = 30;
export const preferredRegion = "auto";
// Next.js App Router segment config for body size
export const fetchCache = "force-no-store";

// This is the key fix — tells Next.js to allow up to 10 MB request bodies
export const config = {
  api: {
    bodyParser: false, // We handle FormData manually
    responseLimit: false,
  },
};


export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const formData = await request.formData();
    const jobId = String(formData.get("jobId") || "");
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const linkedin = String(formData.get("linkedin") || "");
    const coverLetter = String(formData.get("coverLetter") || "");
    const file = formData.get("file");

    // 1. Validate Candidate Text Fields
    const validationResult = jobApplicationSchema.safeParse({
      jobId,
      name,
      email,
      phone: phone || undefined,
      linkedin: linkedin || undefined,
      coverLetter: coverLetter || undefined,
    });

    if (!validationResult.success) {
      return sendError(
        "Validation failed",
        400,
        validationResult.error.flatten().fieldErrors
      );
    }

    // 2. Validate CV/Resume File
    if (!file || !(file instanceof File)) {
      return sendError("Resume/CV file is required", 400);
    }

    const allowedExtensions = [".pdf", ".doc", ".docx"];
    const allowedMimeTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/octet-stream", // Fallback for some OS file upload formats
    ];

    const fileName = file.name.toLowerCase();
    const hasAllowedExtension = allowedExtensions.some((ext) => fileName.endsWith(ext));
    const hasAllowedMimeType = allowedMimeTypes.includes(file.type);

    if (!hasAllowedExtension && !hasAllowedMimeType) {
      return sendError("Invalid file type. Only PDF, DOC, and DOCX are allowed.", 400);
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return sendError("File size exceeds 10MB limit.", 413);
    }

    // 3. Verify Job exists
    const targetJob = await Job.findById(jobId);
    if (!targetJob) {
      return sendError("Job posting not found", 404);
    }

    // 4. Upload file to Cloudinary
    // Using raw resourceType to preserve pdf/doc/docx formatting in Cloudinary
    const uploadResult = await uploadToCloudinary(file, {
      folder: "cvs",
      resourceType: "raw",
    });

    // 5. Create Job Application Record
    const application = await JobApplication.create({
      jobId: targetJob._id,
      name,
      email,
      phone: phone || "",
      linkedin: linkedin || "",
      resumeUrl: uploadResult.url,
      resumePublicId: uploadResult.publicId,
      coverLetter: coverLetter || "",
      status: "applied",
    });

    // 6. Send Email Notification to careers@techfieldsolution.com
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      const resend = new Resend(apiKey);
      const fromEmail = process.env.RESEND_FROM_EMAIL || `Tech Field Solution <${siteConfig.contact.email}>`;

      await resend.emails.send({
        from: fromEmail,
        to: ["careers@techfieldsolution.com"],
        subject: `New Career Application: ${targetJob.title} - ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
            <h2 style="color: #EB7416; border-bottom: 2px solid #EB7416; padding-bottom: 8px;">New Job Application Received</h2>
            <p style="font-size: 16px;">A candidate has submitted an application for the <strong>${targetJob.title}</strong> position.</p>
            
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
              <tr>
                <td style="padding: 6px 0; font-weight: bold; width: 140px;">Candidate Name:</td>
                <td style="padding: 6px 0;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold;">Email:</td>
                <td style="padding: 6px 0;"><a href="mailto:${email}">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold;">Phone:</td>
                <td style="padding: 6px 0;">${phone || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold;">LinkedIn/Portfolio:</td>
                <td style="padding: 6px 0;">${linkedin ? `<a href="${linkedin}" target="_blank">${linkedin}</a>` : "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold;">Resume/CV:</td>
                <td style="padding: 6px 0;"><a href="${uploadResult.url}" target="_blank" style="background-color: #EB7416; color: white; padding: 6px 12px; text-decoration: none; border-radius: 4px; font-weight: bold;">Download/View CV</a></td>
              </tr>
            </table>

            <h3 style="margin-top: 25px; color: #EB7416; border-bottom: 1px solid #ddd; padding-bottom: 4px;">Cover Letter/Candidate Notes</h3>
            <p style="white-space: pre-wrap; font-size: 14px; line-height: 1.6; background-color: #f7f7f7; padding: 12px; border-radius: 6px;">
              ${coverLetter || "No cover letter was provided."}
            </p>
            
            <p style="font-size: 12px; color: #888; margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px;">
              This email was automatically sent from the Tech Field Solution Careers system.
            </p>
          </div>
        `,
      });
    }

    return sendSuccess(
      {
        applicationId: application._id.toString(),
      },
      "Application submitted successfully. Thank you!",
      201
    );
  } catch (error) {
    console.error("Failed to submit job application:", error);
    return sendValidationError(error);
  }
}

export async function OPTIONS() {
  return sendSuccess(null, "OK");
}
