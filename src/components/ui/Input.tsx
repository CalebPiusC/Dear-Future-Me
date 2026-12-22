import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function Field({
  id,
  label,
  hint,
  error,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={id}
        className="block px-1 text-[13px] font-medium text-charcoal"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="px-1 text-[13px] text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p className="px-1 text-[13px] text-ink-subtle">{hint}</p>
      ) : null}
    </div>
  );
}

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function TextInput({ hasError, className, ...props }: TextInputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={cn(
        "h-11 w-full rounded-[12px] border bg-[var(--surface-control)] px-3.5 text-[15px] text-charcoal placeholder:text-ink-subtle/75 transition-colors",
        "focus:bg-paper focus:outline-none focus:ring-2",
        hasError
          ? "border-destructive/50 focus:border-destructive focus:ring-destructive/20"
          : "border-[var(--hairline)] focus:border-sage/70 focus:ring-sage/20",
        className
      )}
      {...props}
    />
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
  editorial?: boolean;
}

export function TextArea({
  hasError,
  editorial = false,
  className,
  ...props
}: TextAreaProps) {
  return (
    <textarea
      aria-invalid={hasError || undefined}
      className={cn(
        "w-full rounded-[16px] border px-4 py-3.5 text-charcoal placeholder:text-ink-subtle/70 transition-colors",
        editorial
          ? "min-h-[190px] resize-y bg-paper font-serif text-[1.0625rem] leading-[1.85]"
          : "min-h-[120px] resize-y bg-[var(--surface-control)] text-[15px] leading-relaxed",
        "focus:bg-paper focus:outline-none focus:ring-2",
        hasError
          ? "border-destructive/50 focus:border-destructive focus:ring-destructive/20"
          : "border-[var(--hairline)] focus:border-sage/70 focus:ring-sage/20",
        className
      )}
      {...props}
    />
  );
}
