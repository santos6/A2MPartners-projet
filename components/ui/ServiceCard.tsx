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

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl bg-paper p-7 transition-all duration-500 hover:-translate-y-1 sm:p-8",
        featured
          ? "ring-2 ring-champagne-deep/30 hover:ring-champagne-deep/50"
          : "ring-1 ring-hairline hover:ring-champagne-deep/40",
        "hover:shadow-[0_28px_70px_-34px_rgba(27,30,36,0.28)]",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-lg text-champagne-deep ring-1 transition-colors duration-500 group-hover:bg-wash",
            featured ? "bg-wash ring-champagne-deep/20" : "bg-canvas ring-hairline",
          )}
        >
          <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        {featured && (
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-champagne-deep">
            Expertise socle
          </span>
        )}
      </div>

      <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-champagne-deep">
        {label}
      </p>
      <h3 className="mt-2 font-display text-2xl text-charcoal">{title}</h3>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-mist">
        {description}
      </p>

      <ul className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-3">
            <Check
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-champagne-deep"
            />
            <span className="text-slate">{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
