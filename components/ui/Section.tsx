import { cn } from "@/lib/utils";

type Tone = "canvas" | "surface" | "wash";

const tones: Record<Tone, string> = {
  canvas: "bg-canvas text-slate",
  surface: "bg-surface text-slate",
  wash: "bg-wash text-slate",
};

export function Section({
  id,
  labelledBy,
  tone = "canvas",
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
