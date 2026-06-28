import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { registerSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { getTokenPair, buildUserResponse } from "@/lib/api/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * POST /api/auth/register
 *
 * This endpoint is PROTECTED by an invite secret.
 * Set ADMIN_INVITE_SECRET in .env.local to enable registration.
 * If the env var is not set, registration is completely disabled.
 *
 * Usage: send header  x-invite-secret: <your-secret>
 */
export async function POST(request: NextRequest) {
  try {
    // --- Guard: registration disabled unless ADMIN_INVITE_SECRET is configured ---
    const inviteSecret = process.env.ADMIN_INVITE_SECRET;
    if (!inviteSecret) {
      return sendError(
        "Registration is disabled. Contact your administrator.",
        403
      );
    }

    const providedSecret = request.headers.get("x-invite-secret");
    if (!providedSecret || providedSecret !== inviteSecret) {
      return sendError("Invalid or missing invite secret.", 403);
    }

    // --- Normal registration flow ---
    await connectDB();
    const body = await request.json();
    const payload = registerSchema.parse(body);

    const existingUser = await User.findOne({ email: payload.email });
    if (existingUser) {
      return sendError("Email already exists", 409);
    }

    const user = await User.create({
      name:     payload.name,
      email:    payload.email,
      password: payload.password,
      role:     payload.role,
      image:    payload.image,
    });

    const tokens = getTokenPair({
      sub:   user._id.toString(),
      email: user.email,
      name:  user.name,
      role:  user.role,
      image: user.image,
    });

    return sendSuccess(
      {
        user: buildUserResponse(user),
        ...tokens,
      },
      "User registered",
      201
    );
  } catch (error) {
    return sendValidationError(error);
  }
}
