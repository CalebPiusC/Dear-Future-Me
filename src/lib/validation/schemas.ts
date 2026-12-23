/**
 * Dear Future Me — M3 API Validation Schemas
 *
 * Zod schemas for validating all API request bodies and query parameters.
 * Schemas are strict: unknown keys are rejected.
 */

import { z } from "zod";

/**
 * SHA-256 hash (64 hex characters).
 */
const HashSchema = z.string().length(64).regex(/^[0-9a-f]+$/);

/**
 * Encrypted payload (base64url-encoded).
 */
const PayloadSchema = z.string().min(1);

/**
 * ISO 8601 datetime string.
 */
const IsoDateTimeSchema = z.string().datetime();

/**
 * Timezone identifier (IANA).
 */
const TimezoneSchema = z.string().min(1);

/**
 * POST /api/letters request body.
 *
 * The client sends only:
 *  - id: unique letter identifier (client-generated)
 *  - encrypted_payload: base64url-encoded AES-256-GCM ciphertext
 *  - lookup_credential_hash: SHA-256 hash of lookup credential
 *  - deletion_credential_hash: SHA-256 hash of deletion credential
 *  - scheduled_opening_at: ISO datetime when the letter becomes available
 *  - timezone: IANA timezone identifier
 *  - expires_at: ISO datetime when the letter expires
 *
 * The server never receives plaintext, the master secret, or the encryption key.
 */
export const CreateLetterSchema = z
  .object({
    id: z.string().uuid(),
    encrypted_payload: PayloadSchema,
    lookup_credential_hash: HashSchema,
    deletion_credential_hash: HashSchema,
    scheduled_opening_at: IsoDateTimeSchema,
    timezone: TimezoneSchema,
    expires_at: IsoDateTimeSchema,
  })
  .strict();

export type CreateLetterInput = z.infer<typeof CreateLetterSchema>;

/**
 * POST /api/letters/status request body.
 *
 * The client provides a lookup credential hash to check a letter's status.
 */
export const LetterStatusSchema = z
  .object({
    lookup_credential_hash: HashSchema,
  })
  .strict();

export type LetterStatusInput = z.infer<typeof LetterStatusSchema>;

/**
 * POST /api/letters/open request body.
 *
 * The client provides a lookup credential hash to retrieve the encrypted
 * payload (only when eligible to open).
 */
export const LetterOpenSchema = z
  .object({
    lookup_credential_hash: HashSchema,
  })
  .strict();

export type LetterOpenInput = z.infer<typeof LetterOpenSchema>;

/**
 * POST /api/letters/delete request body.
 *
 * The client provides a deletion credential hash to delete a letter.
 */
export const LetterDeleteSchema = z
  .object({
    deletion_credential_hash: HashSchema,
  })
  .strict();

export type LetterDeleteInput = z.infer<typeof LetterDeleteSchema>;

/**
 * POST /api/cron/purge request body.
 *
 * Requires a cron secret for authorization.
 */
export const CronPurgeSchema = z
  .object({
    cron_secret: z.string().min(1),
  })
  .strict();

export type CronPurgeInput = z.infer<typeof CronPurgeSchema>;

/**
 * Maximum request body size in bytes (500 KB).
 * Letters are short (max 8,000 chars), so this is generous.
 */
export const MAX_REQUEST_BODY_SIZE = 500 * 1024;
