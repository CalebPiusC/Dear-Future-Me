import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "subtle";
type ButtonSize = "md" | "lg" | "sm";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-sage text-ivory shadow-[0_6px_18px_-8px_rgba(74,107,84,0.55)] hover:bg-sage-deep active:translate-y-px",
  secondary:
    "border border-line-strong bg-paper text-charcoal hover:border-sage-border hover:bg-sage-soft/50 active:translate-y-px",
  subtle:
    "text-ink-muted hover:text-charcoal hover:bg-cream",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.005em] transition-colors duration-200",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
