import { ButtonLink } from "@/components/shared/ButtonLink";
import { SITE_CONFIG } from "@/lib/site";

interface MilestoneNoticeProps {
  eyebrow: string;
  title: string;
  summary: string;
  milestoneNote: string;
  upcomingItems: string[];
  secondaryAction?: {
    label: string;
    href: string;
  };
}

export function MilestoneNotice({
  eyebrow,
  title,
  summary,
  milestoneNote,
  upcomingItems,
  secondaryAction,
}: MilestoneNoticeProps) {
  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-16 sm:py-24">
      <div className="paper-card rounded-[28px] p-7 sm:p-11">
        <span className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-sage-soft px-3.5 py-1 text-xs font-medium tracking-wide text-sage-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
          {eyebrow}
        </span>

        <h1 className="mt-6 font-serif text-3xl leading-[1.15] tracking-[-0.02em] text-charcoal sm:text-4xl">
          {title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {summary}
        </p>

        <div className="mt-7 rounded-2xl border border-blush-border bg-blush-soft/75 p-5">
          <p className="text-sm font-medium text-blush-ink">
            Not yet accepting or encrypting letters
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            {milestoneNote}
          </p>
        </div>

        <div className="mt-8 border-t border-line pt-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            What is coming here
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
            {upcomingItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage/70"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href={SITE_CONFIG.routes.home} variant="secondary" size="md">
            Back to homepage
          </ButtonLink>
          {secondaryAction ? (
            <ButtonLink href={secondaryAction.href} variant="subtle" size="md">
              {secondaryAction.label}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
