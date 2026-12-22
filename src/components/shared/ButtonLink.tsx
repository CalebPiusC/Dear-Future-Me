import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant | "subtle";
  size?: ButtonSize;
  className?: string;
}

/**
 * Compatibility wrapper forwarding shared ButtonLink usage to the refined
 * Apple-inspired button system in `@/components/ui/Button`.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: ButtonLinkProps) {
  const mappedVariant: ButtonVariant = variant === "subtle" ? "tertiary" : variant;
  return (
    <Link
      href={href}
      className={buttonClasses({ variant: mappedVariant, size, className })}
    >
      {children}
    </Link>
  );
}
