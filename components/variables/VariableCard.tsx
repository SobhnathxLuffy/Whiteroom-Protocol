import { Panel } from "@/components/common/Panel";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { DeviationName } from "@/lib/types";

export function VariableCard({
  name,
  count,
  note,
  trigger,
  damage,
  correction,
  experiment,
  severity,
  status,
}: {
  name: DeviationName;
  count: number;
  severity: number;
  status: "Active" | "Controlled" | "Eliminated";
  note: string;
  trigger: string;
  damage: string;
  correction: string;
  experiment: string;
}) {
  return (
    <Panel className="p-4">
      <p className="text-[10px] font-semibold uppercase text-amber-500">
        Variable
      </p>
      <h3 className="mt-2 text-lg font-semibold uppercase text-stone-100">
        {name}
      </h3>
      <p className="mt-1 text-xs font-semibold uppercase text-amber-100">
        {status} / {count} incidents
      </p>
      <p className="mt-2 min-h-12 text-sm leading-6 text-stone-500">{note}</p>
      <div className="mt-4 space-y-3 border-t border-stone-800 pt-4">
        {[
          ["Trigger", trigger],
          ["Damage", damage],
          ["Correction", correction],
          ["Experiment", experiment],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              {label}
            </p>
            <p className="mt-1 text-sm leading-6 text-stone-300">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <ProgressBar value={severity} max={10} />
      </div>
      <p className="mt-2 text-xs uppercase text-stone-500">
        Severity {severity}/10 / {count} cycle incidents
      </p>
    </Panel>
  );
}
