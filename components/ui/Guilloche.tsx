import { cn } from "@/lib/utils";

/**
 * Motif guilloché — la signature visuelle d'A2M Partners.
 * Rosette de filets champagne entrelacés (gravure de sécurité / cryptographie).
 * Tracé animé au chargement via `.guilloche` (voir globals.css).
 * Purement décoratif → aria-hidden.
 */
export function Guilloche({ className }: { className?: string }) {
  const cx = 600;
  const cy = 300;
  const count = 7;

  const ellipses = Array.from({ length: count }, (_, i) => ({
    rx: 560 - i * 28,
    ry: 196 + i * 17,
    rot: (i * 180) / count,
  }));

  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("guilloche", className)}
    >
      {ellipses.map((e, i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={e.rx}
          ry={e.ry}
          strokeWidth={1}
          transform={`rotate(${e.rot} ${cx} ${cy})`}
        />
      ))}
    </svg>
  );
}
