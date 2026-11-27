import type { NextRequest, NextResponse } from "next/server";
import { ACCESS_TOKEN_TTL_SECONDS, REFRESH_TOKEN_TTL_SECONDS } from "./auth";

/**
 * Admin session cookies. httpOnly (page scripts cannot read them), SameSite
 * Strict (other sites cannot send them), Secure in production, and host-only
 * (no Domain attribute), so they stay on the host that set them.
 */
export const ACCESS_COOKIE = "tfs_admin_at";
export const REFRESH_COOKIE = "tfs_admin_rt";

const base = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
};

export function setAuthCookies(response: NextResponse, tokens: { accessToken: string; refreshToken: string }) {
  response.cookies.set(ACCESS_COOKIE, tokens.accessToken, { ...base, path: "/", maxAge: ACCESS_TOKEN_TTL_SECONDS });
  // The refresh token is only ever sent to the auth endpoints.
  response.cookies.set(REFRESH_COOKIE, tokens.refreshToken, { ...base, path: "/api/auth", maxAge: REFRESH_TOKEN_TTL_SECONDS });
  return response;
}

export function clearAuthCookies(response: NextResponse) {
  response.cookies.set(ACCESS_COOKIE, "", { ...base, path: "/", maxAge: 0 });
  response.cookies.set(REFRESH_COOKIE, "", { ...base, path: "/api/auth", maxAge: 0 });
  return response;
}

export function getAccessCookie(request: NextRequest) {
  return request.cookies.get(ACCESS_COOKIE)?.value || null;
}

export function getRefreshCookie(request: NextRequest) {
  return request.cookies.get(REFRESH_COOKIE)?.value || null;
}
