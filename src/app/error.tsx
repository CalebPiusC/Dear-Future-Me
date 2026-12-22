"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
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
    <section className="safe-px mx-auto flex w-full max-w-xl flex-col items-center py-20 text-center sm:py-28">
      <div className="grouped-surface w-full rounded-[22px] p-8 sm:p-11">
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-blush-ink">
          Something went wrong
        </p>
        <h1 className="mt-2.5 font-serif text-[1.9rem] font-normal tracking-[-0.02em] text-charcoal sm:text-[2.25rem]">
          We hit an unexpected pause.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-ink-muted">
          Please try again in a moment, or return to the homepage.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-2.5 sm:flex-row">
          <Button variant="primary" size="md" onClick={reset}>
            Try again
          </Button>
          <ButtonLink href={SITE_CONFIG.routes.home} variant="secondary" size="md">
            Return home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
