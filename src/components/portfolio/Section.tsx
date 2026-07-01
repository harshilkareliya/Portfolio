import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Props = { id: string; children: ReactNode; className?: string };

export function Section({ id, children, className }: Props) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8 lg:py-32",
        className,
      )}
    >
      {children}
    </section>
  );
}
