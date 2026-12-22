import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GroupedSectionProps {
  title?: string;
  footer?: string;
  children: ReactNode;
  className?: string;
}

export function GroupedSection({
  title,
  footer,
  children,
  className,
}: GroupedSectionProps) {
  return (
    <section className={cn("space-y-2", className)}>
      {title ? (
        <h2 className="px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-subtle">
          {title}
        </h2>
      ) : null}
      <div className="grouped-surface overflow-hidden rounded-[18px]">
        {children}
      </div>
      {footer ? (
        <p className="px-4 text-[13px] leading-relaxed text-ink-subtle">
          {footer}
        </p>
      ) : null}
    </section>
  );
}

interface GroupedRowProps {
  icon?: ReactNode;
  title: string;
  description?: ReactNode;
  trailing?: ReactNode;
  href?: string;
  onClick?: () => void;
  showChevron?: boolean;
  className?: string;
  tone?: "default" | "accent" | "destructive";
}

export function GroupedRow({
  icon,
  title,
  description,
  trailing,
  href,
  onClick,
  showChevron = false,
  className,
  tone = "default",
}: GroupedRowProps) {
  const interactive = Boolean(href || onClick);

  const iconTone =
    tone === "destructive"
      ? "bg-destructive-soft text-destructive"
      : tone === "accent"
        ? "bg-blush-soft text-blush-ink"
        : "bg-sage-soft text-sage-deep";

  const content = (
    <div
      className={cn(
        "flex w-full items-start gap-3.5 px-4 py-3.5 text-left sm:px-5 sm:py-4",
        interactive &&
          "pressable cursor-pointer hover:bg-[var(--surface-control)]",
        className
      )}
    >
      {icon ? (
        <span
          aria-hidden="true"
          className={cn(
            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px]",
            iconTone
          )}
        >
          {icon}
        </span>
      ) : null}

      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "text-[15px] font-medium leading-snug",
            tone === "destructive" ? "text-destructive" : "text-charcoal"
          )}
        >
          {title}
        </p>
        {description ? (
          <div className="mt-1 text-[14px] leading-relaxed text-ink-muted">
            {description}
          </div>
        ) : null}
      </div>

      {trailing || showChevron ? (
        <div className="flex shrink-0 items-center gap-1.5 self-center pl-2 text-[14px] text-ink-subtle">
          {trailing}
          {showChevron ? (
            <ChevronRight className="h-4 w-4 text-ink-subtle/70" strokeWidth={1.9} />
          ) : null}
        </div>
      ) : null}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block border-b border-[var(--hairline)] last:border-b-0">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="block w-full border-b border-[var(--hairline)] last:border-b-0"
      >
        {content}
      </button>
    );
  }

  return (
    <div className="border-b border-[var(--hairline)] last:border-b-0">
      {content}
    </div>
  );
}
