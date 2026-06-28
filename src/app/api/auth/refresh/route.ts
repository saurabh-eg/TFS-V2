import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { RevokedToken } from "@/lib/db/models";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { refreshSchema } from "@/lib/validations";
import { verifyAuthToken, getTokenPair } from "@/lib/api/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * POST /api/auth/refresh
 *
 * Exchanges a valid (non-revoked) refresh token for a new token pair.
 * The old refresh token's jti is immediately revoked to prevent reuse
 * (token rotation).
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { refreshToken } = refreshSchema.parse(body);

    // 1. Verify signature & expiry
    const tokenPayload = verifyAuthToken(refreshToken, "refresh");
    if (!tokenPayload) {
      return sendError("Invalid or expired refresh token", 401);
    }

    // 2. Check revocation blocklist
    await connectDB();
    const revoked = await RevokedToken.findOne({ jti: tokenPayload.jti }).lean();
    if (revoked) {
      return sendError("Refresh token has been revoked. Please log in again.", 401);
    }

    // 3. Rotate — revoke the OLD refresh token before issuing new pair
    await RevokedToken.updateOne(
      { jti: tokenPayload.jti },
      { $setOnInsert: { jti: tokenPayload.jti, expiresAt: new Date(tokenPayload.exp * 1000) } },
      { upsert: true }
    );

    // 4. Issue new token pair
    const tokens = getTokenPair({
      sub:   tokenPayload.sub,
      email: tokenPayload.email,
      name:  tokenPayload.name,
      role:  tokenPayload.role,
      image: tokenPayload.image,
    });

    return sendSuccess(tokens, "Token refreshed");
  } catch (error) {
    return sendValidationError(error);
  }
}
