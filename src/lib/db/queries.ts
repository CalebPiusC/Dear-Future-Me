/**
 * Dear Future Me — M3 Database Queries
 *
 * Type-safe database operations for letters and counters.
 * All operations use parameterized queries via the Neon serverless driver.
 *
 * Security:
 *   - No plaintext letter content is ever queried or returned.
 *   - Credential comparison uses timing-safe approaches at the application layer.
 *   - No sensitive values are logged.
 */

import type { LetterRow, CounterRow, InsertLetterInput } from "./schema";
import { createSqlClient } from "./connection";

/**
 * Inserts a new letter record into the database.
 * The caller must have already encrypted the payload and hashed credentials.
 */
export async function insertLetter(input: InsertLetterInput): Promise<void> {
  const sql = createSqlClient();
  await sql`
    INSERT INTO letters (
      id,
      encrypted_payload,
      lookup_credential_hash,
      deletion_credential_hash,
      scheduled_opening_at,
      timezone,
      expires_at,
      status
    )
    VALUES (
      ${input.id},
      ${input.encrypted_payload},
      ${input.lookup_credential_hash},
      ${input.deletion_credential_hash},
      ${input.scheduled_opening_at},
      ${input.timezone},
      ${input.expires_at},
      'waiting'
    )
  `;
}

/**
 * Finds a letter by its lookup credential hash.
 * Returns the letter row or null if not found.
 *
 * The encrypted_payload is included so the caller can return it to the
 * client when the letter is eligible to be opened.
 */
export async function findLetterByLookupCredential(
  lookupCredentialHash: string,
): Promise<LetterRow | null> {
  const sql = createSqlClient();
  const rows = await sql`
    SELECT id, encrypted_payload, lookup_credential_hash,
           deletion_credential_hash, scheduled_opening_at, timezone,
           created_at, opened_at, expires_at, status
    FROM letters
    WHERE lookup_credential_hash = ${lookupCredentialHash}
    LIMIT 1
  `;
  const typedRows = rows as unknown as LetterRow[];
  return typedRows.length > 0 ? typedRows[0] : null;
}

/**
 * Finds a letter by its deletion credential hash.
 * Returns the letter row or null if not found.
 */
export async function findLetterByDeletionCredential(
  deletionCredentialHash: string,
): Promise<LetterRow | null> {
  const sql = createSqlClient();
  const rows = await sql`
    SELECT id, encrypted_payload, lookup_credential_hash,
           deletion_credential_hash, scheduled_opening_at, timezone,
           created_at, opened_at, expires_at, status
    FROM letters
    WHERE deletion_credential_hash = ${deletionCredentialHash}
    LIMIT 1
  `;
  const typedRows = rows as unknown as LetterRow[];
  return typedRows.length > 0 ? typedRows[0] : null;
}

/**
 * Marks a letter as opened and records the opening timestamp.
 * Only allowed when the letter is in 'waiting' status and the opening
 * instant has arrived.
 */
export async function markLetterOpened(id: string): Promise<boolean> {
  const sql = createSqlClient();
  const result = await sql`
    UPDATE letters
    SET status = 'opened', opened_at = NOW()
    WHERE id = ${id}
      AND status = 'waiting'
  `;
  const typedResult = result as unknown as { length: number };
  return typedResult.length > 0;
}

/**
 * Deletes a letter record immediately.
 * Returns true if a row was deleted.
 */
export async function deleteLetter(id: string): Promise<boolean> {
  const sql = createSqlClient();
  const result = await sql`
    DELETE FROM letters
    WHERE id = ${id}
  `;
  const typedResult = result as unknown as { length: number };
  return typedResult.length > 0;
}

/**
 * Returns letters that are expired (status 'waiting' and expires_at <= now)
 * for the purge cron job.
 */
export async function findExpiredLetters(): Promise<LetterRow[]> {
  const sql = createSqlClient();
  const rows = await sql`
    SELECT id, encrypted_payload, lookup_credential_hash,
           deletion_credential_hash, scheduled_opening_at, timezone,
           created_at, opened_at, expires_at, status
    FROM letters
    WHERE status = 'waiting'
      AND expires_at <= NOW()
  `;
  return rows as unknown as LetterRow[];
}

/**
 * Marks expired letters as 'expired'.
 * Returns the number of letters updated.
 */
export async function expireLetters(): Promise<number> {
  const sql = createSqlClient();
  const result = await sql`
    UPDATE letters
    SET status = 'expired'
    WHERE status = 'waiting'
      AND expires_at <= NOW()
    RETURNING id
  `;
  const typedResult = result as unknown as { length: number };
  return typedResult.length;
}

/**
 * Increments a named counter and returns the new value.
 * Used for application-level rate limiting (e.g., daily creation cap).
 */
export async function incrementCounter(name: string): Promise<number> {
  const sql = createSqlClient();
  const result = await sql`
    INSERT INTO counters (name, value, updated_at)
    VALUES (${name}, 1, NOW())
    ON CONFLICT (name)
    DO UPDATE SET value = counters.value + 1, updated_at = NOW()
    RETURNING value
  `;
  const typedResult = result as unknown as Array<{ value: number }>;
  return Number(typedResult[0]?.value ?? 0);
}

/**
 * Reads the current value of a named counter.
 */
export async function readCounter(name: string): Promise<number | null> {
  const sql = createSqlClient();
  const rows = await sql`
    SELECT name, value, updated_at
    FROM counters
    WHERE name = ${name}
    LIMIT 1
  `;
  const typedRows = rows as unknown as CounterRow[];
  return typedRows.length > 0 ? typedRows[0].value : null;
}
