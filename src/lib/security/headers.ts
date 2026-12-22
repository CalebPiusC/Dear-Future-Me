export interface SecurityHeader {
  key: string;
  value: string;
}

/**
 * Baseline Content Security Policy for M1.
 *
 * All fonts are self-hosted at build time via `next/font/google`, and no
 * third-party scripts, analytics, or tracking endpoints are permitted.
 *
 * Note: `'unsafe-inline'` is currently retained for Next.js App Router inline
 * bootstrap/hydration scripts and styles. A nonce-based strict CSP is required
 * before launch (see docs/SPEC.md §9, milestone M7).
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

export function getGlobalSecurityHeaders(): SecurityHeader[] {
  return [
    {
      key: "Content-Security-Policy",
      value: CONTENT_SECURITY_POLICY,
    },
    {
      key: "X-Frame-Options",
      value: "DENY",
    },
    {
      key: "X-Content-Type-Options",
      value: "nosniff",
    },
    {
      key: "Referrer-Policy",
      value: "strict-origin-when-cross-origin",
    },
    {
      key: "Permissions-Policy",
      value:
        "camera=(), microphone=(), geolocation=(), interest-cohort=(), browsing-topics=(), payment=(), usb=()",
    },
    {
      key: "Cross-Origin-Opener-Policy",
      value: "same-origin",
    },
    {
      key: "X-DNS-Prefetch-Control",
      value: "off",
    },
  ];
}

/**
 * Stricter headers for `/l`, which will hold private link fragments and
 * decrypted letters in later milestones (M5+).
 */
export function getPrivateRouteSecurityHeaders(): SecurityHeader[] {
  return [
    {
      key: "Cache-Control",
      value: "no-store, no-cache, must-revalidate, private",
    },
    {
      key: "Referrer-Policy",
      value: "no-referrer",
    },
    {
      key: "X-Robots-Tag",
      value: "noindex, nofollow, noarchive",
    },
  ];
}
