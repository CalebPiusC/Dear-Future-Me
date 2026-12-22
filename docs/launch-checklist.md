# Launch Checklist

**Source of truth:** [`docs/SPEC.md`](./SPEC.md) — §11 Launch Requirements.

This checklist must be complete before launch, with final approval from the user (product owner).

- [ ] All milestones M0–M8 completed.
- [ ] Application builds successfully.
- [ ] TypeScript checks pass.
- [ ] Lint checks pass.
- [ ] Automated tests pass.
- [ ] Cryptographic test vector matches.
- [ ] Wrong-key decryption fails.
- [ ] Tampered ciphertext fails.
- [ ] Private credentials never reach the server.
- [ ] Server refuses early opening.
- [ ] Delete requires the separate credential.
- [ ] Retry behaviour is correct.
- [ ] CSP passes security review.
- [ ] No third-party scripts load on `/l`.
- [ ] Storage failure behaviour works.
- [ ] Mobile testing passes.
- [ ] Slow-network testing passes.
- [ ] Backup workflow passes.
- [ ] Full restore drill passes.
- [ ] Canary letter opens after restoration.
- [ ] Purge job works.
- [ ] Privacy page is published.
- [ ] Production environment is configured.
- [ ] No paid services are required.
- [ ] No secrets are committed.
- [ ] User approves launch.
