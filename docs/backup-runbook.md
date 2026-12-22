# Backup Runbook

**Source of truth:** [`docs/SPEC.md`](./SPEC.md) — §5, M0 and M7 (backup testing).

This document will be completed in milestones M0 and M7 when the backup workflow and restoration drill are established.

## Requirements inherited from SPEC

- Database backups are encrypted before publication (age).
- Backup copies are retained for no more than 30 days.
- Scheduled backups via GitHub Actions.
- Restoration drill: open a canary letter after restoration.
