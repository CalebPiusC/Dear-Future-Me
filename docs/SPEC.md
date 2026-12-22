# Dear Future Me v1.0 — Frozen Specification

**Specification:** v1.0  
**Date:** 22 December 2026  
**Project status:** Ready for implementation  
**Initial deployment:** Vercel Hobby  
**Database:** Neon Postgres  
**Primary experience:** Mobile-first web application / optional PWA  
**Budget:** ₦0  

> **Source of truth.** This document is the frozen v1.0 blueprint for Dear Future Me. No milestone should silently change product scope, and no implementation should weaken the security model for convenience (see §13, Project Execution Rules).

---

## 1. Project Overview

### 1.1 What we're building

Dear Future Me is a private digital time capsule.

It allows someone to write a letter to their future self, seal it, choose a date when it becomes available, and return later to read what they wrote.

The experience should feel personal, emotional, nostalgic and meaningful.

It is **not**:
- An AI writing assistant.
- A social network.
- A traditional journaling application.
- An email scheduling service.
- A productivity dashboard.

The product should make one simple experience memorable: **preserving who you are today for the person you will become tomorrow.**

### 1.2 Core product promise

A person should be able to:

1. Write an honest letter to their future self.
2. Seal it securely.
3. Choose when it becomes available.
4. Keep a private link.
5. Return on the chosen date.
6. Open and read their letter.

### 1.3 Product principles

Every implementation decision should respect these principles:

- Privacy before convenience.
- Simplicity before feature quantity.
- No AI-generated personal letters.
- No accounts or registration in v1.
- No unnecessary collection of personal information.
- No paid services.
- No email notifications.
- No payment system.
- No premature monetisation.
- Works well on affordable Android phones.
- Works on slow or unreliable internet.
- The private link is the user's recovery credential.
- The server controls when a letter becomes available.

---

## 2. Technology Stack

| Area | Technology | Purpose |
|---|---|---|
| Frontend | Next.js App Router | Website and application |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Responsive interface |
| Database | Neon Postgres | Encrypted letter storage |
| Database driver | Neon serverless driver | Database access |
| Validation | Zod | API and input validation |
| Encryption | Web Crypto API | Browser-side encryption |
| Hosting | Vercel Hobby | Deployment |
| Bot protection | Cloudflare Turnstile | Protect letter creation |
| Backup | GitHub Actions | Scheduled backups |
| Backup encryption | age | Encrypt database backups |
| Testing | Vitest / suitable integration tooling | Automated tests |
| Version control | GitHub | Source control and collaboration |

### Important implementation constraints

- Use Node.js runtime for database API routes.
- Do not introduce unnecessary paid dependencies.
- Do not add an AI provider.
- Do not introduce an authentication provider.
- Do not send plaintext letters to the server.
- Do not place private credentials in source code.
- Do not commit environment files or backup secrets.
- Do not introduce third-party scripts on the private letter page.

---

## 3. Application Structure

The application will have four primary routes.

### 3.1 Homepage — `/`

Purpose: Introduce the product and guide visitors into writing.

Sections:

1. Navigation and branding.
2. Hero section.
3. Short explanation of the experience.
4. How it works.
5. Emotional product message.
6. Start writing call to action.
7. Letters saved on this device, when available.
8. Privacy reassurance.
9. Footer.

Primary CTA:

**Write a letter to your future self.**

The homepage should not look like a conventional SaaS landing page.

### 3.2 Writing experience — `/new`

Purpose: Allow users to create and seal letters.

Contains:

1. Letter editor.
2. Optional writing prompts.
3. Local draft autosave.
4. Word count.
5. Read-before-seal decision.
6. Date selection.
7. Timezone selection.
8. Encryption and sealing.
9. Private-link confirmation.

The complete writing and sealing process should feel like one continuous experience.

### 3.3 Private letter page — `/l`

Purpose: Handle the private link, countdown and eventual opening.

States:

- Invalid link.
- Letter not found.
- Waiting for opening date.
- Letter ready to open.
- Letter opened.
- Letter expired or unavailable.
- Connection error.

The page must not reveal ciphertext before the opening date.

