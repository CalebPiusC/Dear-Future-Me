/**
 * Dear Future Me — M3 API: POST /api/letters
 *
 * Creates a new encrypted letter record.
 *
 * Security:
 *   - Validates request body with Zod.
 *   - Verifies Cloudflare Turnstile token.
 *   - Enforces rate limiting and daily creation cap.
 *   - Validates origin.
 *   - Enforces request-size limit.
 *   - Never logs plaintext or credentials.
 *   - All responses: Cache-Control: no-store.
 */

import { NextRequest, NextResponse } from "next/server";
import { CreateLetterSchema } from "@/lib/validation/schemas";
import {
  isOriginAllowed,
  getClientIp,
  rateLimit,
} from "@/lib/security/api";
import { insertLetter } from "@/lib/db/queries";
import { isDatabaseConfigured } from "@/lib/db/connection";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY;
const DAILY_CREATION_CAP = 50;

/**
 * Turnstile verification endpoint.
 */
async function verifyTurnstile(
  token: string,
  remoteIp: string,
): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) {
    // Turnstile not configured: fail closed in production.
    if (process.env.NODE_ENV === "production") {
      return false;
    }
    return true;
  }

  try {
    const formData = new FormData();
    formData.append("secret", TURNSTILE_SECRET_KEY);
    formData.append("response", token);
    formData.append("remoteip", remoteIp);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formData,
      },
    );

    const json = (await response.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };
    return json.success === true;
  } catch {
    return false;
  }
}

function noStoreResponse(body: unknown, status: number): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  // --- Origin validation ---
  const origin = request.headers.get("origin") ?? null;
  if (!isOriginAllowed(origin, APP_URL ?? null)) {
    return noStoreResponse({ error: "Origin not allowed" }, 403);
  }

  // --- Request-size limit ---
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > 500 * 1024) {
    return noStoreResponse({ error: "Request body too large" }, 413);
  }

  // --- Rate limiting (per IP) ---
  const clientIp = getClientIp(request.headers);
  const ipLimit = rateLimit(clientIp, 20, 60 * 60 * 1000); // 20 per hour
  if (!ipLimit.allowed) {
    return noStoreResponse(
      { error: "Too many requests. Try again later." },
      429,
    );
  }

  // --- Parse and validate body ---
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return noStoreResponse({ error: "Invalid JSON" }, 400);
  }

  const parsed = CreateLetterSchema.safeParse(body);
  if (!parsed.success) {
    return noStoreResponse(
      { error: "Invalid request", details: parsed.error.flatten() },
      400,
    );
  }

  const {
    id,
    encrypted_payload,
    lookup_credential_hash,
    deletion_credential_hash,
    scheduled_opening_at,
    timezone,
    expires_at,
  } = parsed.data;

  // --- Turnstile verification ---
  const turnstileToken = request.headers.get("x-turnstile-token") ?? "";
  const turnstileOk = await verifyTurnstile(turnstileToken, clientIp);
  if (!turnstileOk) {
    return noStoreResponse({ error: "Bot verification failed" }, 403);
  }

  // --- Daily creation cap ---
  let dailyCount = 0;
  try {
    const { incrementCounter } = await import("@/lib/db/queries");
    dailyCount = await incrementCounter("daily_letter_creations");
  } catch {
    return noStoreResponse({ error: "Failed to check creation cap" }, 500);
  }

  if (dailyCount > DAILY_CREATION_CAP) {
    return noStoreResponse(
      { error: "Daily creation cap reached" },
      429,
    );
  }

  // --- Database configuration check ---
  if (!isDatabaseConfigured()) {
    return noStoreResponse({ error: "Database not configured" }, 500);
  }

  // --- Persist the letter ---
  try {
    await insertLetter({
      id,
      encrypted_payload,
      lookup_credential_hash,
      deletion_credential_hash,
      scheduled_opening_at,
      timezone,
      expires_at,
    });
  } catch {
    // Do not leak database internals.
    return noStoreResponse({ error: "Failed to save letter" }, 500);
  }

  return noStoreResponse(
    { success: true, id },
    201,
  );
}
