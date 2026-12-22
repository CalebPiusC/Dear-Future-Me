import type { Metadata } from "next";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Dear Future Me approaches privacy, encryption plans, data retention, and the current M1 development status.",
};

const PRIVACY_SECTIONS = [
  {
    title: "Current development status",
    body: [
      "Dear Future Me is currently in its application foundation stage (M1). You cannot create, seal, store, or open letters yet.",
      "Because the cryptography and backend API have not been built yet, we do not claim that end-to-end encryption is active today. Browser-side AES-256-GCM encryption will be implemented and independently tested in milestone M2.",
    ],
  },
  {
    title: "No tracking, no analytics, no accounts",
    body: [
      "This application includes no analytics, no advertising scripts, no session replay, and no unnecessary third-party tracking scripts.",
      "There are no user accounts, no email addresses, and no email notifications in v1.0.",
    ],
  },
  {
    title: "Planned encryption & private links",
    body: [
      "When sealing is implemented, your browser will generate a secret and derive independent lookup, encryption, and deletion credentials using HKDF-SHA-256. Letters will be encrypted in your browser with AES-256-GCM before anything is sent to the server.",
      "Only hashes of the lookup and deletion credentials will be stored on the server, alongside the ciphertext and opening metadata. The server will never receive your secret or encryption key, and ciphertext will never be returned before the opening instant.",
    ],
  },
  {
    title: "No recovery if your link is lost",
    body: [
      SITE_CONFIG.lostLinkWarning,
      "Because there are no accounts and the server never holds your encryption key, there is no password reset, no support lookup, and no recovery process.",
    ],
  },
  {
    title: "Retention, deletion & backups (frozen v1.0 rules)",
    body: [
      "Once launched, live letters will expire 12 months after their opening date. Encrypted database backups will be retained for no more than 30 days.",
      "Using a letter's separate deletion credential will remove the live record immediately. As with any hosting platform, basic infrastructure request logs and Turnstile bot protection on letter creation will be documented in full before public launch (M8).",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
        Privacy
      </p>
      <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.14] tracking-[-0.022em] text-charcoal sm:text-[2.75rem]">
        Clear notes on how your letters are handled.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
        Privacy guarantees should be honest, specific, and never overstated. Here
        is what is true today and what the frozen v1.0 architecture will enforce
        once implemented.
      </p>

      <aside className="mt-8 rounded-2xl border border-blush-border bg-blush-soft/80 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blush-ink">
          Important reminder
        </p>
        <p className="mt-1.5 font-serif text-lg leading-relaxed text-charcoal">
          {SITE_CONFIG.lostLinkWarning}
        </p>
      </aside>

      <div className="mt-10 space-y-6">
        {PRIVACY_SECTIONS.map((section) => (
          <article
            key={section.title}
            className="paper-card rounded-[24px] p-7 sm:p-8"
          >
            <h2 className="font-serif text-2xl font-normal tracking-[-0.015em] text-charcoal">
              {section.title}
            </h2>
            <div className="mt-3.5 space-y-3 text-[15px] leading-relaxed text-ink-muted">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
        <ButtonLink href={SITE_CONFIG.routes.home} variant="secondary" size="md">
          Back to homepage
        </ButtonLink>
        <ButtonLink href={SITE_CONFIG.routes.newLetter} variant="subtle" size="md">
          Go to writing room
        </ButtonLink>
      </div>
    </section>
  );
}
