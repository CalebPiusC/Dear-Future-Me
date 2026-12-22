import type { Metadata } from "next";
import {
  AlertTriangle,
  Archive,
  EyeOff,
  Info,
  KeyRound,
  Lock,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { GroupedRow, GroupedSection } from "@/components/ui/GroupedList";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Dear Future Me approaches privacy, encryption plans, data retention, and the current M1 development status.",
};

export default function PrivacyPage() {
  return (
    <section className="safe-px mx-auto w-full max-w-2xl py-10 sm:px-8 sm:py-16">
      <div className="space-y-7">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-sage">
            Privacy
          </p>
          <h1 className="mt-2.5 font-serif text-[2.05rem] font-normal leading-[1.14] tracking-[-0.022em] text-charcoal sm:text-[2.6rem]">
            Clear notes on how your letters are handled.
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">
            Privacy guarantees should be honest, specific, and never overstated.
            Here is what is true today and what the frozen v1.0 architecture will
            enforce once implemented.
          </p>
        </div>

        <GroupedSection>
          <GroupedRow
            tone="accent"
            icon={<AlertTriangle className="h-4.5 w-4.5" strokeWidth={1.85} />}
            title="Important reminder"
            description={
              <span className="font-serif text-[1.06rem] leading-relaxed text-charcoal">
                {SITE_CONFIG.lostLinkWarning}
              </span>
            }
          />
        </GroupedSection>

        <GroupedSection title="Current status (M1)">
          <GroupedRow
            icon={<Info className="h-4 w-4" strokeWidth={1.8} />}
            title="Application foundation only"
            description="You cannot create, seal, store, or open letters yet. Because the cryptography and backend API have not been built yet, we do not claim that end-to-end encryption is active today."
          />
          <GroupedRow
            icon={<EyeOff className="h-4 w-4" strokeWidth={1.8} />}
            title="No tracking, analytics, or accounts"
            description="There are no analytics scripts, advertising pixels, session replay tools, user accounts, email addresses, or email notifications."
          />
        </GroupedSection>

        <GroupedSection title="Planned architecture (v1.0)">
          <GroupedRow
            icon={<Lock className="h-4 w-4" strokeWidth={1.8} />}
            title="Browser-side AES-256-GCM encryption"
            description="Starting in M2, your browser will generate a secret and derive independent lookup, encryption, and deletion credentials using HKDF-SHA-256 before anything leaves your device."
          />
          <GroupedRow
            icon={<KeyRound className="h-4 w-4" strokeWidth={1.8} />}
            title="No recovery if your link is lost"
            description="The server will store only hashes of lookup and deletion credentials alongside ciphertext and opening metadata. It will never receive your secret or encryption key, and there is no password reset or support lookup."
          />
          <GroupedRow
            icon={<Archive className="h-4 w-4" strokeWidth={1.8} />}
            title="Retention, deletion & backups"
            description="Once launched, live letters will expire 12 months after their opening date. Encrypted backups will be retained for no more than 30 days. Deletion removes the live record immediately. Infrastructure logs and Turnstile usage will be documented in full before launch (M8)."
          />
        </GroupedSection>

        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
          <ButtonLink href={SITE_CONFIG.routes.home} variant="secondary" size="md">
            Back to homepage
          </ButtonLink>
          <ButtonLink href={SITE_CONFIG.routes.newLetter} variant="tertiary" size="md">
            Preview writing room
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
