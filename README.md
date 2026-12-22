# Dear Future Me

A private digital time capsule for writing letters to your future self, sealing them, and opening them on a day you choose.

> "One day, you'll hear from someone who knows exactly who you used to be."

## Current Status

**M1 — Application Foundation**

This repository currently contains the Next.js App Router foundation, design system, homepage, route shells (`/`, `/new`, `/l`, `/privacy`), baseline security headers, and project documentation. Letter creation, browser-side AES-256-GCM encryption, backend storage, and private-link decryption will be implemented in subsequent milestones (M2–M5).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful Commands

```bash
npm run dev      # Start local development server
npm run build    # Create production build
npm run lint     # Run ESLint
npx tsc --noEmit # Run TypeScript type checks
```

## Documentation

- [`docs/SPEC.md`](./docs/SPEC.md) — Frozen v1.0 product and security specification
- [`docs/PROJECT-PLAN.md`](./docs/PROJECT-PLAN.md) — Milestone plan and frozen rules summary
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — Branching, commit, and contribution guidelines
- [`SECURITY.md`](./SECURITY.md) — Security policy and vulnerability reporting

## License

[MIT](./LICENSE)
