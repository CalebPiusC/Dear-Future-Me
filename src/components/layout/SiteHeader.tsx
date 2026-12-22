import Link from "next/link";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { WaxSealMark } from "@/components/shared/WaxSealMark";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="w-full border-b border-line/75 bg-ivory/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href={SITE_CONFIG.routes.home}
          className="inline-flex items-center gap-2.5 rounded-full pr-2 text-charcoal transition-opacity hover:opacity-85"
        >
          <WaxSealMark />
          <span className="font-serif text-lg font-medium tracking-[-0.015em] sm:text-xl">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-2 sm:gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-charcoal"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href={SITE_CONFIG.routes.privacy}
            className="px-2 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-charcoal sm:hidden"
          >
            Privacy
          </Link>

          <ButtonLink href={SITE_CONFIG.routes.newLetter} size="sm" variant="primary">
            <span className="sm:hidden">Write</span>
            <span className="hidden sm:inline">{SITE_CONFIG.primaryCta}</span>
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
