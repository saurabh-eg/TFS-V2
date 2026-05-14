import { NextRequest } from "next/server";
import { sendSuccess } from "@/lib/api/http";

export async function POST(_: NextRequest) {
  return sendSuccess(null, "Logged out successfully");
}
