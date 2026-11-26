import crypto from "crypto";

/** How long a password-reset link stays valid. */
export const RESET_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes

/** SHA-256 hash of a reset token; only the hash is stored in the database. */
export function hashResetToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

/**
 * Creates a random, single-use reset token.
 * `token` goes in the emailed link; `hash` and `expires` are saved on the user.
 */
export function createResetToken() {
  const token = crypto.randomBytes(32).toString("hex");
  return {
    token,
    hash: hashResetToken(token),
    expires: new Date(Date.now() + RESET_TOKEN_TTL_MS),
  };
}
