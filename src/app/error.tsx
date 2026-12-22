"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { SITE_CONFIG } from "@/lib/site";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log only non-sensitive error metadata; never log letter content or secrets.
    console.error("Application error boundary triggered", {
      digest: error.digest,
    });
  }, [error.digest]);

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col items-center px-6 py-24 text-center">
      <div className="paper-card w-full rounded-[28px] p-9 sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blush-ink">
          Something went wrong
        </p>
        <h1 className="mt-3 font-serif text-3xl font-normal tracking-[-0.02em] text-charcoal sm:text-4xl">
          We hit an unexpected pause.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-muted">
          Please try again in a moment, or return to the homepage.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-sage px-6 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-sage-deep"
          >
            Try again
          </button>
          <ButtonLink href={SITE_CONFIG.routes.home} variant="secondary" size="md">
            Return home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
