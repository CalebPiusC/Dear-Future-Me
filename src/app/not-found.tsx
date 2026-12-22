import { ButtonLink } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="safe-px mx-auto flex w-full max-w-xl flex-col items-center py-20 text-center sm:py-28">
      <div className="grouped-surface w-full rounded-[22px] p-8 sm:p-11">
        <p className="font-serif text-sm italic text-ink-subtle">404</p>
        <h1 className="mt-2.5 font-serif text-[1.9rem] font-normal tracking-[-0.02em] text-charcoal sm:text-[2.25rem]">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-ink-muted">
          The page you were looking for may have moved or does not exist.
        </p>
        <div className="mt-7 flex justify-center">
          <ButtonLink href={SITE_CONFIG.routes.home} variant="primary" size="md">
            Return home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
