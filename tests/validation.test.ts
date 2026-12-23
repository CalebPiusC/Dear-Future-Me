import { describe, test, expect } from "vitest";
import {
  CreateLetterSchema,
  LetterStatusSchema,
  LetterOpenSchema,
  LetterDeleteSchema,
  CronPurgeSchema,
} from "../src/lib/validation/schemas";

describe("Validation Schemas", () => {
  const validHash =
    "a".repeat(64); // not a real hash but matches the pattern

  describe("CreateLetterSchema", () => {
    test("accepts a valid letter creation payload", () => {
      const input = {
        id: "550e8400-e29b-41d4-a716-446655440000",
        encrypted_payload: "AQIDBA==",
        lookup_credential_hash: validHash,
        deletion_credential_hash: validHash,
        scheduled_opening_at: "2027-06-22T12:00:00.000Z",
        timezone: "America/New_York",
        expires_at: "2028-06-22T12:00:00.000Z",
      };
      const result = CreateLetterSchema.safeParse(input);
      expect(result.success).toBe(true);
    });

    test("rejects missing fields", () => {
      const result = CreateLetterSchema.safeParse({});
      expect(result.success).toBe(false);
    });

    test("rejects extra fields (strict mode)", () => {
      const input = {
        id: "550e8400-e29b-41d4-a716-446655440000",
        encrypted_payload: "AQIDBA==",
        lookup_credential_hash: validHash,
        deletion_credential_hash: validHash,
        scheduled_opening_at: "2027-06-22T12:00:00.000Z",
        timezone: "America/New_York",
        expires_at: "2028-06-22T12:00:00.000Z",
        extra: "field",
      };
      const result = CreateLetterSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    test("rejects invalid UUID", () => {
      const input = {
        id: "not-a-uuid",
        encrypted_payload: "AQIDBA==",
        lookup_credential_hash: validHash,
        deletion_credential_hash: validHash,
        scheduled_opening_at: "2027-06-22T12:00:00.000Z",
        timezone: "America/New_York",
        expires_at: "2028-06-22T12:00:00.000Z",
      };
      const result = CreateLetterSchema.safeParse(input);
      expect(result.success).toBe(false);
    });

    test("rejects non-hex hash", () => {
      const input = {
        id: "550e8400-e29b-41d4-a716-446655440000",
        encrypted_payload: "AQIDBA==",
        lookup_credential_hash: "z".repeat(64),
        deletion_credential_hash: validHash,
        scheduled_opening_at: "2027-06-22T12:00:00.000Z",
        timezone: "America/New_York",
        expires_at: "2028-06-22T12:00:00.000Z",
      };
      const result = CreateLetterSchema.safeParse(input);
      expect(result.success).toBe(false);
    });
  });

  describe("LetterStatusSchema", () => {
    test("accepts a valid lookup credential hash", () => {
      const result = LetterStatusSchema.safeParse({
        lookup_credential_hash: validHash,
      });
      expect(result.success).toBe(true);
    });

    test("rejects missing hash", () => {
      const result = LetterStatusSchema.safeParse({});
      expect(result.success).toBe(false);
    });
  });

  describe("LetterOpenSchema", () => {
    test("accepts a valid lookup credential hash", () => {
      const result = LetterOpenSchema.safeParse({
        lookup_credential_hash: validHash,
      });
      expect(result.success).toBe(true);
    });
  });

  describe("LetterDeleteSchema", () => {
    test("accepts a valid deletion credential hash", () => {
      const result = LetterDeleteSchema.safeParse({
        deletion_credential_hash: validHash,
      });
      expect(result.success).toBe(true);
    });
  });

  describe("CronPurgeSchema", () => {
    test("accepts a valid cron secret", () => {
      const result = CronPurgeSchema.safeParse({ cron_secret: "secret" });
      expect(result.success).toBe(true);
    });

    test("rejects missing secret", () => {
      const result = CronPurgeSchema.safeParse({});
      expect(result.success).toBe(false);
    });
  });
});
