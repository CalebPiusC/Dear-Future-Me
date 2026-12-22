import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tinted"
  | "tertiary"
  | "destructive";

export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "pressable inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-medium tracking-[-0.005em] select-none disabled:cursor-not-allowed disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-sage text-ivory shadow-[0_1px_2px_rgba(36,35,31,0.14)] hover:bg-sage-deep",
  secondary:
    "bg-[var(--surface-control)] text-charcoal hover:bg-[var(--surface-control-hover)] border border-[var(--hairline)]",
  tinted:
    "bg-sage-soft text-sage-deep hover:bg-sage-border/75",
  tertiary:
    "bg-transparent text-sage hover:bg-sage-soft/60",
  destructive:
    "bg-destructive-soft text-destructive hover:bg-destructive hover:text-ivory",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 rounded-[10px] px-3.5 text-[13.5px]",
  md: "h-11 rounded-[12px] px-5 text-[15px]",
  lg: "h-12 rounded-[14px] px-6 text-[15.5px]",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
} = {}): string {
  return cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    />
  );
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={buttonClasses({ variant, size, fullWidth, className })}
    >
      {children}
    </Link>
  );
}
