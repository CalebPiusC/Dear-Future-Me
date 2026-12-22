import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackLinkProps {
  href?: string;
  label?: string;
  className?: string;
}

export function BackLink({
  href = "/",
  label = "Home",
  className,
}: BackLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "pressable -ml-1.5 inline-flex items-center gap-0.5 rounded-[10px] px-1.5 py-1.5 text-[15px] font-medium text-sage hover:bg-sage-soft/70",
        className
      )}
    >
      <ChevronLeft className="h-5 w-5" strokeWidth={2} />
      <span>{label}</span>
    </Link>
  );
}
