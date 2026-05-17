import { WeeklyTrendChart } from "@/components/charts/WeeklyTrendChart";
import { Panel } from "@/components/common/Panel";
import {
  calculateClassRank,
  calculateEliteIndex,
  calculateUnitIndex,
  getDominantDeviation,
} from "@/lib/scoring";
import type { Subject } from "@/lib/types";
import type { WeeklyReport as WeeklyReportType } from "@/lib/types";

export function WeeklyReport({ subjects, report }: { subjects: Subject[]; report?: WeeklyReportType }) {
  const unitIndex = calculateUnitIndex(subjects);
  const adaptedSubject = subjects[1]?.name ?? subjects[0]?.name ?? "Subject";
  const reportSections = report
    ? Object.entries(report.sections)
    : [
    ["Biggest Improvement", "Aakash increased protocol completion from 3 to 5 verified items."],
    ["Biggest Decline", "Sobhnath lost revision continuity after two replaced study blocks."],
    ["Main Unit Deviation", "Distraction remained the dominant variable during recovery windows."],
    [
      "Subject Who Adapted Faster",
      `${adaptedSubject}. Reason: lower starting index but higher weekly delta.`,
    ],
    ["Class Movement", "Sobhnath entered Class C-. Aakash holds Class D+. No Class B movement in demo mode."],
    ["Next Week Focus", "Priority debt cleared before any side skill allocation."],
    [
      "System Directive",
      "Reduce planning overhead. Execute the first block before opening entertainment.",
    ],
    [
      "Recovery Note",
      "Bad days are not failure if minimum protocol and deviation log are completed.",
    ],
    ["Unit Pact Status", "Active. Evidence discipline remains the limiting condition."],
      ];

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
      <Panel className="p-5">
        <p className="text-[10px] font-semibold uppercase text-amber-500">
          Operational Report
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {reportSections.map(([label, value]) => (
            <div key={label} className="border border-stone-800 bg-black/30 p-4">
              <p className="text-[10px] font-semibold uppercase text-stone-500">
                {label}
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-300">{value}</p>
            </div>
          ))}
        </div>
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
