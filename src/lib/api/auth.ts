import crypto from "crypto";
import { NextRequest } from "next/server";
import type { UserRole } from "@/lib/db/models";

export type TokenType = "access" | "refresh";

export interface AuthTokenPayload {
  sub: string;
  email: string;
  name: string;
  role: UserRole;
  image?: string;
  type: TokenType;
  jti: string;   // Unique token ID — used for revocation
  iat: number;
  exp: number;
}

// ---------------------------------------------------------------------------
// JWT Secret — MUST be set in env. No weak fallback allowed in any environment.
// ---------------------------------------------------------------------------
const JWT_SECRET = process.env.AUTH_SECRET || process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET;

if (!JWT_SECRET) {
  throw new Error(
    "[Auth] FATAL: JWT signing secret is not configured.\n" +
    "Set AUTH_SECRET (or JWT_SECRET) in your .env.local file.\n" +
    "Generate one with: openssl rand -base64 32"
  );
}

export const ACCESS_TOKEN_TTL_SECONDS  = 60 * 60 * 2;       // 2 hours
export const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 14; // 14 days

// ---------------------------------------------------------------------------
// Base64Url helpers
// ---------------------------------------------------------------------------
function base64UrlEncode(value: string | Buffer) {
  return Buffer.from(value)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "="
  );
  return Buffer.from(padded, "base64").toString("utf8");
}

function sign(data: string) {
  return crypto
    .createHmac("sha256", JWT_SECRET!)
    .update(data)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

// ---------------------------------------------------------------------------
// Token creation
// ---------------------------------------------------------------------------
export function createAuthToken(
  payload: Omit<AuthTokenPayload, "iat" | "exp" | "type" | "jti">,
  type: TokenType = "access"
) {
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + (type === "access" ? ACCESS_TOKEN_TTL_SECONDS : REFRESH_TOKEN_TTL_SECONDS);
  const jti = crypto.randomUUID(); // Unique ID per token for revocation
  const header = { alg: "HS256", typ: "JWT" };
  const body: AuthTokenPayload = { ...payload, type, jti, iat, exp };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedBody   = base64UrlEncode(JSON.stringify(body));
  const signature     = sign(`${encodedHeader}.${encodedBody}`);

  return `${encodedHeader}.${encodedBody}.${signature}`;
}

// ---------------------------------------------------------------------------
// Token verification
// ---------------------------------------------------------------------------
export function verifyAuthToken(token: string, expectedType?: TokenType): AuthTokenPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [headerPart, bodyPart, signature] = parts;

    // Signature check — constant-time comparison to prevent timing attacks
    const expectedSignature = sign(`${headerPart}.${bodyPart}`);
    if (
      signature.length !== expectedSignature.length ||
      !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))
    ) {
      return null;
    }

    const payload = JSON.parse(base64UrlDecode(bodyPart)) as AuthTokenPayload;

    if (expectedType && payload.type !== expectedType) return null;
    if (payload.exp < Math.floor(Date.now() / 1000))  return null;

    return payload;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
/** Access token from the admin session cookie, or an Authorization: Bearer header (API clients). */
export function getRequestAccessToken(request: NextRequest) {
  // "tfs_admin_at" = ACCESS_COOKIE in ./auth-cookies (kept literal here to avoid an import cycle)
  return request.cookies.get("tfs_admin_at")?.value || getBearerToken(request);
}

export function getBearerToken(request: NextRequest) {
  const authorization = request.headers.get("authorization");
  if (!authorization) return null;
  const [scheme, token] = authorization.split(" ");
  if (scheme !== "Bearer" || !token) return null;
  return token;
}

export function getTokenPair(
  payload: Omit<AuthTokenPayload, "iat" | "exp" | "type" | "jti">
) {
  return {
    accessToken:  createAuthToken(payload, "access"),
    refreshToken: createAuthToken(payload, "refresh"),
  };
}

export function buildUserResponse(user: {
  _id: { toString(): string };
  name: string;
  email: string;
  role: UserRole;
  image?: string;
  lastLogin?: Date | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id:        user._id.toString(),
    name:      user.name,
    email:     user.email,
    role:      user.role,
    image:     user.image || "",
    lastLogin: user.lastLogin || null,
    isActive:  user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
