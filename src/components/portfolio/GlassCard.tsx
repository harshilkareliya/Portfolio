import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { forwardRef, type ReactNode } from "react";

type Props = {
  className?: string;
  glow?: boolean;
  children: ReactNode;
  onClick?: () => void;
};

export const GlassCard = forwardRef<HTMLDivElement, Props>(
  ({ className, glow = false, children, onClick }, ref) => (
    <motion.div
      ref={ref}
      onClick={onClick}
      className={cn(
        "glass relative overflow-hidden rounded-2xl p-6 transition-all duration-300",
        "hover:border-white/20 hover:-translate-y-1",
        glow && "hover:shadow-glow",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.04] to-transparent" />
      <div className="relative">{children}</div>
    </motion.div>
  ),
);
GlassCard.displayName = "GlassCard";
