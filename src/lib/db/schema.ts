/**
 * Dear Future Me — M3 Database Schema
 *
 * SQL schema for the letters and counters tables.
 * These statements are used both in migration files and for reference.
 *
 * Security notes:
 *   - The server stores hashes of lookup and deletion credentials — never plaintext.
 *   - The server never stores the master secret or encryption key.
 *   - The encrypted payload column stores only ciphertext (base64url-encoded).
 *   - No plaintext letter content is ever stored.
 */

export const LETTERS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS letters (
  id TEXT PRIMARY KEY,
  encrypted_payload TEXT NOT NULL,
  lookup_credential_hash TEXT NOT NULL,
  deletion_credential_hash TEXT NOT NULL,
  scheduled_opening_at TIMESTAMPTZ NOT NULL,
  timezone TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  opened_at TIMESTAMPTZ NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'waiting',
  CONSTRAINT letters_status_check CHECK (
    status IN ('waiting', 'opened', 'expired', 'deleted')
  )
);

CREATE INDEX IF NOT EXISTS idx_letters_lookup_credential_hash
  ON letters (lookup_credential_hash);

CREATE INDEX IF NOT EXISTS idx_letters_deletion_credential_hash
  ON letters (deletion_credential_hash);

CREATE INDEX IF NOT EXISTS idx_letters_scheduled_opening_at
  ON letters (scheduled_opening_at);

CREATE INDEX IF NOT EXISTS idx_letters_status
  ON letters (status);

CREATE INDEX IF NOT EXISTS idx_letters_expires_at
  ON letters (expires_at);
`;

export const COUNTERS_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS counters (
  name TEXT PRIMARY KEY,
  value BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

export const INIT_SCHEMA_SQL = `${LETTERS_TABLE_SQL}

${COUNTERS_TABLE_SQL}
`;

/**
 * Type-safe row shape for the letters table.
 * Matches the database columns exactly.
 */
export interface LetterRow {
  id: string;
  encrypted_payload: string;
  lookup_credential_hash: string;
  deletion_credential_hash: string;
  scheduled_opening_at: string; // ISO timestamp from Postgres
  timezone: string;
  created_at: string;
  opened_at: string | null;
  expires_at: string;
  status: "waiting" | "opened" | "expired" | "deleted";
}

/**
 * Type-safe row shape for the counters table.
 */
export interface CounterRow {
  name: string;
  value: number;
  updated_at: string;
}

/**
 * Input shape for inserting a new letter.
 * All values are already hashed/encrypted by the caller.
 */
export interface InsertLetterInput {
  id: string;
  encrypted_payload: string;
  lookup_credential_hash: string;
  deletion_credential_hash: string;
  scheduled_opening_at: string;
  timezone: string;
  expires_at: string;
}
