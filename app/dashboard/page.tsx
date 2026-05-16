"use client";

import { useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { MetricCard } from "@/components/common/MetricCard";
import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { SubjectAnalysis } from "@/components/subject/SubjectAnalysis";
import { WeeklyTrendChart } from "@/components/charts/WeeklyTrendChart";
import { usePrototypeState } from "@/components/state/PrototypeState";
import {
  calculateClassRank,
  calculateEliteIndex,
  calculateUnitIndex,
} from "@/lib/scoring";

export default function DashboardPage() {
  const {
    activeSubjects,
    demoMode,
    hasCurrentEvaluation,
    hasFriend,
    hasUnit,
    unitName,
  } = usePrototypeState();
  const subjects = activeSubjects;
  const [activeSubjectId, setActiveSubjectId] = useState(subjects[0]?.id ?? "");

  if (!demoMode && !hasCurrentEvaluation) {
    return (
      <AppShell>
        <SectionTitle eyebrow="Command Center" title="Unevaluated Subject" />
        <Panel className="p-6">
          <p className="text-sm leading-7 text-stone-400">
            Subject baseline is missing. Complete Initial Evaluation to generate
            Pillars, Elite Index, Class, and the first Protocol recommendation.
          </p>
          <Link
            href="/evaluation"
            className="mt-5 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
          >
            Begin Subject Evaluation
          </Link>
        </Panel>
      </AppShell>
    );
  }

  if (!demoMode && !hasUnit) {
    return (
      <AppShell>
        <SectionTitle eyebrow="Command Center" title="Baseline Established" />
        <Panel className="p-6">
          <p className="text-sm leading-7 text-stone-400">
            Subject 001 is evaluated. Create a Unit to generate a mock invite
            and open the second Subject slot.
          </p>
          <Link
            href="/unit/setup"
            className="mt-5 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
          >
            Create Unit
          </Link>
        </Panel>
      </AppShell>
    );
  }

  if (!demoMode && hasUnit && !hasFriend) {
    const current = subjects[0];
    const currentIndex = calculateEliteIndex(current.pillars);

    return (
      <AppShell>
        <SectionTitle eyebrow="Command Center" title={unitName ?? "Unit"} />
        <div className="grid gap-4 md:grid-cols-3">
          <MetricCard
            label="Subject 001"
            value={currentIndex}
            detail={calculateClassRank(currentIndex)}
          />
          <MetricCard
            label="Subject 002"
            value="Pending"
            detail="awaiting evaluation"
          />
          <MetricCard label="Unit Status" value="Invite" detail="slot open" />
        </div>
        <Panel className="mt-5 p-6">
          <p className="text-sm leading-7 text-stone-400">
            Unit exists. Subject 002 has not accepted the mock invite or
            completed Initial Evaluation.
          </p>
          <Link
            href="/unit/setup"
            className="mt-5 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
          >
            Invite Subject 002
          </Link>
        </Panel>
      </AppShell>
    );
  }

  const normalizedActiveSubject =
    subjects.find((subject) => subject.id === activeSubjectId) ?? subjects[0];
  const unitIndex = calculateUnitIndex(subjects);
  const activeIndex = calculateEliteIndex(normalizedActiveSubject.pillars);

  return (
    <AppShell>
      <SectionTitle
        eyebrow="Command Center"
        title="Daily Evaluation"
        action={
          <div className="flex border border-amber-900/45 bg-black/30 p-1">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                type="button"
                onClick={() => setActiveSubjectId(subject.id)}
                className={`px-3 py-2 text-xs font-semibold uppercase ${
                  activeSubjectId === subject.id
                    ? "bg-amber-500/15 text-amber-100"
                    : "text-stone-500"
                }`}
              >
                {subject.code}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Active Elite Index" value={activeIndex} detail={normalizedActiveSubject.name} />
        <MetricCard label="Active Class" value={calculateClassRank(activeIndex)} detail="subject gate" />
        <MetricCard label="Unit Index" value={unitIndex} detail={calculateClassRank(unitIndex)} />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_0.9fr]">
        <SubjectAnalysis subject={normalizedActiveSubject} />
        <Panel className="p-5">
          <p className="mb-4 text-[10px] font-semibold uppercase text-amber-500">
            Weekly Signal
          </p>
          <WeeklyTrendChart subjects={subjects} />
        </Panel>
      </div>
    </AppShell>
  );
}
