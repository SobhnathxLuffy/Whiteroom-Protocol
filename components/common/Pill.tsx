type PillProps = {
  children: React.ReactNode;
  tone?: "amber" | "muted" | "danger";
};

export function Pill({ children, tone = "amber" }: PillProps) {
  const tones = {
    amber: "border-amber-500/40 bg-amber-500/10 text-amber-200",
    muted: "border-stone-700 bg-stone-950/50 text-stone-400",
    danger: "border-red-500/35 bg-red-500/10 text-red-200",
  };

  return (
    <span
      className={`inline-flex items-center border px-2.5 py-1 text-[10px] font-semibold uppercase ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
