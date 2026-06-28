import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { RevokedToken } from "@/lib/db/models";
import { sendError, sendSuccess } from "@/lib/api/http";
import { getBearerToken, verifyAuthToken } from "@/lib/api/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * POST /api/auth/logout
 *
 * Accepts the refresh token in the request body (or falls back to the
 * Authorization header access token) and adds its `jti` to the revoked-token
 * blocklist so it cannot be reused.
 *
 * Body (optional):  { "refreshToken": "<token>" }
 */
export async function POST(request: NextRequest) {
  try {
    let jti: string | null = null;
    let exp: number | null = null;

    // Try to parse refresh token from body first
    try {
      const body = await request.json().catch(() => ({}));
      if (typeof body?.refreshToken === "string") {
        const payload = verifyAuthToken(body.refreshToken, "refresh");
        if (payload) {
          jti = payload.jti;
          exp = payload.exp;
        }
      }
    } catch {
      // ignore body parse errors
    }

    // Fallback: revoke the access token from Authorization header
    if (!jti) {
      const token = getBearerToken(request);
      if (token) {
        const payload = verifyAuthToken(token, "access");
        if (payload) {
          jti = payload.jti;
          exp = payload.exp;
        }
      }
    }

    // Persist revocation if we got a valid jti
    if (jti && exp) {
      try {
        await connectDB();
        await RevokedToken.updateOne(
          { jti },
          { $setOnInsert: { jti, expiresAt: new Date(exp * 1000) } },
          { upsert: true }
        );
      } catch {
        // Non-fatal — still return success to client
        console.error("[logout] Failed to persist token revocation");
      }
    }

    return sendSuccess(null, "Logged out successfully");
  } catch {
    return sendSuccess(null, "Logged out successfully");
  }
}
