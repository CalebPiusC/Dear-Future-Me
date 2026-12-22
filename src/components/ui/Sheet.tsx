"use client";

import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/**
 * iOS-inspired presentation sheet:
 * - Renders as a bottom sheet with grabber handle on mobile viewports.
 * - Renders as a clean centered modal sheet on desktop viewports.
 */
export function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className,
}: SheetProps) {
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="animate-backdrop fixed inset-0 cursor-default bg-[var(--overlay)] backdrop-blur-[2px]"
      />

      {/* Sheet container */}
      <div
        className={cn(
          "animate-sheet-up relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden bg-ivory shadow-[var(--shadow-sheet)]",
          "rounded-t-[24px] border-t border-[var(--hairline)] sm:max-w-md sm:rounded-[24px] sm:border",
          className
        )}
      >
        {/* Mobile grabber handle */}
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
          <div className="h-1 w-9 rounded-full bg-charcoal/18" />
        </div>

        {/* Sheet header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--hairline)] px-5 pt-2.5 pb-3.5 sm:pt-4">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="text-[17px] font-semibold tracking-[-0.015em] text-charcoal"
            >
              {title}
            </h2>
            {description ? (
              <p
                id={descId}
                className="mt-0.5 text-[13.5px] leading-snug text-ink-muted"
              >
                {description}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="pressable flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-control)] text-ink-muted hover:bg-[var(--surface-control-hover)] hover:text-charcoal"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto px-5 py-4">{children}</div>

        {/* Optional footer */}
        {footer ? (
          <div className="safe-pb border-t border-[var(--hairline)] bg-ivory/95 px-5 pt-3.5">
            {footer}
          </div>
        ) : (
          <div className="safe-pb sm:hidden" />
        )}
      </div>
    </div>
  );
}
