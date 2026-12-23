/**
 * Dear Future Me — M3 API: POST /api/letters/open
 *
 * Returns the encrypted payload for a letter when it is eligible to be
 * opened (i.e., the opening instant has arrived).
 *
 * Security:
 *   - Ciphertext is NEVER returned before the opening instant.
 *   - Validates request body with Zod.
 *   - Rate-limited per IP.
 *   - Origin validation.
 *   - Cache-Control: no-store.
 *   - Timing-safe credential comparison.
 */

import { NextRequest, NextResponse } from "next/server";
import { LetterOpenSchema } from "@/lib/validation/schemas";
import {
  isOriginAllowed,
  getClientIp,
  rateLimit,
} from "@/lib/security/api";
import {
  findLetterByLookupCredential,
  markLetterOpened,
} from "@/lib/db/queries";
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
  const ipLimit = rateLimit(clientIp, 30, 60 * 60 * 1000); // 30 per hour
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

  const parsed = LetterOpenSchema.safeParse(body);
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

  // --- Early-open protection ---
  if (letter.status !== "waiting") {
    return noStoreResponse(
      { error: "Letter not available for opening", status: letter.status },
      409,
    );
  }

  const now = new Date();
  const openingAt = new Date(letter.scheduled_opening_at);
  if (now < openingAt) {
    return noStoreResponse(
      {
        error: "Letter not yet available",
        scheduled_opening_at: letter.scheduled_opening_at,
      },
      409,
    );
  }

  // --- Mark as opened ---
  let opened = false;
  try {
    opened = await markLetterOpened(letter.id);
  } catch {
    return noStoreResponse({ error: "Failed to open letter" }, 500);
  }

  if (!opened) {
    return noStoreResponse({ error: "Letter could not be opened" }, 409);
  }

  // --- Return encrypted payload only when eligible ---
  return noStoreResponse(
    {
      id: letter.id,
      encrypted_payload: letter.encrypted_payload,
      opened_at: new Date().toISOString(),
    },
    200,
  );
}
