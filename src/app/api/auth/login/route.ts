import { NextRequest } from "next/server";
import { setAuthCookies } from "@/lib/api/auth-cookies";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { loginSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { getTokenPair, buildUserResponse } from "@/lib/api/auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// ---------------------------------------------------------------------------
// In-memory rate limiter  (per-IP, resets on server restart)
// Max 5 failed attempts per IP within a 15-minute window → 429
// ---------------------------------------------------------------------------
interface RateBucket {
  attempts: number;
  lockedUntil: number; // Unix timestamp ms
}

const rateLimitMap = new Map<string, RateBucket>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const LOCK_MS = 15 * 60 * 1000;   // lock for 15 minutes after breach

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(ip: string): { blocked: boolean; retryAfterSec: number } {
  const now = Date.now();
  const bucket = rateLimitMap.get(ip);

  if (bucket) {
    // Still locked
    if (bucket.lockedUntil > now) {
      return { blocked: true, retryAfterSec: Math.ceil((bucket.lockedUntil - now) / 1000) };
    }
    // Window expired — reset
    if (bucket.attempts >= MAX_ATTEMPTS && bucket.lockedUntil <= now) {
      rateLimitMap.delete(ip);
    }
  }

  return { blocked: false, retryAfterSec: 0 };
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const bucket = rateLimitMap.get(ip) ?? { attempts: 0, lockedUntil: 0 };
  bucket.attempts += 1;

  if (bucket.attempts >= MAX_ATTEMPTS) {
    bucket.lockedUntil = now + LOCK_MS;
  }

  rateLimitMap.set(ip, bucket);
}

function resetAttempts(ip: string): void {
  rateLimitMap.delete(ip);
}

// Periodic cleanup to prevent unbounded memory growth (runs at most every 5 min)
let lastCleanup = 0;
function maybeCleanup() {
  const now = Date.now();
  if (now - lastCleanup < 5 * 60 * 1000) return;
  lastCleanup = now;
  for (const [ip, bucket] of rateLimitMap.entries()) {
    if (bucket.lockedUntil < now && bucket.attempts < MAX_ATTEMPTS) {
      rateLimitMap.delete(ip);
    }
  }
}

// ---------------------------------------------------------------------------
// POST /api/auth/login
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    maybeCleanup();

    // 1. Rate-limit check
    const limit = checkRateLimit(ip);
    if (limit.blocked) {
      return sendError(
        `Too many login attempts. Try again in ${Math.ceil(limit.retryAfterSec / 60)} minute(s).`,
        429,
        { retryAfterSeconds: limit.retryAfterSec }
      );
    }

    // 2. Parse & validate body
    const body = await request.json();
    const payload = loginSchema.parse(body);

    // 3. Connect to DB
    await connectDB();

    // 4. Find user
    const user = await User.findOne({ email: payload.email }).select("+password");

    if (!user || !(await user.comparePassword(payload.password))) {
      recordFailedAttempt(ip);
      // Generic message — don't reveal whether email exists
      return sendError("Invalid email or password", 401);
    }

    if (!user.isActive) {
      recordFailedAttempt(ip);
      return sendError("Account is disabled. Contact your administrator.", 403);
    }

    // 5. Success — reset rate limit
    resetAttempts(ip);

    user.lastLogin = new Date();
    await user.save();

    const tokens = getTokenPair({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      image: user.image,
    });

    // Tokens travel only in httpOnly cookies; the page never sees them.
    return setAuthCookies(sendSuccess({ user: buildUserResponse(user) }, "Login successful"), tokens);
  } catch (error) {
    return sendValidationError(error);
  }
}
