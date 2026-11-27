import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { RevokedToken, User } from "@/lib/db/models";
import { getRequestAccessToken, verifyAuthToken } from "./auth";

export interface RouteAuthResult {
  ok: boolean;
  status: number;
  message: string;
  errors?: unknown;
  userId?: string;
}

export async function requireAuth(
  request: NextRequest,
  roles?: Array<"super_admin" | "admin" | "editor">
): Promise<RouteAuthResult> {
  const token = getRequestAccessToken(request);

  if (!token) {
    return { ok: false, status: 401, message: "Unauthorized" };
  }

  const payload = verifyAuthToken(token, "access");

  if (!payload) {
    return { ok: false, status: 401, message: "Invalid or expired token" };
  }

  if (roles && roles.length > 0 && !roles.includes(payload.role)) {
    return { ok: false, status: 403, message: "Forbidden" };
  }

  // A logged-out token (revoked jti) or a disabled account no longer has access.
  await connectDB();
  const [revoked, user] = await Promise.all([
    RevokedToken.exists({ jti: payload.jti }),
    User.findById(payload.sub).select("isActive role").lean(),
  ]);
  if (revoked || !user || !user.isActive) {
    return { ok: false, status: 401, message: "Session ended. Please log in again." };
  }
  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return { ok: false, status: 403, message: "Forbidden" };
  }

  return {
    ok: true,
    status: 200,
    message: "Authorized",
    userId: payload.sub,
  };
}

export async function requireAdmin(request: NextRequest): Promise<RouteAuthResult> {
  return requireAuth(request, ["super_admin", "admin"]);
}

export async function loadCurrentUser(userId: string) {
  return User.findById(userId).select("name email role image lastLogin isActive createdAt updatedAt");
}
