import Link from "next/link";
import { WaxSealMark } from "@/components/shared/WaxSealMark";
import { SITE_CONFIG } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--hairline)] bg-cream/55">
      <div className="safe-px mx-auto flex max-w-5xl flex-col gap-7 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-12">
        <div className="max-w-sm">
          <Link
            href={SITE_CONFIG.routes.home}
            className="pressable inline-flex items-center gap-2 text-charcoal hover:opacity-85"
          >
            <WaxSealMark className="h-6 w-6" />
            <span className="font-serif text-[1.1rem] font-medium tracking-[-0.015em]">
              {SITE_CONFIG.name}
            </span>
          </Link>
          <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">
            {SITE_CONFIG.supportingCopy}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-ink-muted"
        >
          <Link
            href={SITE_CONFIG.routes.home}
            className="pressable rounded-[8px] py-1 hover:text-charcoal"
          >
            Home
          </Link>
          <Link
            href={SITE_CONFIG.routes.newLetter}
            className="pressable rounded-[8px] py-1 hover:text-charcoal"
          >
            Write a letter
          </Link>
          <Link
            href={SITE_CONFIG.routes.privateLetter}
            className="pressable rounded-[8px] py-1 hover:text-charcoal"
          >
            Open a letter
          </Link>
          <Link
            href={SITE_CONFIG.routes.privacy}
            className="pressable rounded-[8px] py-1 hover:text-charcoal"
          >
            Privacy
          </Link>
        </nav>
      </div>

      <div className="border-t border-[var(--hairline)]">
        <div className="safe-px safe-pb mx-auto flex max-w-5xl flex-col gap-1 pt-3.5 text-[12px] text-ink-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>Preserving who you are today for who you will become tomorrow.</p>
          <p>No accounts &middot; No tracking &middot; No AI</p>
        </div>
      </div>
    </footer>
  );
}
