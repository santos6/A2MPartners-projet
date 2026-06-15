import { cn } from "@/lib/utils";

type Variant = "primary" | "outline";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-[3px] px-7 py-3.5 font-sans text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-champagne text-charcoal hover:bg-champagne-deep hover:text-canvas hover:-translate-y-0.5 shadow-[0_12px_30px_-14px_rgba(138,106,47,0.55)]",
  outline:
    "border border-slate/25 text-slate hover:border-charcoal hover:bg-charcoal hover:text-canvas",
};

type ButtonProps = {
  href?: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  type = "button",
  onClick,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
