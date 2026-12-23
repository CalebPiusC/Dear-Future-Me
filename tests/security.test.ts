import { describe, test, expect, beforeEach } from "vitest";
import {
  hashCredential,
  timingSafeEqual,
  isOriginAllowed,
  rateLimit,
  clearRateLimitStore,
} from "../src/lib/security/api";

describe("Security Utilities", () => {
  beforeEach(() => {
    clearRateLimitStore();
  });

  describe("hashCredential", () => {
    test("produces a 64-character hex SHA-256 digest", () => {
      const hash = hashCredential("test-credential");
      expect(hash).toMatch(/^[0-9a-f]{64}$/);
    });

    test("is deterministic", () => {
      expect(hashCredential("same")).toBe(hashCredential("same"));
    });

    test("produces different hashes for different inputs", () => {
      expect(hashCredential("a")).not.toBe(hashCredential("b"));
    });
  });

  describe("timingSafeEqual", () => {
    test("returns true for equal strings", () => {
      expect(timingSafeEqual("abc", "abc")).toBe(true);
    });

    test("returns false for different strings", () => {
      expect(timingSafeEqual("abc", "abd")).toBe(false);
    });

    test("returns false for different lengths", () => {
      expect(timingSafeEqual("abc", "abcd")).toBe(false);
    });

    test("returns false for empty vs non-empty", () => {
      expect(timingSafeEqual("", "a")).toBe(false);
      expect(timingSafeEqual("", "")).toBe(true);
    });
  });

  describe("isOriginAllowed", () => {
    test("allows null origin (same-origin)", () => {
      expect(isOriginAllowed(null, "https://example.com")).toBe(true);
    });

    test("allows matching origin", () => {
      expect(
        isOriginAllowed("https://example.com", "https://example.com"),
      ).toBe(true);
    });

    test("rejects non-matching origin", () => {
      expect(
        isOriginAllowed("https://evil.com", "https://example.com"),
      ).toBe(false);
    });

    test("rejects all origins when none configured", () => {
      expect(isOriginAllowed("https://example.com", null)).toBe(false);
    });
  });

  describe("rateLimit", () => {
    test("allows requests within the limit", () => {
      const result = rateLimit("user-1", 3, 60000);
      expect(result.allowed).toBe(true);
      expect(result.remaining).toBe(2);
    });

    test("rejects requests over the limit", () => {
      rateLimit("user-1", 2, 60000);
      rateLimit("user-1", 2, 60000);
      const result = rateLimit("user-1", 2, 60000);
      expect(result.allowed).toBe(false);
      expect(result.remaining).toBe(0);
    });

    test("tracks different keys independently", () => {
      rateLimit("user-1", 1, 60000);
      const result = rateLimit("user-2", 1, 60000);
      expect(result.allowed).toBe(true);
    });

    test("resets after the window expires", () => {
      const result = rateLimit("user-1", 1, 1);
      expect(result.allowed).toBe(true);
      const blocked = rateLimit("user-1", 1, 1);
      expect(blocked.allowed).toBe(false);
    });
  });
});
