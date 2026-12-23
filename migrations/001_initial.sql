-- Migration 001: Initial schema
-- Creates letters and counters tables for Dear Future Me M3.

-- Letters table: stores encrypted letter records.
-- The server never stores plaintext, master secrets, or encryption keys.
-- Lookup and deletion credentials are stored as hashes only.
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

-- Counters table: application-level counters (e.g., daily creation cap).
CREATE TABLE IF NOT EXISTS counters (
  name TEXT PRIMARY KEY,
  value BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
