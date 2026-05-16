import { PillarRadarChart } from "@/components/charts/PillarRadarChart";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { ProgressBar } from "@/components/common/ProgressBar";
import { getDominantDeviation, getWeakestPillar } from "@/lib/scoring";
import type { Subject } from "@/lib/types";

export function SubjectAnalysis({ subject }: { subject: Subject }) {
  const weakest = getWeakestPillar(subject);
  const deviation = getDominantDeviation(subject);

  return (
    <Panel className="p-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase text-amber-500">
            Active Subject
          </p>
          <h2 className="mt-1 text-xl font-semibold uppercase text-stone-100">
            {subject.name}
          </h2>
        </div>
        <Pill>{subject.weeklyRole}</Pill>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_320px]">
        <PillarRadarChart data={subject.pillars} />
        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Weakest Pillar
            </p>
            <p className="mt-2 text-lg font-semibold text-stone-100">
              {weakest.name}
            </p>
            <div className="mt-3">
              <ProgressBar value={weakest.score} />
            </div>
          </div>
          <div className="border border-stone-800 bg-black/30 p-4">
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Dominant Deviation
            </p>
            <p className="mt-2 text-lg font-semibold text-amber-200">
              {deviation[0]}
            </p>
            <p className="mt-1 text-sm text-stone-500">
              {deviation[1]} logged incidents in the current cycle.
            </p>
          </div>
        </div>
      </div>
    </Panel>
  );
}
