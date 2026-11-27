import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { RevokedToken, User } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { verifyAuthToken, getTokenPair } from "@/lib/api/auth";
import { clearAuthCookies, getRefreshCookie, setAuthCookies } from "@/lib/api/auth-cookies";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * POST /api/auth/refresh
 *
 * Exchanges a valid (non-revoked) refresh token, read from the httpOnly
 * refresh cookie, for a new token pair set as cookies. The old refresh
 * token's jti is revoked first (token rotation), and disabled accounts are
 * refused.
 */
export async function POST(request: NextRequest) {
  try {
    const refreshToken = getRefreshCookie(request);
    const tokenPayload = refreshToken ? verifyAuthToken(refreshToken, "refresh") : null;
    if (!tokenPayload) {
      return clearAuthCookies(sendError("Session expired. Please log in again.", 401));
    }

    await connectDB();
    const [revoked, user] = await Promise.all([
      RevokedToken.findOne({ jti: tokenPayload.jti }).lean(),
      User.findById(tokenPayload.sub).select("email name role image isActive").lean(),
    ]);
    if (revoked || !user || !user.isActive) {
      return clearAuthCookies(sendError("Session ended. Please log in again.", 401));
    }

    await RevokedToken.updateOne(
      { jti: tokenPayload.jti },
      { $setOnInsert: { jti: tokenPayload.jti, expiresAt: new Date(tokenPayload.exp * 1000) } },
      { upsert: true }
    );

    const tokens = getTokenPair({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      image: user.image,
    });

    return setAuthCookies(sendSuccess({ refreshed: true }, "Session refreshed"), tokens);
  } catch (error) {
    return sendValidationError(error);
  }
}
