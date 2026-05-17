"use client";

import { VariableHeatmap } from "@/components/charts/VariableHeatmap";
import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { VariableCard } from "@/components/variables/VariableCard";
import { VerificationQueue } from "@/components/variables/VerificationQueue";
import { usePrototypeState } from "@/components/state/PrototypeState";
import type { DeviationName } from "@/lib/types";
import type { DerivedVariable } from "@/lib/types";

const notes: Record<DeviationName, string> = {
  Fatigue: "Energy collapse or insufficient recovery before execution.",
  Distraction: "Attention drift during scheduled protocol blocks.",
  "Poor Planning": "Task sequencing failed before execution began.",
  "Low Recall": "Retention check did not survive closed-book review.",
  Avoidance: "Delayed start or substitution with lower-value activity.",
  Overconfidence: "Skipped verification due to assumed mastery.",
  Other: "Deviation was logged outside the standard categories.",
};

const variableProtocols: Record<
  DeviationName,
  {
    trigger: string;
    damage: string;
    correction: string;
    experiment: string;
  }
> = {
  Fatigue: {
    trigger: "late sleep and skipped recovery",
    damage: "reduced study depth",
    correction: "fixed shutdown window",
    experiment: "lights out before 23:30 for 4 days",
  },
  Distraction: {
    trigger: "lunch break phone",
    damage: "missed study block",
    correction: "phone outside room",
    experiment: "no-phone lunch for 3 days",
  },
  "Poor Planning": {
    trigger: "opening the day without a first block",
    damage: "priority sequence drift",
    correction: "write first action before entertainment",
    experiment: "one-line plan before breakfast",
  },
  "Low Recall": {
    trigger: "passive rereading",
    damage: "failed closed-book check",
    correction: "recall before notes",
    experiment: "10-question blind review after each block",
  },
  Avoidance: {
    trigger: "hard problem start",
    damage: "side activity substitution",
    correction: "start with first problem only",
    experiment: "5-minute entry rule for 5 sessions",
  },
  Overconfidence: {
    trigger: "assumed mastery",
    damage: "verification skipped",
    correction: "force evidence before class movement",
    experiment: "submit proof for every completed protocol item",
  },
  Other: {
    trigger: "unclassified execution break",
    damage: "requires manual review",
    correction: "label the cause before the next report",
    experiment: "add a clearer category after three repeated incidents",
  },
};

export default function VariablesPage() {
  const { activeSubjects } = usePrototypeState();
  const { deviationLogs } = usePrototypeState();
  const subjects = activeSubjects;
  const names = subjects[0] ? Object.keys(subjects[0].deviations) as DeviationName[] : [];
  const referenceTime = Math.max(
    new Date("2026-05-17T00:00:00.000Z").getTime(),
    ...deviationLogs.map((log) => new Date(log.createdAt).getTime()),
  );
  const totals = names.map((name) => {
    const logs = deviationLogs.filter((log) => log.deviation === name);
    const subjectCount = subjects.reduce((sum, subject) => sum + (subject.deviations[name] ?? 0), 0);
    const incidentCount = logs.length || subjectCount;
    const lastIncident = logs[0]?.createdAt ? new Date(logs[0].createdAt).getTime() : referenceTime;
    const daysSince = Math.floor((referenceTime - lastIncident) / 86400000);
    const sevenDayCount = logs.filter((log) => referenceTime - new Date(log.createdAt).getTime() <= 7 * 86400000).length;
    const severity = Math.max(0, Math.min(10, incidentCount + (sevenDayCount >= 3 ? 2 : 0) - (daysSince >= 3 ? 1 : 0)));
    const status: DerivedVariable["status"] = incidentCount === 0 ? "Eliminated" : daysSince >= 7 ? "Controlled" : "Active";
    return { name, count: incidentCount, severity, status };
  });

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
            severity={variable.severity}
            status={variable.status}
            note={notes[variable.name]}
            trigger={variableProtocols[variable.name].trigger}
            damage={variableProtocols[variable.name].damage}
            correction={variableProtocols[variable.name].correction}
            experiment={variableProtocols[variable.name].experiment}
          />
        ))}
      </div>
    </AppShell>
  );
}
