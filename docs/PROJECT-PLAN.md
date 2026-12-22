# Dear Future Me — Project Plan (v1.0)

**Source of truth:** [`docs/SPEC.md`](./SPEC.md) (Frozen v1.0 specification, dated 22 December 2026).

This document summarises the milestone roadmap, frozen product decisions, encryption architecture, retention rules, and privacy requirements. Nothing in this plan alters the frozen specification.

## Product Summary

Dear Future Me is a private digital time capsule.

> "One day, you'll hear from someone who knows exactly who you used to be."

A visitor writes a letter to their future self, seals it, chooses a future opening date, and receives a private link. When that date arrives, they return to open and read their letter.

It is **not**:
- An AI writing assistant.
- A traditional journaling application.
- A social network.
- An email scheduling service.
- A generic SaaS dashboard.

## Frozen Technology Stack

- **Frontend:** Next.js App Router, React, TypeScript (strict mode), Tailwind CSS
- **Database (M3+):** Neon Postgres with Neon serverless driver
- **Validation (M3+):** Zod
- **Cryptography (M2):** Web Crypto API (HKDF-SHA-256 credential derivation, AES-256-GCM encryption)
- **Bot protection (M3+/M4):** Cloudflare Turnstile on letter creation
- **Hosting:** Vercel Hobby (budget: ₦0)
- **Backups (M7+):** GitHub Actions encrypted with `age`
- **Testing:** Vitest and suitable integration/security tooling

## Frozen Routes

| Route | Purpose | Current M1 Status |
|---|---|---|
| `/` | Homepage introducing the product, 3 steps, privacy reassurance, and lost-link warning | Implemented |
| `/new` | Letter creation, review, date/timezone selection, encryption, and sealing | Placeholder notice (in development) |
| `/l` | Private link handling, server-time countdown, decryption, reading, and deletion | Placeholder notice (in development) |
| `/privacy` | Transparent privacy, encryption, retention, and deletion disclosures | Initial M1 version (to be completed in M8) |

## Milestones

- **M0 — Project Setup and Infrastructure:** Repository, conventions, docs, `.env.example`, and infrastructure setup.
- **M1 — Application Foundation and Design System (current):** Next.js App Router foundation, design system, shared layout, homepage, route shells, baseline security headers, lint/type/build checks.
- **M2 — Cryptography and Date Engine:** Web Crypto secret generation, base64url, HKDF-SHA-256, AES-256-GCM, test vector verification, timezone and DST engine.
- **M3 — Database and Backend API:** Neon schema, migrations, `/api/letters`, `/api/letters/status`, `/api/letters/open`, `/api/letters/delete`, `/api/stats`, `/api/cron/purge`, Turnstile, rate limits, `Cache-Control: no-store`.
- **M4 — Main Frontend Experience:** Writing editor, optional prompts, 30-day local draft autosave, review step, date/timezone picker, sealing confirmation.
- **M5 — Private Link, Countdown and Letter Opening:** Fragment parsing, session storage handling, server-time countdown, decryption, download copy, deletion flow.
- **M6 — Local Letter List, Share Cards and PWA:** Device-local list, safe share cards (opening year only, no private link or content), minimal app-shell PWA.
- **M7 — Security, Reliability and Device Testing:** Full crypto/CSP/API/abuse review, low-end Android & iOS testing, backup & restore drill.
- **M8 — Privacy, Deployment and Launch:** Complete privacy page, production configuration, purge schedule, canary verification, launch approval.

## Frozen Security, Privacy & Retention Rules (SPEC §9)

1. Letter encryption happens in the browser (AES-256-GCM, planned for M2).
2. The server never receives secret `S` or the encryption key.
3. Lookup and deletion credentials are independent (derived via HKDF-SHA-256).
4. The server stores hashes of the lookup and deletion credentials.
5. Ciphertext is never returned before the opening instant.
6. All letter API responses use `Cache-Control: no-store`.
7. No letter content or secret is written to application logs.
8. No third-party scripts run on `/l`.
9. Strict nonce-based CSP is required before launch (baseline CSP implemented in M1; strict CSP review in M7).
10. Private links are never included in public share cards.
11. No analytics, session replay, or tracking tools on private pages.
12. Database backups are encrypted with `age` before publication.
13. Live letters expire **12 months** after their opening date.
14. Backup copies are retained for **no more than 30 days**.
15. Deletion removes the live record immediately.
16. No account-based recovery is promised.
17. The privacy page must never overstate encryption guarantees.

## M1 Scope Guardrails

- No authentication, AI integrations, payments, or database connections.
- No fake encryption or server-side storage of letter content.
- No analytics, advertising, or session replay scripts.
- No direct pushes to `main` and no AI co-author attribution in commits.
