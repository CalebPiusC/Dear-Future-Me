/**
 * Dear Future Me — M3 Security Utilities
 *
 * Cryptographic and request-security helpers for the API layer.
 *
 * Security notes:
 *   - Credential hashing uses SHA-256 via Node's crypto module.
 *   - Timing-safe comparison prevents credential timing attacks.
 *   - No sensitive values are logged.
 */

import { createHash, timingSafeEqual as cryptoTimingSafeEqual } from "crypto";

/**
 * Hashes a credential string with SHA-256 and returns a hex digest.
 * The server stores only hashes of lookup and deletion credentials.
 */
export function hashCredential(credential: string): string {
  return createHash("sha256").update(credential).digest("hex");
}

/**
 * Timing-safe comparison of two strings.
 * Returns true if the strings are equal, false otherwise.
 * Comparison time is independent of input contents (length-aware).
 */
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    // Still perform a constant-time-ish comparison to avoid length oracle.
    const bufA = Buffer.alloc(Math.max(a.length, b.length), 0);
    const bufB = Buffer.alloc(Math.max(a.length, b.length), 0);
    bufA.write(a, 0);
    bufB.write(b, 0);
    return timingSafeBufferEqual(bufA, bufB);
  }
  return timingSafeBufferEqual(
    Buffer.from(a, "utf8"),
    Buffer.from(b, "utf8"),
  );
}

function timingSafeBufferEqual(a: Buffer, b: Buffer): boolean {
  // Node's crypto.timingSafeEqual requires equal-length buffers.
  if (a.length !== b.length) {
    return false;
  }
  try {
    return cryptoTimingSafeEqual(a, b);
  } catch {
    return false;
  }
}

/**
 * Validates that a request origin is allowed.
 * Returns true if the origin matches the app URL or is empty (same-origin
 * / same-host requests without an Origin header).
 */
export function isOriginAllowed(
  origin: string | null,
  allowedOrigin: string | null,
): boolean {
  if (!origin) {
    // No Origin header: treat as same-origin / direct call. Allow.
    return true;
  }
  if (!allowedOrigin) {
    // No allowed origin configured: reject cross-origin requests.
    return false;
  }
  return timingSafeEqual(origin, allowedOrigin);
}

/**
 * Extracts the client IP from request headers for rate limiting.
 * Falls back to "unknown" if unavailable.
 */
export function getClientIp(
  headers: Headers,
  forwardedFor: string | null = null,
): string {
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  return "unknown";
}

/**
 * Simple in-memory rate-limit store.
 * Suitable for single-instance serverless deployments. For multi-instance,
 * replace with a Redis-backed store.
 *
 * Each entry tracks a count and the window start time.
 */
interface RateLimitEntry {
  count: number;
  windowStart: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Checks whether a request is within the rate limit.
 *
 * @param key - Unique identifier for the client (e.g., IP address).
 * @param limit - Maximum number of requests allowed in the window.
 * @param windowMs - Window duration in milliseconds.
 * @returns { allowed, remaining, resetAt }
 */
export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now - entry.windowStart >= windowMs) {
    rateLimitStore.set(key, { count: 1, windowStart: now });
    return {
      allowed: true,
      remaining: Math.max(0, limit - 1),
      resetAt: now + windowMs,
    };
  }

  if (entry.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: entry.windowStart + windowMs,
    };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - entry.count),
    resetAt: entry.windowStart + windowMs,
  };
}

/**
 * Clears the rate-limit store (useful in tests).
 */
export function clearRateLimitStore(): void {
  rateLimitStore.clear();
}
