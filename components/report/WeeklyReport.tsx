import { WeeklyTrendChart } from "@/components/charts/WeeklyTrendChart";
import { Panel } from "@/components/common/Panel";
import {
  calculateClassRank,
  calculateEliteIndex,
  calculateUnitIndex,
  getDominantDeviation,
} from "@/lib/scoring";
import type { Subject } from "@/lib/types";

export function WeeklyReport({ subjects }: { subjects: Subject[] }) {
  const unitIndex = calculateUnitIndex(subjects);

  return (
    <div className="grid gap-5">
      <Panel className="p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Unit Index
            </p>
            <p className="mt-2 text-4xl font-semibold text-amber-200">
              {unitIndex}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Unit Class
            </p>
            <p className="mt-2 text-4xl font-semibold text-amber-200">
              {calculateClassRank(unitIndex)}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Pact Status
            </p>
            <p className="mt-3 text-sm uppercase text-stone-300">
              Weekly roles active, verification pending.
            </p>
          </div>
        </div>
      </Panel>
      <Panel className="p-5">
        <p className="mb-4 text-[10px] font-semibold uppercase text-amber-500">
          Seven-Day Elite Index
        </p>
        <WeeklyTrendChart subjects={subjects} />
      </Panel>
      <div className="grid gap-5 md:grid-cols-2">
        {subjects.map((subject) => {
          const deviation = getDominantDeviation(subject);
          return (
            <Panel key={subject.id} className="p-5">
              <p className="text-[10px] font-semibold uppercase text-amber-500">
                {subject.code}
              </p>
              <h3 className="mt-2 text-xl font-semibold uppercase text-stone-100">
                {subject.name}
              </h3>
              <p className="mt-3 text-sm leading-6 text-stone-500">
                Elite Index {calculateEliteIndex(subject.pillars)}. Primary
                deviation this cycle: {deviation[0]} ({deviation[1]}).
              </p>
            </Panel>
          );
        })}
      </div>
    </div>
  );
}
