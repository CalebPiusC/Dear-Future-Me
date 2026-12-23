# Dear Future Me — Backup Documentation (M3/M7)

## Overview

Database backups are part of the production operations plan. Backups are **encrypted before publication** and retained for **no more than 30 days** (SPEC §9, rules 12 and 14).

## Backup Encryption

- Tool: `age` (age-encryption.org)
- Public key: `AGE_BACKUP_PUBLIC_KEY` environment variable
- Backups are encrypted with the age public key before being published to the backup repository
- The private key is kept offline and never committed to the application repository

## Backup Repository

- The backup repository is **separate** from the application repository (SPEC §7)
- Only encrypted backup files are stored
- No plaintext database dumps, credentials, or secrets are stored

## Retention

- Backup copies are retained for **no more than 30 days**
- Older backups are purged automatically

## Restoration

- Restoration is performed using the age private key to decrypt backups
- A restore drill (including opening a canary letter) is part of milestone M7
- The restoration procedure verifies row counts and letter decryption

## Cron Purge

The `/api/cron/purge` endpoint expires letters past their retention period (12 months after opening). This is separate from backup retention and is triggered on a schedule in production.

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `AGE_BACKUP_PUBLIC_KEY` | age public key for encrypting backups |
| `CRON_SECRET` | Authorization for `/api/cron/purge` |
| `DATABASE_URL` | Neon Postgres connection string (for backup source) |

## Limitations

- Automated backup scheduling is configured in milestone M8 (production configuration)
- Manual backup/restore procedures are documented in the operations runbook
