import { ArrowRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="safe-px mx-auto max-w-5xl pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="reveal max-w-2xl">
            <p className="inline-flex items-center rounded-[8px] bg-sage-soft/90 px-2.5 py-1 text-[12px] font-medium tracking-[0.02em] text-sage-deep">
              A private digital time capsule
            </p>

            <h1 className="mt-6 font-serif text-[2.2rem] font-normal leading-[1.12] tracking-[-0.024em] text-charcoal sm:text-[3.05rem] lg:text-[3.35rem]">
              {SITE_CONFIG.headline}
            </h1>

            <p className="mt-5 max-w-xl text-[1.03rem] leading-[1.68] text-ink-muted sm:text-[1.08rem]">
              {SITE_CONFIG.supportingCopy}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={SITE_CONFIG.routes.newLetter} size="lg" variant="primary">
                <span>{SITE_CONFIG.primaryCta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </ButtonLink>

              <ButtonLink href="#how-it-works" size="lg" variant="secondary">
                How it works
              </ButtonLink>
            </div>
          </div>

          <div
            aria-label="Example preview of a letter written to a future self"
            className="reveal reveal-delay-2 relative mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Subtle stacked sheets behind for tactile depth */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-2 top-3 bottom-[-10px] -rotate-2 rounded-[22px] border border-blush-border/80 bg-blush-soft/75"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-1 top-1.5 bottom-[-4px] rotate-1 rounded-[22px] border border-sage-border/80 bg-sage-soft/55"
            />

            <article className="paper-card stationery-lines relative rounded-[22px] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3.5">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-subtle">
                  Letter No. 01
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-[7px] bg-blush-soft px-2.5 py-0.5 text-[11px] font-medium text-blush-ink">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-blush-ink/80"
                  />
                  Sealed preview
                </span>
              </div>

              <p className="mt-6 font-serif text-[1.4rem] italic leading-snug text-charcoal">
                Dear future me,
              </p>

              <p className="mt-3.5 font-serif text-[1.03rem] leading-[2] text-ink-muted">
                I hope you still notice quiet mornings before the day gets loud.
                Right now everything feels unfinished, and maybe that is alright.
                Keep a little patience for the person who wrote this.
              </p>

              <div className="mt-6 flex items-end justify-between border-t border-[var(--hairline)] pt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-ink-subtle">
                    Opens on
                  </p>
                  <p className="mt-0.5 font-serif text-[15.5px] text-charcoal">
                    A day you choose
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-blush-border bg-blush-soft text-blush-ink"
                >
                  <Mail className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
