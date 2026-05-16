import type { ReactNode } from "react";

type PanelProps = {
  children: ReactNode;
  className?: string;
};

export function Panel({ children, className = "" }: PanelProps) {
  return (
    <section
      className={`border border-amber-900/45 bg-[#120d0a]/85 shadow-[0_0_28px_rgba(245,158,11,0.06)] ${className}`}
    >
      {children}
    </section>
  );
}
