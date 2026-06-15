import { cn } from "@/lib/utils";

type Tone = "ivory" | "ink" | "ink-deep";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-slate",
  ink: "bg-ink text-cloud",
  "ink-deep": "bg-ink-deep text-cloud",
};

export function Section({
  id,
  labelledBy,
  tone = "ivory",
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative scroll-mt-24 py-20 sm:py-28 lg:py-32",
        tones[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}
