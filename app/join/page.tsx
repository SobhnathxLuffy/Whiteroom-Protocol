"use client";

import { useState } from "react";
import { InitialEvaluationForm } from "@/components/evaluation/InitialEvaluationForm";
import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function JoinPage() {
  const [started, setStarted] = useState(false);
  const { setFriendEvaluation, unitName } = usePrototypeState();

  return (
    <AppShell>
      <SectionTitle eyebrow="Unit Invite" title="Subject 002 Intake" />
      {!started ? (
        <Panel className="p-6">
          <p className="text-2xl font-semibold uppercase text-stone-100">
            You have been invited to join Unit: {unitName ?? "Class D-02"}
          </p>
          <p className="mt-3 text-sm leading-7 text-stone-500">
            Subject 002 must complete Initial Evaluation before appearing in
            Unit analysis.
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="mt-6 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
          >
            Begin Subject Evaluation
          </button>
        </Panel>
      ) : (
        <InitialEvaluationForm
          subjectLabel="Subject 002"
          onComplete={setFriendEvaluation}
          redirectTo="/unit"
        />
      )}
    </AppShell>
  );
}
