/**
 * Dear Future Me — M3 API: POST /api/letters/status
 *
 * Returns the lifecycle status of a letter identified by its lookup
 * credential hash. Does NOT return the encrypted payload.
 *
 * Security:
 *   - Validates request body with Zod.
 *   - Rate-limited per IP.
 *   - Origin validation.
 *   - Cache-Control: no-store.
 *   - Never reveals ciphertext or credentials.
 */

import { NextRequest, NextResponse } from "next/server";
import { LetterStatusSchema } from "@/lib/validation/schemas";
import {
  isOriginAllowed,
  getClientIp,
  rateLimit,
} from "@/lib/security/api";
import { findLetterByLookupCredential } from "@/lib/db/queries";
import { isDatabaseConfigured } from "@/lib/db/connection";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL;

function noStoreResponse(body: unknown, status: number): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  // --- Origin validation ---
  const origin = request.headers.get("origin") ?? null;
  if (!isOriginAllowed(origin, APP_URL ?? null)) {
    return noStoreResponse({ error: "Origin not allowed" }, 403);
  }

  // --- Rate limiting ---
  const clientIp = getClientIp(request.headers);
  const ipLimit = rateLimit(clientIp, 60, 60 * 60 * 1000); // 60 per hour
  if (!ipLimit.allowed) {
    return noStoreResponse({ error: "Too many requests" }, 429);
  }

  // --- Parse and validate body ---
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return noStoreResponse({ error: "Invalid JSON" }, 400);
  }

  const parsed = LetterStatusSchema.safeParse(body);
  if (!parsed.success) {
    return noStoreResponse({ error: "Invalid request" }, 400);
  }

  const { lookup_credential_hash } = parsed.data;

  // --- Database configuration check ---
  if (!isDatabaseConfigured()) {
    return noStoreResponse({ error: "Database not configured" }, 500);
  }

  // --- Look up the letter ---
  let letter;
  try {
    letter = await findLetterByLookupCredential(lookup_credential_hash);
  } catch {
    return noStoreResponse({ error: "Failed to look up letter" }, 500);
  }

  if (!letter) {
    return noStoreResponse({ status: "not_found" }, 404);
  }

  // --- Return lifecycle status only ---
  return noStoreResponse(
    {
      id: letter.id,
      status: letter.status,
      scheduled_opening_at: letter.scheduled_opening_at,
      opened_at: letter.opened_at,
      expires_at: letter.expires_at,
      timezone: letter.timezone,
    },
    200,
  );
}
