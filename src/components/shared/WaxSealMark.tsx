import { cn } from "@/lib/utils";

interface WaxSealMarkProps {
  className?: string;
}

/**
 * Minimal envelope-and-seal brand mark rendered as inline SVG.
 * Keeps zero external asset requests and inherits crisp rendering on any DPI.
 */
export function WaxSealMark({ className }: WaxSealMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7 shrink-0", className)}
    >
      <rect
        x="2"
        y="6"
        width="28"
        height="20"
        rx="4"
        fill="#FFFDF9"
        stroke="#4A6B54"
        strokeWidth="1.5"
      />
      <path
        d="M3.5 8.5L15.1 17.1C15.63 17.5 16.37 17.5 16.9 17.1L28.5 8.5"
        stroke="#4A6B54"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="17.25" r="3.6" fill="#E4CCC7" stroke="#7A4540" strokeWidth="1.15" />
    </svg>
  );
}
