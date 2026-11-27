import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { RevokedToken } from "@/lib/db/models";
import { sendSuccess } from "@/lib/api/http";
import { getRequestAccessToken, verifyAuthToken } from "@/lib/api/auth";
import { clearAuthCookies, getRefreshCookie } from "@/lib/api/auth-cookies";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * POST /api/auth/logout
 *
 * Revokes the session's refresh and access tokens (by jti) and clears the
 * session cookies. Always answers 200.
 */
export async function POST(request: NextRequest) {
  const revocations: Array<{ jti: string; exp: number }> = [];

  const refresh = getRefreshCookie(request);
  const refreshPayload = refresh ? verifyAuthToken(refresh, "refresh") : null;
  if (refreshPayload) revocations.push({ jti: refreshPayload.jti, exp: refreshPayload.exp });

  const access = getRequestAccessToken(request);
  const accessPayload = access ? verifyAuthToken(access, "access") : null;
  if (accessPayload) revocations.push({ jti: accessPayload.jti, exp: accessPayload.exp });

  if (revocations.length > 0) {
    try {
      await connectDB();
      await Promise.all(
        revocations.map(({ jti, exp }) =>
          RevokedToken.updateOne(
            { jti },
            { $setOnInsert: { jti, expiresAt: new Date(exp * 1000) } },
            { upsert: true }
          )
        )
      );
    } catch {
      // Non-fatal: the cookies are cleared either way.
      console.error("[logout] Failed to persist token revocation");
    }
  }

  return clearAuthCookies(sendSuccess(null, "Logged out successfully"));
}
