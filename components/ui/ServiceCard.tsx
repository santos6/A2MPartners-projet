import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service } from "@/lib/content";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  const { icon: Icon, label, title, description, points, featured } = service;
  const dark = Boolean(featured);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl p-7 transition-all duration-500 sm:p-8",
        dark
          ? "bg-ink text-cloud ring-1 ring-white/10 hover:ring-champagne/40"
          : "bg-paper text-slate ring-1 ring-hairline hover:-translate-y-1 hover:ring-champagne-deep/40",
        "hover:shadow-[0_28px_70px_-34px_rgba(11,18,32,0.4)]",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg ring-1 transition-colors duration-500",
            dark
              ? "bg-white/[0.06] text-champagne ring-white/10 group-hover:bg-champagne/15"
              : "bg-ink/[0.04] text-champagne-deep ring-black/5 group-hover:bg-champagne/15",
          )}
        >
          <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        {featured && (
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-champagne">
            Expertise socle
          </span>
        )}
      </div>

      <p
        className={cn(
          "mt-6 font-mono text-[0.7rem] uppercase tracking-[0.2em]",
          dark ? "text-champagne" : "text-champagne-deep",
        )}
      >
        {label}
      </p>
      <h3
        className={cn(
          "mt-2 font-display text-2xl",
          dark ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-3 text-[0.95rem] leading-relaxed",
          dark ? "text-mist-dark" : "text-mist",
        )}
      >
        {description}
      </p>

      <ul
        className={cn(
          "mt-6 space-y-3 border-t pt-6 text-sm",
          dark ? "border-white/10" : "border-hairline",
        )}
      >
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <Check
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className={cn(
                "mt-0.5 shrink-0",
                dark ? "text-champagne" : "text-champagne-deep",
              )}
            />
            <span className={dark ? "text-cloud/90" : "text-slate"}>
              {point}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
