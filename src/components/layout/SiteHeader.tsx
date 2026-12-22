"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { WaxSealMark } from "@/components/shared/WaxSealMark";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/site";

const INNER_PAGE_TITLES: Record<string, string> = {
  "/new": "Write a letter",
  "/l": "Private letter",
  "/privacy": "Privacy",
};

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const innerTitle = INNER_PAGE_TITLES[pathname];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--hairline)] bg-ivory/82 backdrop-blur-xl supports-[backdrop-filter]:bg-ivory/75">
      <div className="safe-px mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 sm:h-[60px] sm:px-8">
        {isHome ? (
          <Link
            href={SITE_CONFIG.routes.home}
            className="pressable inline-flex items-center gap-2 rounded-[10px] py-1 pr-2 text-charcoal hover:opacity-85"
          >
            <WaxSealMark className="h-6 w-6" />
            <span className="font-serif text-[1.15rem] font-medium tracking-[-0.015em] sm:text-[1.22rem]">
              {SITE_CONFIG.name}
            </span>
          </Link>
        ) : (
          <div className="flex min-w-0 items-center gap-2">
            <Link
              href={SITE_CONFIG.routes.home}
              className="pressable -ml-2 inline-flex items-center gap-0.5 rounded-[10px] px-2 py-1.5 text-[15px] font-medium text-sage hover:bg-sage-soft/75"
              aria-label="Back to homepage"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
              <span className="hidden sm:inline">Home</span>
            </Link>
            {innerTitle ? (
              <span className="truncate text-[15px] font-semibold tracking-[-0.01em] text-charcoal sm:text-[15.5px]">
                {innerTitle}
              </span>
            ) : null}
          </div>
        )}

        <nav aria-label="Primary navigation" className="flex items-center gap-2 sm:gap-5">
          {isHome ? (
            <ul className="hidden items-center gap-5 sm:flex">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="pressable rounded-[8px] px-2 py-1.5 text-[14px] font-medium text-ink-muted hover:bg-[var(--surface-control)] hover:text-charcoal"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Link
              href={SITE_CONFIG.routes.privacy}
              className="pressable hidden rounded-[8px] px-2.5 py-1.5 text-[14px] font-medium text-ink-muted hover:bg-[var(--surface-control)] hover:text-charcoal sm:inline-flex"
            >
              Privacy
            </Link>
          )}

          {isHome ? (
            <Link
              href={SITE_CONFIG.routes.privacy}
              className="pressable rounded-[8px] px-2 py-1.5 text-[14px] font-medium text-ink-muted hover:bg-[var(--surface-control)] hover:text-charcoal sm:hidden"
            >
              Privacy
            </Link>
          ) : null}

          {pathname !== SITE_CONFIG.routes.newLetter ? (
            <ButtonLink href={SITE_CONFIG.routes.newLetter} size="sm" variant="primary">
              <span className="sm:hidden">Write</span>
              <span className="hidden sm:inline">{SITE_CONFIG.primaryCta}</span>
            </ButtonLink>
          ) : (
            <span className="rounded-[10px] bg-sage-soft px-2.5 py-1 text-[12px] font-medium text-sage-deep">
              UI Preview
            </span>
          )}
        </nav>
      </div>
    </header>
  );
}
