import { NextRequest } from "next/server";
import { sendError, sendSuccess } from "@/lib/api/http";
import { requireAdmin } from "@/lib/api/route-auth";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);

  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  const period = request.nextUrl.searchParams.get("period") || "month";

  return sendSuccess(
    {
      period,
      views: {
        total: 0,
        growth: 0,
      },
      traffic: {
        organic: 0,
        direct: 0,
        referral: 0,
        social: 0,
      },
      topPages: [],
      topReferrers: [],
      devices: {
        mobile: 0,
        desktop: 0,
        tablet: 0,
      },
    },
    "Analytics data loaded"
  );
}