import { NextRequest } from "next/server";
import { Resend } from "resend";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { forgotPasswordSchema } from "@/lib/validations";
import { sendSuccess, sendValidationError } from "@/lib/api/http";
import { createAuthToken } from "@/lib/api/auth";
import { siteConfig } from "@/config/site";

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const payload = forgotPasswordSchema.parse(body);
    const user = await User.findOne({ email: payload.email });

    if (!user) {
      return sendSuccess({ sent: true }, "If the email exists, a reset link has been sent.");
    }

    const resetToken = createAuthToken(
      {
        sub: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role,
        image: user.image,
      },
      "refresh"
    );

    const apiKey = process.env.RESEND_API_KEY;

    if (apiKey) {
      const resend = new Resend(apiKey);
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || `Tech Field Solution <${siteConfig.contact.email}>`,
        to: [payload.email],
        subject: "Reset your Tech Field Solution password",
        html: `<p>Reset link token:</p><p><code>${resetToken}</code></p>`,
      });
    }

    return sendSuccess({ sent: true }, "Reset instructions sent to your email.");
  } catch (error) {
    return sendValidationError(error);
  }
}
