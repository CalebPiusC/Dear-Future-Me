# Architecture

**Source of truth:** [`docs/SPEC.md`](./SPEC.md) — the frozen Dear Future Me v1.0 specification.

This document describes the intended application structure and will be filled in as milestones M1–M4 are implemented.

## Intended structure (per SPEC §7)

```
dear-future-me/
│
├── app/                 # Next.js App Router routes
│   ├── page.tsx         # /
│   ├── new/             # /new — writing experience
│   ├── l/               # /l — private letter page
│   ├── privacy/         # /privacy — privacy page
│   └── api/             # API routes (M3)
│
├── components/          # Shared UI components
├── lib/                 # crypto, dates, database, validation, security, storage
├── migrations/          # Database migrations (M3)
├── tests/               # unit / integration / security
├── public/              # Static assets
├── docs/                # This documentation
├── .github/workflows/   # CI
├── .env.example         # Variable names only (no credentials)
├── package.json
└── tsconfig.json
```

## Constraints inherited from SPEC §2

- No AI provider.
- No authentication provider.
- No plaintext letters sent to the server.
- No private credentials in source code.
- No third-party scripts on `/l`.
