/**
 * Dear Future Me — M3 API: POST /api/cron/purge
 *
 * Cron endpoint that removes expired letter records.
 * Requires a cron secret for authorization.
 *
 * Security:
 *   - Requires CRON_SECRET header or body field.
 *   - Validates origin.
 *   - Cache-Control: no-store.
 *   - No sensitive logging.
 */

import { NextRequest, NextResponse } from "next/server";
import { isOriginAllowed } from "@/lib/security/api";
import { expireLetters } from "@/lib/db/queries";
import { isDatabaseConfigured } from "@/lib/db/connection";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
const CRON_SECRET = process.env.CRON_SECRET;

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

  // --- Cron secret authorization ---
  const headerSecret = request.headers.get("x-cron-secret") ?? null;
  let bodySecret: string | null = null;
  try {
    const body = (await request.json()) as { cron_secret?: string };
    bodySecret = body.cron_secret ?? null;
  } catch {
    // Ignore JSON parse errors; header takes precedence.
  }
  const providedSecret = headerSecret ?? bodySecret;

  if (!CRON_SECRET || providedSecret !== CRON_SECRET) {
    return noStoreResponse({ error: "Unauthorized" }, 401);
  }

  // --- Database configuration check ---
  if (!isDatabaseConfigured()) {
    return noStoreResponse({ error: "Database not configured" }, 500);
  }

  // --- Expire letters whose retention period has passed ---
  let expiredCount = 0;
  try {
    expiredCount = await expireLetters();
  } catch {
    return noStoreResponse({ error: "Failed to expire letters" }, 500);
  }

  return noStoreResponse(
    {
      success: true,
      expired_count: expiredCount,
    },
    200,
  );
}
