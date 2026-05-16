import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { ProgressBar } from "@/components/common/ProgressBar";
import { calculateClassRank, calculateEliteIndex } from "@/lib/scoring";
import type { Subject } from "@/lib/types";

export function SubjectCard({ subject }: { subject: Subject }) {
  const eliteIndex = calculateEliteIndex(subject.pillars);
  const rank = calculateClassRank(eliteIndex);
  const complete = subject.momentumChain.filter(Boolean).length;

  return (
    <Panel className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase text-amber-500">
            {subject.code}
          </p>
          <h2 className="mt-2 text-2xl font-semibold uppercase text-stone-100">
            {subject.name}
          </h2>
        </div>
        <Pill tone={subject.status === "Stable" ? "amber" : "danger"}>
          {subject.status}
        </Pill>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="border border-stone-800 bg-black/30 p-4">
          <p className="text-[10px] font-semibold uppercase text-stone-500">
            Elite Index
          </p>
          <p className="mt-3 text-3xl font-semibold text-amber-200">
            {eliteIndex}
          </p>
          <p className="mt-2 text-xs uppercase text-stone-500">
            weighted average
          </p>
        </div>
        <div className="border border-stone-800 bg-black/30 p-4">
          <p className="text-[10px] font-semibold uppercase text-stone-500">
            Class
          </p>
          <p className="mt-3 text-3xl font-semibold text-amber-200">{rank}</p>
          <p className="mt-2 text-xs uppercase text-stone-500">current gate</p>
        </div>
      </div>
      <div className="mt-5">
        <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase text-stone-500">
          <span>Momentum Chain</span>
          <span>
            {complete}/{subject.momentumChain.length}
          </span>
        </div>
        <ProgressBar value={complete} max={subject.momentumChain.length} />
      </div>
    </Panel>
  );
}
