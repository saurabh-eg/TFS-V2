import { NextRequest } from "next/server";
import { Resend } from "resend";
import { connectDB } from "@/lib/db/connect";
import { Contact } from "@/lib/db/models";
import { contactFormSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { siteConfig } from "@/config/site";

// In-memory rate limiter: 3 submissions per IP per 10 minutes
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const maxRequests = 3;

  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count++;
  return true;
}

// HTML-encode user input before embedding in email
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      return sendError("Too many requests. Please wait 10 minutes before trying again.", 429);
    }

    await connectDB();

    const body = await request.json();
    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return sendError(
        "Validation failed",
        400,
        validationResult.error.flatten().fieldErrors
      );
    }

    const { name, email, phone, company, service, message } = validationResult.data;

    const contact = await Contact.create({
      name,
      email,
      phone: phone || "",
      company: company || "",
      service: service || "",
      message,
      source: "website",
      status: "new",
    });

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const resend = new Resend(apiKey);

      const safeName    = escapeHtml(name);
      const safeEmail   = escapeHtml(email);
      const safePhone   = escapeHtml(phone || "N/A");
      const safeCompany = escapeHtml(company || "N/A");
      const safeService = escapeHtml(service || "N/A");
      const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || `Tech Field Solution <${siteConfig.contact.email}>`,
        to: [siteConfig.contact.email],
        subject: `New contact request from ${safeName}`,
        html: `
<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f9f9f9;border-radius:8px">
  <h2 style="color:#050505;margin-top:0">New Contact Request</h2>
  <table style="width:100%;border-collapse:collapse">
    <tr><td style="padding:8px 0;color:#555;width:120px"><strong>Name</strong></td><td style="padding:8px 0">${safeName}</td></tr>
    <tr><td style="padding:8px 0;color:#555"><strong>Email</strong></td><td style="padding:8px 0"><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>
    <tr><td style="padding:8px 0;color:#555"><strong>Phone</strong></td><td style="padding:8px 0">${safePhone}</td></tr>
    <tr><td style="padding:8px 0;color:#555"><strong>Company</strong></td><td style="padding:8px 0">${safeCompany}</td></tr>
    <tr><td style="padding:8px 0;color:#555"><strong>Service</strong></td><td style="padding:8px 0">${safeService}</td></tr>
  </table>
  <div style="margin-top:16px;padding:16px;background:#fff;border-radius:6px;border:1px solid #e0e0e0">
    <strong style="color:#555">Message:</strong>
    <p style="margin:8px 0 0;color:#333;line-height:1.6">${safeMessage}</p>
  </div>
  <p style="margin-top:16px;font-size:12px;color:#999">Sent from techfieldsolution.com contact form</p>
</div>`,
      });
    }

    return sendSuccess(
      { contactId: contact._id.toString() },
      "Thank you for your message. We'll get back to you soon."
    );
  } catch (error) {
    return sendValidationError(error);
  }
}

export async function OPTIONS() {
  return sendSuccess(null, "OK");
}
