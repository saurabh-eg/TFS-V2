import { NextRequest } from "next/server";
import { Resend } from "resend";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { forgotPasswordSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { createResetToken } from "@/lib/api/password-reset";
import { siteConfig } from "@/config/site";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Every request gets this same reply, so it never reveals whether an account exists.
const GENERIC_MESSAGE = "If an account exists for that email, a reset link has been sent.";

// ---------------------------------------------------------------------------
// In-memory rate limiter: 5 requests per IP per 15 minutes
// ---------------------------------------------------------------------------
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  requestLog.set(ip, recent);
  return recent.length > MAX_REQUESTS;
}

function getAppUrl() {
  if (process.env.NEXT_PUBLIC_APP_URL) return process.env.NEXT_PUBLIC_APP_URL;
  return process.env.NODE_ENV === "production" ? siteConfig.url : "http://localhost:3000";
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return sendError("Too many requests. Please try again in 15 minutes.", 429);
    }

    const body = await request.json();
    const payload = forgotPasswordSchema.parse(body);

    await connectDB();
    const user = await User.findOne({ email: payload.email.toLowerCase(), isActive: true });

    if (user) {
      const { token, hash, expires } = createResetToken();
      await User.updateOne(
        { _id: user._id },
        { $set: { passwordResetTokenHash: hash, passwordResetExpires: expires } }
      );

      const resetLink = `${getAppUrl()}/reset-password?token=${encodeURIComponent(token)}`;
      const apiKey = process.env.RESEND_API_KEY;

      if (apiKey) {
        try {
          const resend = new Resend(apiKey);
          await resend.emails.send({
            from: process.env.RESEND_FROM_EMAIL || `Tech Field Solution <${siteConfig.contact.email}>`,
            to: [user.email],
            subject: "Reset your Tech Field Solution password",
            html: `<p>Someone asked to reset the password for your Tech Field Solution account.</p><p><a href="${resetLink}">Reset your password</a></p><p>This link works once and expires in 30 minutes. If you did not ask for this, ignore this email.</p>`,
          });
        } catch (emailError) {
          console.error("[forgot-password] Failed to send reset email:", emailError);
        }
      } else if (process.env.NODE_ENV !== "production") {
        // Local development only: the link goes to the server console, never to the client.
        console.info(`[forgot-password] Dev reset link for ${user.email}: ${resetLink}`);
      } else {
        console.error("[forgot-password] RESEND_API_KEY is not set; reset email not sent.");
      }
    }

    return sendSuccess({ sent: true }, GENERIC_MESSAGE);
  } catch (error) {
    return sendValidationError(error);
  }
}
