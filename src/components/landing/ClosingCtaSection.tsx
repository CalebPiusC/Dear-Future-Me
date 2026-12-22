import { ButtonLink } from "@/components/shared/ButtonLink";
import { SITE_CONFIG } from "@/lib/site";

export function ClosingCtaSection() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="paper-card relative overflow-hidden rounded-[32px] bg-gradient-to-br from-paper via-paper to-sage-soft/55 px-7 py-14 text-center sm:px-14 sm:py-18">
          <p className="font-serif text-lg italic text-ink-subtle">
            Dear future me,
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-3xl font-normal leading-[1.16] tracking-[-0.02em] text-charcoal sm:text-[2.6rem]">
            Preserve a small piece of today before it quietly becomes a memory.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
            No account to create. Just a quiet page when you are ready.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href={SITE_CONFIG.routes.newLetter} size="lg" variant="primary">
              {SITE_CONFIG.primaryCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
