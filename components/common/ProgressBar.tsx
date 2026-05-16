type ProgressBarProps = {
  value: number;
  max?: number;
};

export function ProgressBar({ value, max = 100 }: ProgressBarProps) {
  const width = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div className="h-2 w-full border border-amber-900/50 bg-black/50">
      <div
        className="h-full bg-gradient-to-r from-amber-700 via-orange-500 to-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.35)]"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
