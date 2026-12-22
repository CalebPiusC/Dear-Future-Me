import { AlertCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { GroupedRow, GroupedSection } from "@/components/ui/GroupedList";
import { SITE_CONFIG } from "@/lib/site";

interface MilestoneNoticeProps {
  eyebrow: string;
  title: string;
  summary: string;
  milestoneNote: string;
  upcomingItems: Array<{ title: string; description: string }>;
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
    <section className="safe-px mx-auto w-full max-w-2xl py-10 sm:px-8 sm:py-16">
      <div className="space-y-7">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-sage-soft px-2.5 py-1 text-[12px] font-medium text-sage-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
            {eyebrow}
          </span>

          <h1 className="mt-4 font-serif text-[2rem] font-normal leading-[1.14] tracking-[-0.02em] text-charcoal sm:text-[2.5rem]">
            {title}
          </h1>

          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-muted">
            {summary}
          </p>
        </div>

        <GroupedSection>
          <GroupedRow
            tone="accent"
            icon={<AlertCircle className="h-4.5 w-4.5" strokeWidth={1.9} />}
            title="Not yet accepting or encrypting letters"
            description={milestoneNote}
          />
        </GroupedSection>

        <GroupedSection title="Planned for upcoming milestones">
          {upcomingItems.map((item) => (
            <GroupedRow
              key={item.title}
              title={item.title}
              description={item.description}
            />
          ))}
        </GroupedSection>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <ButtonLink href={SITE_CONFIG.routes.home} variant="secondary" size="md">
            Back to homepage
          </ButtonLink>
          {secondaryAction ? (
            <ButtonLink href={secondaryAction.href} variant="tertiary" size="md">
              {secondaryAction.label}
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
