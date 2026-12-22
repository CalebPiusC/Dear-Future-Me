import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site";

export function ClosingCtaSection() {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="safe-px mx-auto max-w-5xl sm:px-8">
        <div className="grouped-surface relative overflow-hidden rounded-[24px] bg-gradient-to-br from-paper via-paper to-sage-soft/55 px-6 py-12 text-center sm:px-14 sm:py-16">
          <p className="font-serif text-[1.1rem] italic text-ink-subtle">
            Dear future me,
          </p>
          <h2 className="mx-auto mt-2.5 max-w-2xl font-serif text-[1.9rem] font-normal leading-[1.16] tracking-[-0.02em] text-charcoal sm:text-[2.45rem]">
            Preserve a small piece of today before it quietly becomes a memory.
          </h2>
          <p className="mx-auto mt-3.5 max-w-lg text-[15.5px] leading-relaxed text-ink-muted">
            No account to create. Just a quiet page when you are ready.
          </p>
          <div className="mt-7 flex justify-center">
            <ButtonLink href={SITE_CONFIG.routes.newLetter} size="lg" variant="primary">
              <span>{SITE_CONFIG.primaryCta}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
