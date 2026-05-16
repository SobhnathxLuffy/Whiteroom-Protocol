import { subjects as demoSubjects } from "@/lib/mockData";
import type { Subject } from "@/lib/types";

export function VariableHeatmap({ subjects = demoSubjects }: { subjects?: Subject[] }) {
  if (!subjects.length) {
    return (
      <p className="text-sm text-stone-500">
        Variables unlock after Initial Evaluation.
      </p>
    );
  }

  const variables = Object.keys(subjects[0].deviations);
  const max = Math.max(
    ...subjects.flatMap((subject) => Object.values(subject.deviations)),
  );

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[560px]">
        <div className="grid grid-cols-[160px_repeat(2,1fr)] gap-2 text-[10px] font-semibold uppercase text-stone-500">
          <span>Deviation</span>
          {subjects.map((subject) => (
            <span key={subject.id}>{subject.name}</span>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {variables.map((variable) => (
            <div
              key={variable}
              className="grid grid-cols-[160px_repeat(2,1fr)] gap-2 text-xs uppercase"
            >
              <span className="border border-stone-800 bg-black/30 p-3 text-stone-400">
                {variable}
              </span>
              {subjects.map((subject) => {
                const value =
                  subject.deviations[variable as keyof typeof subject.deviations];

                return (
                  <span
                    key={subject.id}
                    className="border border-amber-900/35 p-3 text-amber-100"
                    style={{
                      backgroundColor: `rgba(245, 158, 11, ${0.08 + (value / max) * 0.32})`,
                    }}
                  >
                    {value} logged
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
