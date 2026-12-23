/**
 * Dear Future Me — M3 API: GET /api/stats
 *
 * Returns minimal public statistics about the application.
 * No letter content or sensitive metadata is exposed.
 *
 * Security:
 *   - Cache-Control: no-store.
 *   - No sensitive logging.
 */

import { NextResponse } from "next/server";
import { createSqlClient } from "@/lib/db/connection";
import { isDatabaseConfigured } from "@/lib/db/connection";

function noStoreResponse(body: unknown, status: number): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(): Promise<NextResponse> {
  if (!isDatabaseConfigured()) {
    return noStoreResponse({ error: "Database not configured" }, 500);
  }

  const sql = createSqlClient();

  try {
    const totalRows = await sql`
      SELECT COUNT(*) AS total_letters FROM letters
    `;
    const waitingRows = await sql`
      SELECT COUNT(*) AS waiting_letters FROM letters WHERE status = 'waiting'
    `;
    const openedRows = await sql`
      SELECT COUNT(*) AS opened_letters FROM letters WHERE status = 'opened'
    `;

    const typedTotal = totalRows as unknown as Array<{ total_letters: string }>;
    const typedWaiting = waitingRows as unknown as Array<{
      waiting_letters: string;
    }>;
    const typedOpened = openedRows as unknown as Array<{ opened_letters: string }>;

    return noStoreResponse(
      {
        total_letters: Number(typedTotal[0]?.total_letters ?? 0),
        waiting_letters: Number(typedWaiting[0]?.waiting_letters ?? 0),
        opened_letters: Number(typedOpened[0]?.opened_letters ?? 0),
      },
      200,
    );
  } catch {
    return noStoreResponse({ error: "Failed to retrieve stats" }, 500);
  }
}
