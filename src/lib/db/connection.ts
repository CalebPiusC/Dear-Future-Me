/**
 * Dear Future Me — M3 Database Connection
 *
 * Neon Postgres serverless driver connection management.
 * Uses the @neondatabase/serverless driver which is appropriate for
 * serverless deployment (Vercel).
 *
 * Security:
 *   - DATABASE_URL is read from environment variables only.
 *   - Never logs connection strings or credentials.
 *   - Connection is created lazily per request (serverless-friendly).
 *
 * The connection is intentionally NOT validated at module load time so that
 * Next.js can build and collect routes even when DATABASE_URL is absent
 * (e.g., during a production build without a database attached).
 */

import { neon } from "@neondatabase/serverless";

/**
 * Reads DATABASE_URL from the environment. Does not throw if absent;
 * callers should check isDatabaseConfigured() before use.
 */
function getDatabaseUrl(): string {
  return process.env.DATABASE_URL ?? "";
}

/**
 * Creates a Neon serverless SQL client.
 *
 * The client is created per invocation to suit serverless environments
 * where long-lived connections are not appropriate.
 *
 * Throws if DATABASE_URL is not set.
 */
export function createSqlClient() {
  const databaseUrl = getDatabaseUrl();
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and configure it.",
    );
  }
  return neon(databaseUrl);
}

/**
 * Validates that the DATABASE_URL is present.
 * Returns true if the environment is configured.
 */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
