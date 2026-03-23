import { Auth } from "@auth/core";
import { authConfig } from "../../../../../auth";
import { NextRequest } from "next/server";

/**
 * Next.js normalizes req.url to localhost regardless of the actual host.
 * NextRequest inherits this normalization, so reqWithEnvURL (which creates
 * a new NextRequest) also ends up with localhost — making provider.callbackUrl
 * resolve to localhost instead of 127.0.0.1.
 *
 * Fix: use a plain Request (not NextRequest) with the URL corrected to AUTH_URL
 * origin. Plain Request objects preserve URLs as-is.
 */
function buildRequest(req: NextRequest): Request {
  const authOrigin = process.env.AUTH_URL ?? `http://${req.headers.get("host")}`;
  const fixedUrl = req.url.replace(/^https?:\/\/[^/]+/, authOrigin);

  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  return new Request(fixedUrl, {
    method: req.method,
    headers: req.headers,
    body: hasBody ? req.body : undefined,
    // duplex required for body streaming in Node.js
    ...(hasBody && ({ duplex: "half" } as object)),
  });
}

const handler = (req: NextRequest) => Auth(buildRequest(req), authConfig as Parameters<typeof Auth>[1]);

export { handler as GET, handler as POST };
