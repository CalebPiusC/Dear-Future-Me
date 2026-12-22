# API Documentation

**Source of truth:** [`docs/SPEC.md`](./SPEC.md) — §3 Application Structure and §5 Development Milestones (M3).

This document will be completed in milestone M3 when the API routes are implemented.

## Planned routes (per SPEC §5, M3)

| Route | Method | Purpose |
|---|---|---|
| `/api/letters` | POST | Seal a letter |
| `/api/letters/status` | POST | Check letter status |
| `/api/letters/open` | POST | Open a letter (after opening instant) |
| `/api/letters/delete` | POST | Delete a letter with deletion credential |
| `/api/stats` | GET | Public stats |
| `/api/cron/purge` | GET | Scheduled purge of expired letters |

All sensitive API responses use `Cache-Control: no-store`.
