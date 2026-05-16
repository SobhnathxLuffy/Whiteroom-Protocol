import { LockKeyhole, UnlockKeyhole } from "lucide-react";
import { Panel } from "@/components/common/Panel";
import type { ClassGate } from "@/lib/types";

export function ClassGateCard({
  gate,
  unitIndex,
}: {
  gate: ClassGate;
  unitIndex: number;
}) {
  const unlocked = unitIndex >= gate.minimumIndex;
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
        </div>
      </div>
    </Panel>
  );
}
