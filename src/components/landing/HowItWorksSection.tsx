import { CalendarClock, MailOpen, PenLine } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/lib/site";

const STEP_ICONS = [PenLine, CalendarClock, MailOpen];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 border-y border-[var(--hairline)] bg-cream/55 py-16 sm:py-22"
    >
      <div className="safe-px mx-auto max-w-5xl sm:px-8">
        <div className="max-w-xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-sage">
            How it works
          </p>
          <h2 className="mt-2.5 font-serif text-[1.9rem] font-normal leading-[1.18] tracking-[-0.02em] text-charcoal sm:text-[2.25rem]">
            Three quiet steps between today and someday.
          </h2>
        </div>

        <ol className="grouped-surface mt-10 grid overflow-hidden rounded-[20px] md:grid-cols-3 md:divide-x md:divide-[var(--hairline)]">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <li
                key={step.number}
                className="flex flex-col border-b border-[var(--hairline)] p-6 last:border-b-0 sm:p-7 md:border-b-0"
              >
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className={
                      index === 1
                        ? "flex h-9 w-9 items-center justify-center rounded-[10px] bg-blush-soft text-blush-ink"
                        : "flex h-9 w-9 items-center justify-center rounded-[10px] bg-sage-soft text-sage-deep"
                    }
                  >
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </span>
                  <span className="font-serif text-[13px] italic text-ink-subtle tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-[1.45rem] font-normal tracking-[-0.015em] text-charcoal">
                  {step.title}
                </h3>

                <p className="mt-1.5 text-[15px] font-medium leading-relaxed text-charcoal/90">
                  {step.description}
                </p>

                <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">
                  {step.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
