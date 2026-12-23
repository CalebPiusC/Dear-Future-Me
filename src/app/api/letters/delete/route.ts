/**
 * Dear Future Me — M3 API: POST /api/letters/delete
 *
 * Deletes a letter record when the caller provides the correct deletion
 * credential hash.
 *
 * Security:
 *   - Deletion requires the separate deletion credential (independent of lookup).
 *   - Validates request body with Zod.
 *   - Rate-limited per IP.
 *   - Origin validation.
 *   - Cache-Control: no-store.
 *   - Immediate deletion (no soft-delete delay).
 */

import { NextRequest, NextResponse } from "next/server";
import { LetterDeleteSchema } from "@/lib/validation/schemas";
import {
  isOriginAllowed,
  getClientIp,
  rateLimit,
} from "@/lib/security/api";
import {
  findLetterByDeletionCredential,
  deleteLetter,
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

  const parsed = LetterDeleteSchema.safeParse(body);
  if (!parsed.success) {
    return noStoreResponse({ error: "Invalid request" }, 400);
  }

  const { deletion_credential_hash } = parsed.data;

  // --- Database configuration check ---
  if (!isDatabaseConfigured()) {
    return noStoreResponse({ error: "Database not configured" }, 500);
  }

  // --- Look up the letter by deletion credential ---
  let letter;
  try {
    letter = await findLetterByDeletionCredential(deletion_credential_hash);
  } catch {
    return noStoreResponse({ error: "Failed to look up letter" }, 500);
  }

  if (!letter) {
    return noStoreResponse({ status: "not_found" }, 404);
  }

  // --- Delete immediately ---
  let deleted = false;
  try {
    deleted = await deleteLetter(letter.id);
  } catch {
    return noStoreResponse({ error: "Failed to delete letter" }, 500);
  }

  if (!deleted) {
    return noStoreResponse({ error: "Letter could not be deleted" }, 409);
  }

  return noStoreResponse({ success: true, id: letter.id }, 200);
}
