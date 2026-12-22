import { ButtonLink } from "@/components/shared/ButtonLink";
import { SITE_CONFIG } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-24 text-center">
      <div className="paper-card w-full rounded-[28px] p-9 sm:p-12">
        <p className="font-serif text-sm italic text-ink-subtle">404</p>
        <h1 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-charcoal sm:text-4xl">
          This page could not be found.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-muted">
          The page you were looking for may have moved or does not exist.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href={SITE_CONFIG.routes.home} variant="primary" size="md">
            Return home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