The letter must be decrypted in the browser.

### 3.4 Privacy page — `/privacy`

Purpose: Explain how letters, links, encryption, deletion and backups work.

Must explain:

- Browser-side encryption.
- Private-link security.
- Lost-link consequences.
- Metadata that the service can see.
- Turnstile usage.
- Platform infrastructure logs.
- Letter retention.
- Deletion and backup retention.
- No account recovery.
- No email delivery.
- No guarantee of permanent availability.

---

## 4. Complete User Journey

### Stage 1: Discover

A visitor arrives at the homepage.

They understand:
- What Dear Future Me does.
- Why someone might use it.
- How the process works.
- That the letter is private.
- That they will need to preserve their private link.

They select **Write a letter**.

### Stage 2: Write

The user sees:

- A welcoming writing interface.
- A letter-writing area.
- Optional prompts.
- A suggested opening: "Dear future me,"
- A word counter.
- A draft-saving indicator.

The user can write freely.

There is no forced minimum length.

The maximum is 8,000 characters.

Drafts remain on the device and expire after 30 days.

### Stage 3: Review

The user chooses:

- Read it once more.
- Seal it now.

The user can still edit the letter before sealing.

### Stage 4: Choose a date

Options:

- January 1, 2027.
- Six months from today.
- December 31, 2027.
- Custom date.

The user can select a timezone.

The date must satisfy the server's validation rules.

The application calculates the opening instant using the frozen timezone and DST rules.

### Stage 5: Seal

The browser:

1. Generates the secret.
2. Derives the independent lookup, encryption and deletion credentials.
3. Encrypts the letter.
4. Sends only the required encrypted data and derived credentials to the API.
5. Waits for the server confirmation.
6. Verifies the saved letter through the status endpoint.
7. Clears the local draft after successful confirmation.

The user must not be shown a successful seal screen until the server confirms the letter exists.

### Stage 6: Save the private link

The application displays the private link.

The user is instructed to copy and preserve it.

The warning must be prominent:

"If you lose your private link, your letter can never be opened, not by you and not by us. There is no reset and no recovery."

The private link must never be included in a public share card.

### Stage 7: Wait

The countdown page displays:

"Dear future me,"

"Your past self left something for you."

It includes:
- Countdown.
- Opening date.
- Timezone information.
- A reminder that the letter opens at the same instant everywhere.

The countdown uses server time.

### Stage 8: Open

When the opening instant arrives:

"It's time. Your past self has something to tell you."

The user selects **Open my letter**.

The server confirms that the letter is due and returns the encrypted payload.

The browser decrypts it and displays the letter.

The user can download a copy.

### Stage 9: After opening

The letter remains available until its retention period expires.

The user can delete it using the separate deletion credential.

The user can also create another letter independently.

---

## 5. Development Milestones

The project will be divided into nine milestones.

Each milestone has a defined owner, expected output and completion criteria.

### M0 — Project Setup and Infrastructure

**Owner:** User  
**Support:** ChatGPT  
**Priority:** Critical  
**Size:** Small

#### Tasks

- Create the main GitHub repository.
- Configure branch protection.
- Establish repository conventions.
- Create the Vercel project.
- Create the Neon project.
- Check available Neon regions.
- Test latency from Lagos.
- Configure Cloudflare Turnstile.
- Create the private backup repository.
- Generate age backup keys.
- Enable two-factor authentication on relevant accounts.
- Establish environment-variable conventions.

#### Deliverables

- Working GitHub repository.
- Working Vercel project.
- Neon database project.
- Turnstile site and secret keys.
- Private backup repository.
- Secure backup-key arrangement.
- Initial project documentation.

#### Completion criteria

All infrastructure accounts are ready without requiring a paid subscription or payment card.

### M1 — Application Foundation and Design System

**Owner:** Claude / Arena  
**Support:** ChatGPT

#### Tasks

**Repository foundation**
- Create Next.js application.
- Configure TypeScript.
- Configure Tailwind CSS.
- Establish application directory structure.
- Configure linting and formatting.
- Configure CI checks.
- Add environment validation.

