# Contributing to Dear Future Me

Dear Future Me is a private digital time capsule for writing letters to your future self. The product and security decisions are frozen in [`docs/SPEC.md`](./docs/SPEC.md) (v1.0).

## How we work

- **No direct pushes to `main`.** All changes must be made on a feature branch and merged through a pull request.
- **No AI co-author attribution** in commits or pull requests (SPEC §13, rule 9).
- **No implementation of post-MVP features without approval** (SPEC §13, rule 11).
- **Security and privacy requirements override visual or convenience preferences** (SPEC §13, rule 12).

## Branching model

1. Create a feature branch from `main`:

   ```bash
   git checkout main
   git checkout -b <type>/<short-description>
   ```

   Suggested branch prefixes: `feat/`, `fix/`, `chore/`, `docs/`, `test/`, `security/`.

2. Make your changes on the feature branch.
3. Open a pull request against `main`.
4. The pull request must be reviewed and approved before merging.
5. After merging, delete the feature branch.

## Commit messages

- Write clear, conventional commit messages (e.g. `chore: establish project foundation`).
- Do **not** include AI co-author attribution lines (e.g. `Co-Authored-By: Claude Code`).

## Security

See [`SECURITY.md`](./SECURITY.md) for how to report vulnerabilities.

## Documentation

The frozen specification lives in [`docs/SPEC.md`](./docs/SPEC.md). Do not silently change product or security decisions. If you believe a decision needs to change, open a pull request that explicitly proposes the change rather than implementing it silently.

## Environment variables

Never commit real credentials. See [`.env.example`](./.env.example) for the required variable names. Values must be provided locally and in production configuration only.
