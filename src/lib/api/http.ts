import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function sendSuccess<T>(
  data: T,
  message?: string,
  status = 200
) {
  return NextResponse.json(
    {
      success: true,
      ...(message ? { message } : {}),
      data,
    },
    { status }
  );
}

export function sendError(
  message: string,
  status = 400,
  errors?: unknown
) {
  return NextResponse.json(
    {
      success: false,
      message,
      ...(errors ? { errors } : {}),
    },
    { status }
  );
}

export function sendValidationError(error: unknown) {
  if (error instanceof ZodError) {
    return sendError("Validation failed", 400, error.flatten().fieldErrors);
  }

  if (error instanceof Error) {
    return sendError(error.message, 500);
  }

  return sendError("An unexpected error occurred", 500);
}

export function parsePagination(url: URL) {
  const page = Math.max(1, Number(url.searchParams.get("page") || "1"));
  const limit = Math.min(
    100,
    Math.max(1, Number(url.searchParams.get("limit") || "12"))
  );
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

export function toPlain<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function buildSearchFilter(query: string | null, fields: string[]) {
  const search = query?.trim();

  if (!search) {
    return {};
  }

  return {
    $or: fields.map((field) => ({
      [field]: { $regex: search, $options: "i" },
    })),
  };
}
