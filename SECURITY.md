# Security Policy

Dear Future Me is a private digital time capsule. Letter contents are encrypted in the browser before they ever reach the server, and the server never receives the user's secret or encryption key.

## Supported versions

Only the latest release on the `main` branch receives security updates.

## Reporting a vulnerability

Please disclose security vulnerabilities responsibly. Do not open a public issue for a security vulnerability.

Contact the repository owner through GitHub (on the `CalebPiusC/Dear-Future-Me` repository) or use the repository's security advisory features if available.

Include as much detail as you can:

- Steps to reproduce.
- Expected vs actual behaviour.
- Which component is affected (frontend, API, cryptography, date engine, backup).

## Security principles (from SPEC §9)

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

## No secrets in source

Do not commit environment files or backup secrets. See [`.env.example`](./.env.example) for variable names only.
