import { cn } from "@/lib/utils";

/**
 * Wordmark A2M Partners : marque « sceau » (losanges imbriqués — nod au
 * guilloché / aux scellés de sécurité) + logotype Fraunces / Geist.
 */
export function Logo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="text-champagne"
      >
        <path
          d="M12 1.5 22.5 12 12 22.5 1.5 12Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <path
          d="M12 6.6 17.4 12 12 17.4 6.6 12Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinejoin="round"
          opacity="0.55"
        />
        <circle cx="12" cy="12" r="1.35" fill="currentColor" />
      </svg>
      <span className="flex items-baseline gap-1.5 leading-none">
        <span
          className={cn(
            "font-display text-[1.4rem]",
            tone === "dark" ? "text-ivory" : "text-ink",
          )}
        >
          A2M
        </span>
        <span
          className={cn(
            "font-sans text-[0.72rem] font-medium uppercase tracking-[0.24em]",
            tone === "dark" ? "text-mist-dark" : "text-mist",
          )}
        >
          Partners
        </span>
      </span>
    </span>
  );
}
