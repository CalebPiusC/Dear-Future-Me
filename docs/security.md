# Security

**Source of truth:** [`docs/SPEC.md`](./SPEC.md) — §9 Security and Privacy Requirements.

This document will be completed during milestones M2, M3 and M7 as the cryptography, API, and security review work lands.

## Requirements inherited from SPEC §9

1. Letter encryption happens in the browser.
2. The server never receives secret S or the encryption key.
3. Lookup and deletion credentials are independent.
4. The server stores hashes of the lookup and deletion credentials.
5. Ciphertext is never returned before the opening instant.
6. All letter API responses use `no-store`.
7. No letter content or secret is written to application logs.
8. No third-party scripts run on `/l`.
9. Strict CSP is required before launch.
10. Private links are never included in public share cards.
11. No analytics, session replay or tracking tools on private pages.
12. Database backups are encrypted before publication.
13. Live letters expire 12 months after their opening date.
14. Backup copies are retained for no more than 30 days.
15. Deletion removes the live record immediately.
16. No account-based recovery is promised.
17. The privacy page must not overstate encryption guarantees.
