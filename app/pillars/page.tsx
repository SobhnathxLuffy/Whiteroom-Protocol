"use client";

import { PillarRadarChart } from "@/components/charts/PillarRadarChart";
import { Panel } from "@/components/common/Panel";
import { ProgressBar } from "@/components/common/ProgressBar";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function PillarsPage() {
  const { activeSubjects, demoMode, hasCurrentEvaluation, hasFriend } =
    usePrototypeState();
  const subjects = activeSubjects;

  return (
    <AppShell>
      <SectionTitle eyebrow="Pillar Matrix" title="Capability Scores" />
      {!demoMode && !hasCurrentEvaluation ? (
        <Panel className="p-5">
          <p className="text-sm text-stone-400">
            Pillar scores are created by Initial Evaluation.
          </p>
        </Panel>
      ) : (
      <div className="grid gap-5 lg:grid-cols-2">
        {subjects.map((subject) => (
          <Panel key={subject.id} className="p-5">
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              {subject.code}
            </p>
            <h2 className="mt-2 text-xl font-semibold uppercase text-stone-100">
              {subject.name}
            </h2>
            <PillarRadarChart data={subject.pillars} />
            <div className="space-y-3">
              {subject.pillars.map((pillar) => (
                <div key={pillar.name}>
                  <div className="mb-1 flex justify-between text-[10px] font-semibold uppercase text-stone-500">
                    <span>{pillar.name}</span>
                    <span>{pillar.score}</span>
                  </div>
                  <ProgressBar value={pillar.score} />
                </div>
              ))}
            </div>
          </Panel>
        ))}
        {!demoMode && !hasFriend ? (
          <Panel className="p-5">
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              Subject 002
            </p>
            <h2 className="mt-2 text-xl font-semibold uppercase text-stone-500">
              Awaiting Evaluation
            </h2>
          </Panel>
        ) : null}
      </div>
      )}
    </AppShell>
  );
}
