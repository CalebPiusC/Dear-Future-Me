import { HOW_IT_WORKS_STEPS } from "@/lib/site";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-8 border-y border-line/80 bg-cream/55 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
            How it works
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.18] tracking-[-0.02em] text-charcoal sm:text-[2.35rem]">
            Three quiet steps between today and someday.
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3 md:gap-7">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <li
              key={step.number}
              className="paper-card flex flex-col rounded-[24px] p-7 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-sm italic text-ink-subtle">
                  Step {step.number}
                </span>
                <span
                  aria-hidden="true"
                  className={
                    index === 1
                      ? "h-2.5 w-2.5 rounded-full bg-blush-border ring-4 ring-blush-soft"
                      : "h-2.5 w-2.5 rounded-full bg-sage-border ring-4 ring-sage-soft"
                  }
                />
              </div>

              <h3 className="mt-6 font-serif text-2xl font-normal tracking-[-0.015em] text-charcoal">
                {step.title}
              </h3>

              <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-charcoal/90">
                {step.description}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
