import Link from "next/link";
import { AlertTriangle, BellOff, KeyRound, Sparkles, UserX } from "lucide-react";
import { GroupedRow, GroupedSection } from "@/components/ui/GroupedList";
import { PRIVACY_PROMISES, SITE_CONFIG } from "@/lib/site";

const PROMISE_ICONS = [UserX, Sparkles, BellOff, KeyRound];

export function PrivacyReassuranceSection() {
  return (
    <section className="py-16 sm:py-22">
      <div className="safe-px mx-auto max-w-5xl sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-sage">
              Quiet by design
            </p>
            <h2 className="mt-2.5 font-serif text-[1.9rem] font-normal leading-[1.18] tracking-[-0.02em] text-charcoal sm:text-[2.25rem]">
              Built to be kept, not harvested.
            </h2>
            <p className="mt-3.5 max-w-md text-[15.5px] leading-relaxed text-ink-muted">
              A letter to your future self belongs only to you. We are keeping the
              service intentionally small, with no accounts, no analytics, and no
              unnecessary tracking.
            </p>
            <Link
              href={SITE_CONFIG.routes.privacy}
              className="pressable mt-5 inline-flex items-center gap-1 rounded-[8px] py-1 text-[14.5px] font-medium text-sage hover:text-sage-deep"
            >
              Read our privacy notes
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="space-y-5">
            <GroupedSection title="Privacy commitments">
              {PRIVACY_PROMISES.map((item, idx) => {
                const Icon = PROMISE_ICONS[idx];
                return (
                  <GroupedRow
                    key={item.title}
                    icon={<Icon className="h-4 w-4" strokeWidth={1.8} />}
                    title={item.title}
                    description={item.description}
                  />
                );
              })}
            </GroupedSection>

            <GroupedSection>
              <GroupedRow
                tone="accent"
                icon={<AlertTriangle className="h-4 w-4" strokeWidth={1.85} />}
                title="Important"
                description={
                  <span className="font-serif text-[1.06rem] leading-relaxed text-charcoal">
                    {SITE_CONFIG.lostLinkWarning}
                  </span>
                }
              />
            </GroupedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
