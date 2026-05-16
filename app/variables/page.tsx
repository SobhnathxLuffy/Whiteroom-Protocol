"use client";

import { VariableHeatmap } from "@/components/charts/VariableHeatmap";
import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { VariableCard } from "@/components/variables/VariableCard";
import { VerificationQueue } from "@/components/variables/VerificationQueue";
import { usePrototypeState } from "@/components/state/PrototypeState";
import type { DeviationName } from "@/lib/types";

const notes: Record<DeviationName, string> = {
  Fatigue: "Energy collapse or insufficient recovery before execution.",
  Distraction: "Attention drift during scheduled protocol blocks.",
  "Poor Planning": "Task sequencing failed before execution began.",
  "Low Recall": "Retention check did not survive closed-book review.",
  Avoidance: "Delayed start or substitution with lower-value activity.",
  Overconfidence: "Skipped verification due to assumed mastery.",
};

export default function VariablesPage() {
  const { activeSubjects } = usePrototypeState();
  const subjects = activeSubjects;
  const totals = subjects.length ? Object.keys(subjects[0].deviations).map((name) => ({
    name: name as DeviationName,
    count: subjects.reduce(
      (sum, subject) => sum + subject.deviations[name as DeviationName],
      0,
    ),
  })) : [];

  return (
    <AppShell>
      <SectionTitle eyebrow="Deviation Control" title="Variables" />
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Panel className="p-5">
          <p className="mb-4 text-[10px] font-semibold uppercase text-amber-500">
            Cycle Heatmap
          </p>
          <VariableHeatmap subjects={subjects} />
        </Panel>
        <VerificationQueue />
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {totals.map((variable) => (
          <VariableCard
            key={variable.name}
            name={variable.name}
            count={variable.count}
            note={notes[variable.name]}
          />
        ))}
      </div>
    </AppShell>
  );
}