**Design system**
- Establish colour tokens.
- Establish typography.
- Define spacing.
- Define buttons.
- Define cards.
- Define input styles.
- Define modal and notification styles.
- Define responsive breakpoints.

**Application foundation**
- Create route structure.
- Create shared components.
- Create error states.
- Create loading states.
- Configure metadata.
- Configure security headers.
- Test CSP feasibility.

#### Deliverables

- Running application.
- Reusable design system.
- Shared layout.
- Initial route structure.
- CI pipeline.
- Security-header configuration.

#### Completion criteria

The application builds successfully, passes type checking and linting, and has a working security-header approach.

### M2 — Cryptography and Date Engine

**Owner:** Claude  
**Security review:** ChatGPT

This milestone is critical because the entire privacy model depends on it.

#### Tasks

**Cryptography**
- Generate secret S using Web Crypto.
- Implement base64url encoding.
- Implement HKDF-SHA-256.
- Derive lookup credential.
- Derive encryption key.
- Derive deletion credential.
- Implement AES-256-GCM encryption.
- Implement AES-256-GCM decryption.
- Implement payload encoding.
- Implement payload validation.
- Implement wrong-key and tampering detection.

**Date engine**
- Implement timezone selection.
- Implement local-date conversion.
- Implement DST gap handling.
- Implement repeated-midnight handling.
- Implement six-month calendar addition.
- Implement server-time offset calculation.
- Implement countdown calculations.
- Implement date-range validation.

**Testing**
- Pin the supplied cryptographic test vector.
- Test in browser and Node.
- Test supported timezone matrix.
- Test invalid date inputs.
- Test wrong encryption keys.
- Test modified ciphertext.
- Test modified authentication data.
- Test low-end Android devices.

#### Deliverables

- Crypto module.
- Date and timezone module.
- Unit tests.
- Browser compatibility results.
- Security review notes.

#### Completion criteria

All cryptographic and date acceptance criteria in the frozen blueprint pass.

No weaker cryptographic fallback is allowed.

### M3 — Database and Backend API

**Owner:** ChatGPT  
**Implementation:** ChatGPT  
**Frontend integration:** Claude

#### Tasks

**Database**
- Create letters table.
- Create counters table.
- Create indexes.
- Configure application database role.
- Configure read-only backup role.
- Add database migrations.
- Validate constraints.

**API implementation**

Implement:

- `POST /api/letters`
- `POST /api/letters/status`
- `POST /api/letters/open`
- `POST /api/letters/delete`
- `GET /api/stats`
- `GET /api/cron/purge`

**Security**
- Validate request bodies.
- Enforce request-size limits.
- Validate origins.
- Apply server-side date validation.
- Implement safe retry behaviour.
- Implement lookup hashing.
- Implement deletion-token hashing.
- Implement timing-safe credential comparison.
- Prevent early ciphertext retrieval.
- Add `Cache-Control: no-store`.
- Ensure sensitive values are not logged.

**Abuse protection**
- Integrate Turnstile verification.
- Implement daily creation cap.
- Implement available rate-limiting rules.
- Handle capacity errors.
- Handle database failures.

#### Deliverables

- Database migrations.
- Working API.
- API tests.
- Integration tests.
- API documentation.
- Environment-variable documentation.

#### Completion criteria

- A letter can be sealed.
- A letter can be found using its lookup credential.
- A letter cannot be opened early.
- A letter can be deleted only with its deletion credential.
- Identical retries are safe.
- Conflicting retries return 409.
- All sensitive API responses are non-cacheable.

### M4 — Main Frontend Experience

**Owner:** Claude / Arena  
**Backend support:** ChatGPT

#### Tasks

**Homepage**
- Build landing page.
- Add navigation.
- Add hero section.
- Add how-it-works section.
- Add privacy explanation.
- Add CTA sections.
- Add responsive footer.

**Writing interface**
- Build editor.
- Add optional prompts.
- Add character and word count.
- Implement draft autosave.
- Implement 30-day draft expiry.
- Implement storage-unavailable state.
- Implement corrupted-draft recovery.
- Implement multiple-tab handling.

