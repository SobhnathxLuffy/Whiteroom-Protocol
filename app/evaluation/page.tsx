"use client";

import { InitialEvaluationForm } from "@/components/evaluation/InitialEvaluationForm";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function EvaluationPage() {
  const { setCurrentEvaluation } = usePrototypeState();

  return (
    <AppShell>
      <SectionTitle eyebrow="Baseline" title="Initial Subject Evaluation" />
      <InitialEvaluationForm
        subjectLabel="Subject 001"
        onComplete={setCurrentEvaluation}
        redirectTo="/unit/setup"
      />
    </AppShell>
  );
}
