import { LockKeyhole, UnlockKeyhole } from "lucide-react";
import { Panel } from "@/components/common/Panel";
import type { ClassGate } from "@/lib/types";

export function ClassGateCard({
  gate,
  unitIndex,
  activeDays,
  hasCollapse,
  hasWeeklyReport,
}: {
  gate: ClassGate;
  unitIndex: number;
  activeDays: number;
  hasCollapse: boolean;
  hasWeeklyReport: boolean;
}) {
  const unlocked = unitIndex >= gate.minimumIndex;
  const gates = [
    ["Index range", unlocked],
    ["5 active days", activeDays >= 5],
    ["No 3-day collapse", !hasCollapse],
    ["Weekly report", hasWeeklyReport],
  ] as const;
  const Icon = unlocked ? UnlockKeyhole : LockKeyhole;

  return (
    <Panel className="p-4">
      <div className="flex items-start gap-3">
        <Icon className={unlocked ? "text-amber-300" : "text-stone-600"} />
        <div>
          <p className="text-[10px] font-semibold uppercase text-stone-500">
            Gate {gate.minimumIndex}
          </p>
          <h3 className="mt-1 text-lg font-semibold uppercase text-stone-100">
            {gate.className}
          </h3>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            {gate.condition}
          </p>
          <div className="mt-3 space-y-1">
            {gates.map(([label, passed]) => (
              <p key={label} className={passed ? "text-xs uppercase text-amber-200" : "text-xs uppercase text-stone-600"}>
                {passed ? "Passed" : "Missing"}: {label}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}
