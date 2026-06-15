import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "outline-dark";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-[3px] px-7 py-3.5 font-sans text-sm font-medium tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-champagne text-ink hover:bg-champagne-deep hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgba(201,168,106,0.55)]",
  outline:
    "border border-slate/20 text-slate hover:border-slate hover:bg-slate hover:text-ivory",
  "outline-dark":
    "border border-white/25 text-cloud hover:border-transparent hover:bg-ivory hover:text-ink",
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
