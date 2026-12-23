# Dear Future Me — Database Documentation (M3)

## Overview

Dear Future Me uses **Neon Postgres** with the **Neon serverless driver** for encrypted letter storage. The database layer is designed so that the server never sees plaintext letter content, master secrets, or encryption keys.

## Connection

- Driver: `@neondatabase/serverless`
- Connection string: `DATABASE_URL` environment variable
- Connections are created lazily per request (serverless-friendly, suitable for Vercel)
- `src/lib/db/connection.ts` exports `createSqlClient()` and `isDatabaseConfigured()`

## Schema

### `letters` table

Stores encrypted letter records. No plaintext content is ever stored.

| Column | Type | Notes |
|--------|------|-------|
| `id` | `TEXT` | Primary key (client-generated UUID) |
| `encrypted_payload` | `TEXT` | base64url-encoded AES-256-GCM ciphertext |
| `lookup_credential_hash` | `TEXT` | SHA-256 hash of the lookup credential (indexed) |
| `deletion_credential_hash` | `TEXT` | SHA-256 hash of the deletion credential (indexed) |
| `scheduled_opening_at` | `TIMESTAMPTZ` | When the letter becomes available (indexed) |
| `timezone` | `TEXT` | IANA timezone identifier |
| `created_at` | `TIMESTAMPTZ` | Record creation timestamp (default NOW()) |
| `opened_at` | `TIMESTAMPTZ \| NULL` | When the letter was opened |
| `expires_at` | `TIMESTAMPTZ` | Retention expiry (12 months after opening) |
| `status` | `TEXT` | `waiting`, `opened`, `expired`, or `deleted` |

### `counters` table

Application-level counters (e.g., daily letter creation cap).

| Column | Type | Notes |
|--------|------|-------|
| `name` | `TEXT` | Primary key |
| `value` | `BIGINT` | Counter value (default 0) |
| `updated_at` | `TIMESTAMPTZ` | Last update timestamp |

## Migrations

Migration files live in `migrations/`. Each migration is versioned and applied in order:

- `migrations/001_initial.sql` — Initial `letters` and `counters` tables with indexes

Every database change must have a corresponding migration (SPEC §13, rule 5).

## Queries

`src/lib/db/queries.ts` provides type-safe operations:

- `insertLetter(input)` — Insert a new encrypted letter
- `findLetterByLookupCredential(hash)` — Look up a letter by lookup credential hash
- `findLetterByDeletionCredential(hash)` — Look up a letter by deletion credential hash
- `markLetterOpened(id)` — Mark a letter as opened (only when in `waiting` status)
- `deleteLetter(id)` — Delete a letter record immediately
- `findExpiredLetters()` — Find letters past their expiry (for purge cron)
- `expireLetters()` — Mark expired letters as `expired`
- `incrementCounter(name)` / `readCounter(name)` — Counter operations

## Security

- The server stores **hashes** of lookup and deletion credentials — never plaintext
- The server never receives the master secret or encryption key
- `encrypted_payload` contains only ciphertext (base64url-encoded)
- No plaintext letter content is ever logged
- All letter API responses use `Cache-Control: no-store`

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Neon Postgres connection string |

See `.env.example` for the full list.

## Retention

- Live letters expire **12 months** after their opening date (SPEC §9, rule 13)
- Deletion removes the live record immediately (rule 15)
- Backup copies are retained for **no more than 30 days** (rule 14)
