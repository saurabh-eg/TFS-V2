import { NextRequest } from "next/server";
import { Resend } from "resend";
import { connectDB } from "@/lib/db/connect";
import { Contact } from "@/lib/db/models";
import { contactFormSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { siteConfig } from "@/config/site";

export async function POST(request: NextRequest) {
  try {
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

      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || `Tech Field Solution <${siteConfig.contact.email}>`,
        to: [siteConfig.contact.email],
        subject: `New contact request from ${name}`,
        html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Phone:</strong> ${phone || "N/A"}</p><p><strong>Company:</strong> ${company || "N/A"}</p><p><strong>Service:</strong> ${service || "N/A"}</p><p><strong>Message:</strong><br/>${message}</p>`,
      });
    }

    return sendSuccess(
      {
        contactId: contact._id.toString(),
      },
      "Thank you for your message. We'll get back to you soon."
    );
  } catch (error) {
    return sendValidationError(error);
  }
}

export async function OPTIONS() {
  return sendSuccess(null, "OK");
}
