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
  iat: number;
  exp: number;
}

const DEFAULT_SECRET =
  process.env.AUTH_SECRET ||
  process.env.JWT_SECRET ||
  process.env.NEXTAUTH_SECRET ||
  "techfieldsolution-development-secret";

const ACCESS_TOKEN_TTL_SECONDS = 60 * 60 * 2;
const REFRESH_TOKEN_TTL_SECONDS = 60 * 60 * 24 * 14;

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
    .createHmac("sha256", DEFAULT_SECRET)
    .update(data)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export function createAuthToken(
  payload: Omit<AuthTokenPayload, "iat" | "exp" | "type">,
  type: TokenType = "access"
) {
  const iat = Math.floor(Date.now() / 1000);
  const exp = iat + (type === "access" ? ACCESS_TOKEN_TTL_SECONDS : REFRESH_TOKEN_TTL_SECONDS);
  const header = { alg: "HS256", typ: "JWT" };
  const body: AuthTokenPayload = { ...payload, type, iat, exp };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedBody = base64UrlEncode(JSON.stringify(body));
  const signature = sign(`${encodedHeader}.${encodedBody}`);

  return `${encodedHeader}.${encodedBody}.${signature}`;
}

export function verifyAuthToken(token: string, expectedType?: TokenType) {
  const [headerPart, bodyPart, signature] = token.split(".");

  if (!headerPart || !bodyPart || !signature) {
    return null;
  }

  const expectedSignature = sign(`${headerPart}.${bodyPart}`);

  if (signature !== expectedSignature) {
    return null;
  }

  const payload = JSON.parse(base64UrlDecode(bodyPart)) as AuthTokenPayload;

  if (expectedType && payload.type !== expectedType) {
    return null;
  }

  if (payload.exp < Math.floor(Date.now() / 1000)) {
    return null;
  }

  return payload;
}

export function getBearerToken(request: NextRequest) {
  const authorization = request.headers.get("authorization");

  if (!authorization) {
    return null;
  }

  const [scheme, token] = authorization.split(" ");

  if (scheme !== "Bearer" || !token) {
    return null;
  }

  return token;
}

export function getTokenPair(
  payload: Omit<AuthTokenPayload, "iat" | "exp" | "type">
) {
  return {
    accessToken: createAuthToken(payload, "access"),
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
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    image: user.image || "",
    lastLogin: user.lastLogin || null,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
