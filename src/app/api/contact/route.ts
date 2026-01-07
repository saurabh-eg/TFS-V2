import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// ===========================================
// Validation Schema
// ===========================================

const contactSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email"),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[\d\s+()-]{10,}$/.test(val),
      "Please enter a valid phone number"
    ),
  service: z.string().optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters"),
});

// ===========================================
// POST Handler
// ===========================================

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validationResult = contactSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, email, phone, service, message } = validationResult.data;

    // Log the contact submission (in production, save to database and/or send email)
    console.log("📧 New Contact Form Submission:", {
      name,
      email,
      phone,
      service,
      message: message.substring(0, 100) + "...",
      timestamp: new Date().toISOString(),
    });

    // TODO: In production, implement one or more of:
    // 1. Save to MongoDB using Contact model
    // 2. Send email notification using Resend
    // 3. Send Slack/Discord notification
    // 4. Add to CRM

    // Example MongoDB save (uncomment when ready):
    // import { connectDB } from "@/lib/db/connect";
    // import { Contact } from "@/lib/db/models";
    // await connectDB();
    // await Contact.create({ name, email, phone, service, message });

    // Example Resend email (uncomment when ready):
    // import { Resend } from "resend";
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "onboarding@resend.dev",
    //   to: "info@techfieldsolution.com",
    //   subject: `New Contact Form: ${name}`,
    //   html: `<p>Name: ${name}</p><p>Email: ${email}</p><p>Phone: ${phone || 'N/A'}</p><p>Service: ${service || 'N/A'}</p><p>Message: ${message}</p>`,
    // });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your message. We'll get back to you soon!",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}

// ===========================================
// OPTIONS Handler (for CORS preflight)
// ===========================================

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
