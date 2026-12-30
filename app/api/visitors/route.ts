import { BlobPreconditionFailedError, get, put } from "@vercel/blob";
import { NextRequest, NextResponse } from "next/server";

const path = "portfolio/visitors.json";
const cookie = "portfolio-visited";

async function visitorCount(increment: boolean): Promise<number> {
  // Retry if another first-time visitor wrote the total between read and write.
  for (let attempt = 0; attempt < 5; attempt++) {
    const file = await get(path, { access: "private", useCache: false });
    if (file && file.statusCode !== 200) throw new Error("Unexpected counter response");
    const count = file ? JSON.parse(await new Response(file.stream).text()) : 0;
    if (!Number.isSafeInteger(count) || count < 0) throw new Error("Invalid visitor total");
    if (!increment) return count;
    try {
      await put(path, JSON.stringify(count + 1), {
        access: "private",
        addRandomSuffix: false,
        ifMatch: file?.blob.etag,
        contentType: "application/json",
      });
      return count + 1;
    } catch (error) {
      // First creation has no ETag. The default overwrite protection handles that race.
      if (file && !(error instanceof BlobPreconditionFailedError)) throw error;
      await new Promise(resolve => setTimeout(resolve, 40 + Math.random() * 120));
    }
  }
  throw new Error("Visitor counter busy");
}

export async function POST(request: NextRequest) {
  if (request.headers.get("x-portfolio-visit") !== "1" ||
      request.headers.get("sec-fetch-site") !== "same-origin") {
    return new Response(null, { status: 403 });
  }
  if (!process.env.BLOB_STORE_ID && !process.env.BLOB_READ_WRITE_TOKEN) {
    return new Response(null, { status: 503 });
  }
  const firstVisit = !request.cookies.has(cookie);
  try {
    const count = await visitorCount(firstVisit);
    const response = NextResponse.json({ count }, { headers: { "Cache-Control": "no-store" } });
    if (firstVisit) {
      response.cookies.set(cookie, "1", {
        httpOnly: true, sameSite: "lax", secure: request.nextUrl.protocol === "https:",
        path: "/api/visitors", maxAge: 365 * 24 * 60 * 60,
      });
    }
    return response;
  } catch (error) {
    console.error("Visitor counter unavailable", error instanceof Error ? error.name : "Unknown error");
    return new Response(null, { status: 503 });
  }
}
