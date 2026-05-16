import { Panel } from "./Panel";

type MetricCardProps = {
  label: string;
  value: string | number;
  detail: string;
};

export function MetricCard({ label, value, detail }: MetricCardProps) {
  return (
    <Panel className="p-4">
      <p className="text-[10px] font-semibold uppercase text-stone-500">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold text-amber-200">{value}</p>
      <p className="mt-2 text-xs uppercase text-stone-500">
        {detail}
      </p>
    </Panel>
  );
}
