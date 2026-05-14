import { NextRequest } from "next/server";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { refreshSchema } from "@/lib/validations";
import { verifyAuthToken, getTokenPair } from "@/lib/api/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const payload = refreshSchema.parse(body);
    const tokenPayload = verifyAuthToken(payload.refreshToken, "refresh");

    if (!tokenPayload) {
      return sendError("Invalid or expired refresh token", 401);
    }

    const tokens = getTokenPair({
      sub: tokenPayload.sub,
      email: tokenPayload.email,
      name: tokenPayload.name,
      role: tokenPayload.role,
      image: tokenPayload.image,
    });

    return sendSuccess(tokens, "Token refreshed");
  } catch (error) {
    return sendValidationError(error);
  }
}
