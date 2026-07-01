import { cn } from "@/lib/utils";
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "ghost";

type BaseProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60";

const styles: Record<Variant, string> = {
  primary:
    "bg-gradient-brand text-white shadow-glow hover:scale-[1.03] hover:shadow-glow-cyan",
  ghost:
    "border border-white/15 bg-white/5 text-white backdrop-blur-md hover:bg-white/10 hover:border-white/25",
};

type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };
type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

export const GradientButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  AnchorProps | ButtonProps
>(({ variant = "primary", className, children, ...rest }, ref) => {
  const cls = cn(base, styles[variant], className);
  if ((rest as AnchorProps).as === "a") {
    const { as: _as, ...anchor } = rest as AnchorProps;
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...anchor}>
        {children}
      </a>
    );
  }
  const { as: _as, ...button } = rest as ButtonProps;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} className={cls} {...button}>
      {children}
    </button>
  );
});
GradientButton.displayName = "GradientButton";
