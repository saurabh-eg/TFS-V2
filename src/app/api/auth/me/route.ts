import { NextRequest } from "next/server";
import { sendError, sendSuccess } from "@/lib/api/http";
import { getRequestAccessToken, verifyAuthToken } from "@/lib/api/auth";
import { loadCurrentUser } from "@/lib/api/route-auth";

export async function GET(request: NextRequest) {
  const token = getRequestAccessToken(request);

  if (!token) {
    return sendError("Unauthorized", 401);
  }

  const payload = verifyAuthToken(token, "access");

  if (!payload) {
    return sendError("Invalid or expired token", 401);
  }

  const user = await loadCurrentUser(payload.sub);

  if (!user) {
    return sendError("User not found", 404);
  }

  return sendSuccess({ user }, "Current user loaded");
}
