import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { resetPasswordSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { getTokenPair, verifyAuthToken, buildUserResponse } from "@/lib/api/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const payload = resetPasswordSchema.parse(body);

    const tokenPayload = verifyAuthToken(payload.token, "refresh");

    if (!tokenPayload) {
      return sendError("Invalid or expired reset token", 401);
    }

    const user = await User.findOne({
      email: tokenPayload.email,
      _id: tokenPayload.sub,
    }).select("+password");

    if (!user) {
      return sendError("User not found", 404);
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

    return sendSuccess(
      {
        user: buildUserResponse(user),
        ...tokens,
      },
      "Password reset successfully"
    );
  } catch (error) {
    return sendValidationError(error);
  }
}