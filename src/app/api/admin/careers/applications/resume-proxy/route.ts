import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api/route-auth";
import { sendError } from "@/lib/api/http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Allowed Cloudinary host for security validation
const ALLOWED_HOST = "res.cloudinary.com";

export async function GET(request: NextRequest) {
  const access = await requireAdmin(request);
  if (!access.ok) {
    return sendError(access.message, access.status, access.errors);
  }

  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");
  const filename = searchParams.get("filename") ?? "resume";

  if (!url) {
    return sendError("Missing ?url= parameter", 400);
  }

  // Security: only proxy URLs from our Cloudinary account
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(url);
  } catch {
    return sendError("Invalid URL", 400);
  }

  if (parsedUrl.hostname !== ALLOWED_HOST) {
    return sendError("URL not allowed", 403);
  }

  try {
    const upstream = await fetch(url, {
      // Forward a sensible browser-like accept header
      headers: { Accept: "*/*" },
    });

    if (!upstream.ok) {
      return sendError(`Failed to fetch resume (upstream ${upstream.status})`, 502);
    }

    // Detect content type from upstream; fallback to PDF (most common resume format)
    const upstreamCT = upstream.headers.get("content-type") ?? "";
    let contentType = upstreamCT;

    // Cloudinary raw uploads often return application/octet-stream; sniff the body magic bytes
    if (!contentType || contentType === "application/octet-stream" || contentType.startsWith("text/html")) {
      // We'll read the first 8 bytes to detect PDF magic (%PDF-)
      const reader = upstream.body?.getReader();
      if (reader) {
        const { value: firstChunk } = await reader.read();
        const magic = firstChunk ? String.fromCharCode(...firstChunk.slice(0, 5)) : "";
        contentType = magic === "%PDF-" ? "application/pdf" : "application/octet-stream";

        // Reconstruct a combined readable stream from the already-read first chunk + rest
        const combinedStream = new ReadableStream({
          async start(controller) {
            if (firstChunk) controller.enqueue(firstChunk);
            // Drain rest of upstream
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              if (value) controller.enqueue(value);
            }
            controller.close();
          },
        });

        const ext = contentType === "application/pdf" ? ".pdf" : "";
        return new NextResponse(combinedStream, {
          status: 200,
          headers: {
            "Content-Type": contentType,
            "Content-Disposition": `inline; filename="${filename}${ext}"`,
            "Cache-Control": "private, max-age=3600",
          },
        });
      }
    }

    // Default passthrough when content-type was already known
    const ext = contentType === "application/pdf" ? ".pdf" : "";
    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `inline; filename="${filename}${ext}"`,
        "Cache-Control": "private, max-age=3600",
      },
    });
  } catch (error) {
    console.error("Resume proxy error:", error);
    return sendError("Failed to fetch resume", 500);
  }
}
