import { NextRequest } from "next/server";
import { setAuthCookies } from "@/lib/api/auth-cookies";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { resetPasswordSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { getTokenPair, buildUserResponse } from "@/lib/api/auth";
import { hashResetToken } from "@/lib/api/password-reset";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const payload = resetPasswordSchema.parse(body);

    // Claim the token atomically: it matches only once, before it expires,
    // and is cleared in the same step so it cannot be reused.
    const claimed = await User.findOneAndUpdate(
      {
        passwordResetTokenHash: hashResetToken(payload.token),
        passwordResetExpires: { $gt: new Date() },
        isActive: true,
      },
      { $set: { passwordResetTokenHash: null, passwordResetExpires: null } },
      { new: true }
    );

    if (!claimed) {
      return sendError("Invalid or expired reset link. Please request a new one.", 400);
    }

    const user = await User.findById(claimed._id).select("+password");
    if (!user) {
      return sendError("Invalid or expired reset link. Please request a new one.", 400);
    }

    user.password = payload.password;
    await user.save();

    const tokens = getTokenPair({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      image: user.image,
    });

    return setAuthCookies(sendSuccess({ user: buildUserResponse(user) }, "Password reset successfully"), tokens);
  } catch (error) {
    return sendValidationError(error);
  }
}
