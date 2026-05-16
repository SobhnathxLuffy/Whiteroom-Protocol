"use client";

import Link from "next/link";
import { SubjectCard } from "@/components/subject/SubjectCard";
import { SubjectAnalysis } from "@/components/subject/SubjectAnalysis";
import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function SubjectsPage() {
  const { activeSubjects, demoMode, hasCurrentEvaluation, hasFriend } =
    usePrototypeState();
  const subjects = activeSubjects;

  return (
    <AppShell>
      <SectionTitle eyebrow="Subject Registry" title="Individual Dossiers" />
      {!demoMode && !hasCurrentEvaluation ? (
        <Panel className="p-5">
          <p className="text-sm text-stone-400">
            Subject registry opens after Initial Evaluation.
          </p>
          <Link href="/evaluation" className="mt-4 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100">
            Begin Subject Evaluation
          </Link>
        </Panel>
      ) : (
        <>
          <div className="grid gap-5 lg:grid-cols-2">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
            {!demoMode && !hasFriend ? (
              <Panel className="p-5">
                <p className="text-[10px] font-semibold uppercase text-amber-500">
                  Subject 002
                </p>
                <h2 className="mt-2 text-2xl font-semibold uppercase text-stone-500">
                  Awaiting Evaluation
                </h2>
              </Panel>
            ) : null}
          </div>
          <div className="mt-5 grid gap-5">
            {subjects.map((subject) => (
              <SubjectAnalysis key={subject.id} subject={subject} />
            ))}
          </div>
        </>
      )}
    </AppShell>
  );
}
