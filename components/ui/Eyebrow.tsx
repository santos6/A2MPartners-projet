import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "light",
  id,
  className,
}: {
  children: React.ReactNode;
  /** "light" = sur fond clair (champagne foncé, AA) · "dark" = sur fond sombre. */
  tone?: "light" | "dark";
  id?: string;
  className?: string;
}) {
  return (
    <span
      id={id}
      className={cn(
        "inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]",
        tone === "dark" ? "text-champagne" : "text-champagne-deep",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-7 bg-current opacity-70" />
      {children}
    </span>
  );
}
