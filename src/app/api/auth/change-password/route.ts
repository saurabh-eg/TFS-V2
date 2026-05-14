import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { changePasswordSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { requireAuth } from "@/lib/api/route-auth";

export async function POST(request: NextRequest) {
  const access = await requireAuth(request);
  if (!access.ok || !access.userId) {
    return sendError(access.message, access.status, access.errors);
  }

  try {
    await connectDB();
    const body = await request.json();
    const payload = changePasswordSchema.parse(body);
    const user = await User.findById(access.userId).select("+password");

    if (!user) {
      return sendError("User not found", 404);
    }

    const isValid = await user.comparePassword(payload.currentPassword);
    if (!isValid) {
      return sendError("Current password is incorrect", 400);
    }

    user.password = payload.newPassword;
    await user.save();

    return sendSuccess(null, "Password changed successfully");
  } catch (error) {
    return sendValidationError(error);
  }
}