**Review**
- Build read-before-seal choice.
- Support editing before sealing.

**Date selection**
- Build preset date options.
- Build custom date selector.
- Build timezone selector.
- Display opening date and time.
- Display validation errors.
- Handle server-time differences.

**Sealing**
- Integrate crypto module.
- Integrate Turnstile.
- Integrate creation endpoint.
- Implement safe retry behaviour.
- Verify successful sealing through status endpoint.
- Display private-link confirmation.
- Clear draft only after confirmed success.

#### Deliverables

- Homepage.
- Writing flow.
- Date-selection flow.
- Sealing flow.
- Private-link confirmation screen.

#### Completion criteria

A new visitor can complete the entire writing and sealing process on mobile and desktop.

### M5 — Private Link, Countdown and Letter Opening

**Owner:** Claude / Arena  
**Backend support:** ChatGPT

#### Tasks

**Private-link handling**
- Parse fragment.
- Validate secret format.
- Derive required credentials.
- Move secret to session storage.
- Clear fragment from address bar where possible.
- Handle unavailable session storage.
- Handle invalid links.

**Countdown**
- Fetch letter status.
- Display countdown.
- Use server-time offset.
- Handle early-open attempts.
- Retry when the opening instant arrives.
- Handle unavailable database and network errors.

**Letter opening**
- Request encrypted payload.
- Confirm opening eligibility.
- Decrypt locally.
- Display letter.
- Display original writing date.
- Display opening date.
- Add download-copy functionality.

**Deletion**
- Add deletion confirmation.
- Derive deletion credential.
- Call deletion endpoint.
- Remove local entry after successful deletion.
- Handle unavailable or already-deleted letters.

#### Deliverables

- Private-link page.
- Countdown experience.
- Letter-opening interface.
- Delete functionality.
- Error and recovery states.

#### Completion criteria

Users can securely access, wait for and open their letters.

No ciphertext is exposed before the opening date.

### M6 — Local Letter List, Share Cards and PWA

**Owner:** Claude / Arena  
**Support:** ChatGPT

#### Tasks

**Local letter list**
- Store private-link secret locally.
- Store opening metadata.
- Display letters on the same device.
- Validate stored entries.
- Handle unavailable letters.
- Support local removal.
- Handle storage clearing.
- Handle multiple tabs.

**Share cards**
- Create share-card templates.
- Display Dear Future Me branding.
- Include opening year only.
- Exclude private link.
- Exclude letter contents.
- Exclude exact opening date.
- Support image download.
- Support native sharing of the card.

**PWA**
- Add manifest.
- Add install support.
- Add minimal service worker.
- Cache only application shell.
- Never cache private API responses.
- Provide offline messaging.

#### Deliverables

- Device-specific letter list.
- Share-card generator.
- PWA installation support.

#### Completion criteria

The convenience features work without becoming required for letter recovery.

Private links remain usable independently of local storage.

### M7 — Security, Reliability and Device Testing

**Owner:** ChatGPT and Claude  
**Testing:** User

This milestone is a launch blocker.

#### Security testing

- Review crypto implementation.
- Review key derivation.
- Review secret handling.
- Review CSP.
- Review API validation.
- Review origin checks.
- Review rate limits.
- Review Turnstile verification.
- Review database permissions.
- Review sensitive logging.
- Review caching.
- Review service-worker behaviour.
- Test deletion-token separation.
- Test early-opening protection.

#### Abuse testing

- Repeated creation requests.
- Invalid credentials.
- Oversized payloads.
- Malformed JSON.
- Repeated status requests.
- Repeated deletion requests.
- Turnstile failures.
- Daily creation-cap exhaustion.
- Database capacity exhaustion.

#### Device testing

Test:

- Affordable Android phones.
- Android Chrome.
- iOS Safari.
- iOS Safari private browsing.
- Desktop Chrome.
- Desktop Firefox.
- Slow network.
- Interrupted requests.
- Storage unavailable.
- Cleared browser data.
- Multiple browser tabs.

#### Backup testing

- Run scheduled backup.
- Verify encrypted output.
- Verify dump integrity.
- Test restoration.
- Open canary letter.
- Verify restored letter decryption.
- Verify row counts.
- Verify purge process.

