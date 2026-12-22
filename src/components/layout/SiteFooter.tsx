import Link from "next/link";
import { WaxSealMark } from "@/components/shared/WaxSealMark";
import { SITE_CONFIG } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/80 bg-cream/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="max-w-sm">
          <Link
            href={SITE_CONFIG.routes.home}
            className="inline-flex items-center gap-2.5 text-charcoal"
          >
            <WaxSealMark className="h-6 w-6" />
            <span className="font-serif text-lg font-medium tracking-[-0.015em]">
              {SITE_CONFIG.name}
            </span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {SITE_CONFIG.supportingCopy}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted"
        >
          <Link
            href={SITE_CONFIG.routes.home}
            className="transition-colors hover:text-charcoal"
          >
            Home
          </Link>
          <Link
            href={SITE_CONFIG.routes.newLetter}
            className="transition-colors hover:text-charcoal"
          >
            Write a letter
          </Link>
          <Link
            href={SITE_CONFIG.routes.privateLetter}
            className="transition-colors hover:text-charcoal"
          >
            Open a letter
          </Link>
          <Link
            href={SITE_CONFIG.routes.privacy}
            className="transition-colors hover:text-charcoal"
          >
            Privacy
          </Link>
        </nav>
      </div>

      <div className="border-t border-line/60">
        <div className="mx-auto flex max-w-5xl flex-col gap-1 px-6 py-4 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Preserving who you are today for who you will become tomorrow.</p>
          <p>No accounts &middot; No tracking &middot; No AI</p>
        </div>
      </div>
    </footer>
  );
}
