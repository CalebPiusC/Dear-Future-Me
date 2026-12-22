import { ButtonLink } from "@/components/shared/ButtonLink";
import { SITE_CONFIG } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="reveal max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-sage-border bg-sage-soft/85 px-3.5 py-1 text-xs font-medium tracking-[0.06em] uppercase text-sage-deep">
              A private digital time capsule
            </p>

            <h1 className="mt-7 font-serif text-[2.35rem] font-normal leading-[1.12] tracking-[-0.024em] text-charcoal sm:text-[3.15rem] lg:text-[3.45rem]">
              {SITE_CONFIG.headline}
            </h1>

            <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.7] text-ink-muted sm:text-lg">
              {SITE_CONFIG.supportingCopy}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <ButtonLink href={SITE_CONFIG.routes.newLetter} size="lg" variant="primary">
                <span>{SITE_CONFIG.primaryCta}</span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-4 w-4"
                >
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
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
            {/* Subtle stacked sheet behind for tactile depth */}
            <div
              aria-hidden="true"
              className="absolute -inset-x-2 top-3 bottom-[-10px] -rotate-2 rounded-[26px] border border-blush-border/80 bg-blush-soft/75"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-1 top-1.5 bottom-[-4px] rotate-1 rounded-[26px] border border-sage-border/80 bg-sage-soft/55"
            />

            <article className="paper-card stationery-lines relative rounded-[26px] p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-line/80 pb-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-subtle">
                  Letter No. 01
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blush-border bg-blush-soft px-3 py-0.5 text-[11px] font-medium text-blush-ink">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-blush-ink/80"
                  />
                  Sealed preview
                </span>
              </div>

              <p className="mt-6 font-serif text-[1.45rem] italic leading-snug text-charcoal">
                Dear future me,
              </p>

              <p className="mt-4 font-serif text-[1.0625rem] leading-[2] text-ink-muted">
                I hope you still notice quiet mornings before the day gets loud.
                Right now everything feels unfinished, and maybe that is alright.
                Keep a little patience for the person who wrote this.
              </p>

              <div className="mt-7 flex items-end justify-between border-t border-line/80 pt-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                    Opens on
                  </p>
                  <p className="mt-0.5 font-serif text-base text-charcoal">
                    A day you choose
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-blush-border bg-blush-soft text-blush-ink shadow-inner"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path
                      d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="m5 8 7 5 7-5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