#### Deliverables

- Security review.
- Test report.
- Device compatibility report.
- Backup and restoration report.
- Resolved critical issues.

#### Completion criteria

All launch-blocking acceptance criteria pass.

### M8 — Privacy, Deployment and Launch

**Owner:** ChatGPT and Claude  
**Final approval:** User

#### Tasks

**Privacy and documentation**
- Complete privacy page.
- Complete terms and usage explanation.
- Document data retention.
- Document backup retention.
- Explain Turnstile.
- Explain private-link recovery.
- Explain infrastructure limitations.
- Explain deletion behaviour.

**Production configuration**
- Configure production environment variables.
- Configure production database.
- Configure Turnstile hostname.
- Configure Vercel deployment.
- Configure purge schedule.
- Configure backup workflow.
- Verify production security headers.
- Verify production API behaviour.

**Launch checks**
- Run full test suite.
- Run production smoke tests.
- Verify HTTPS.
- Verify mobile responsiveness.
- Verify all main user journeys.
- Verify the canary letter.
- Confirm no paid services are enabled.
- Confirm no secrets are committed.
- Confirm the backup restoration drill passed.

#### Deliverables

- Production application.
- Published privacy page.
- Operational backup system.
- Launch checklist.
- Final release notes.

#### Completion criteria

The user approves the production release.

---

## 6. Responsibility Breakdown

### ChatGPT — Backend, Architecture and Security

Primary responsibilities:

- Backend architecture.
- Database design.
- Database migrations.
- API implementation.
- API validation.
- Security review.
- Encryption review.
- Server-side date enforcement.
- Turnstile verification.
- Rate limiting.
- Retention and purge logic.
- Backup workflow.
- Restoration procedures.
- Backend tests.
- Integration testing.
- Production configuration review.

ChatGPT should not independently redesign the frontend or introduce new product features.

### Claude / Arena — Frontend and Application Integration

Primary responsibilities:

- Frontend architecture.
- Design system.
- Landing page.
- Writing interface.
- Date-selection interface.
- Countdown page.
- Letter-opening interface.
- Private-link experience.
- Local storage.
- Share cards.
- PWA.
- Responsive design.
- Accessibility.
- Frontend tests.
- Backend integration.

Claude must follow the frozen specification and use the supplied visual references.

### User — Product Owner and Final Approval

Responsibilities:

- Maintain the project repositories.
- Manage infrastructure accounts.
- Protect credentials.
- Approve significant changes.
- Test on real devices.
- Verify product experience.
- Participate in restore drills.
- Approve launch.

No AI agent should push directly to `main`.

All changes should be reviewed and merged through pull requests.

---

## 7. Repository Organisation

Suggested structure:

```text
dear-future-me/
│
├── app/
│   ├── page.tsx
│   ├── new/
│   │   └── page.tsx
│   ├── l/
│   │   └── page.tsx
│   ├── privacy/
│   │   │   └── page.tsx
│   │
│   └── api/
│       ├── letters/
│       │   ├── route.ts
│       │   ├── status/
│       │   │   └── route.ts
│       │   ├── open/
│       │   │   │   └── route.ts
│       │   └── delete/
│       │       └── route.ts
│       ├── stats/
│       │   └── route.ts
│       └── cron/
│           └── purge/
│               └── route.ts
│
├── components/
│   ├── layout/
│   ├── landing/
│   ├── editor/
│   ├── sealing/
│   ├── countdown/
│   ├── letter/
│   └── shared/
│
├── lib/
│   ├── crypto/
│   ├── dates/
│   ├── database/
│   ├── validation/
│   ├── security/
│   └── storage/
│
├── migrations/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── security/
│
├── public/
│   ├── icons/
│   └── images/
│
├── docs/
│   ├── architecture.md
│   ├── security.md
│   ├── api.md
│   ├── privacy.md
│   └── backup-runbook.md
│   └── launch-checklist.md
│
├── .github/
│   └── workflows/
│
├── .env.example
├── package.json
└── tsconfig.json
```

The final structure can be adjusted to match Next.js conventions without changing the architecture.

The backup repository must remain separate from the application repository.

---

## 8. Design and Experience Requirements

The supplied design images are the primary visual references.

### Visual identity

- Warm ivory and cream backgrounds.
- Editorial serif headlines.
- Clean sans-serif interface typography.
- Soft pastel green.
- Pale pink accents.
- Rounded cards.
- Pill-shaped buttons.
- Subtle shadows.
- Generous whitespace.
- Paper and envelope details.
- Small nostalgic decorative elements.

The experience should feel mature, personal and premium.

Avoid:

- Generic SaaS dashboards.
- Corporate blue interfaces.
- Neon colours.
- Excessive gradients.
- Childish illustrations.
- Cluttered layouts.
- Unnecessary animations.

### Interaction principles

- Mobile-first.
- Responsive on desktop.
- Lightweight.
- Accessible.
- Respect reduced-motion settings.
- Clear feedback after every important action.
- Never make users wonder whether their letter was saved.
- Never make the private-link warning easy to miss.

---

## 9. Security and Privacy Requirements

These requirements apply across the entire project.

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

---

## 10. Testing Strategy

Testing is not reserved for the final milestone.

Every milestone should include relevant tests.

| Test category | Required checks |
|---|---|
| Unit tests | Crypto, date calculations, validation |
| Integration tests | API and database operations |
| Security tests | Credential separation, early access, CSP |
| Storage tests | Drafts, corruption, unavailable storage |
| Reliability tests | Retries, interrupted requests, database failures |
| Device tests | Android, iOS and desktop |
| Accessibility | Keyboard, contrast, labels, reduced motion |
| Performance | Low-end devices and throttled connections |
| Operations | Backups, restoration and purge |

A milestone is not complete simply because the interface looks correct.

---

## 11. Launch Requirements

The following must all be true before launch:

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

---

## 12. Post-MVP Possibilities

These are not part of v1.

They should not delay the initial launch.

Potential future improvements:

- Optional calendar reminders.
- More sophisticated letter presentation.
- Additional share-card designs.
- Better local letter organisation.
- Multiple draft slots.
- Custom themes.
- Additional language support.
- More robust backup automation.
- Alternative hosting providers.
- Custom domain.

Any future commercial model must first address hosting terms, operating costs, privacy and the implications of monetisation.

No feature should be added simply because it is technically possible.

---

## 13. Project Execution Rules

1. The frozen v1.0 blueprint is the source of truth.
2. No milestone should silently change the product scope.
3. No implementation should weaken the security model for convenience.
4. Every milestone must have test evidence.
5. Every database change must have a migration.
6. Every API change must update the API documentation.
7. Changes to cryptographic derivation or payload formats require a version update.
8. No direct pushes to `main`.
9. No AI co-author attribution in commits or pull requests.
10. No unnecessary paid services.
11. No implementation of post-MVP features without approval.
12. Security and privacy requirements override visual or convenience preferences.

---

## 14. Definition of Done

Dear Future Me v1.0 is complete when a new visitor can:

- Visit the homepage.
- Understand the product.
- Write a personal letter.
- Save an unfinished draft locally.
- Choose a future opening date.
- Encrypt and seal the letter.
- Preserve a private recovery link.
- Return to see the countdown.
- Open the letter when it becomes available.
- Read and download it.
- Delete it using the separate deletion credential.

And when the system can:

- Keep letter contents encrypted in the database.
- Enforce opening dates using server time.
- Prevent unauthorised access.
- Handle storage and network failures.
- Retain and purge letters correctly.
- Produce encrypted backups.
- Restore a database and successfully open a previously sealed canary letter.

**The goal is not to build the biggest time-capsule platform. The goal is to build one small, dependable experience that people can trust with something personal.**

---

# FINAL PROJECT STATUS

**Product decisions:** Frozen  
**Architecture:** Frozen v1.0  
**Implementation:** Not started  
**Launch:** Blocked until all acceptance criteria pass  
**Budget:** ₦0 target  
**Next milestone:** M0 — Project Setup and Infrastructure
