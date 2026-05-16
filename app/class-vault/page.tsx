"use client";

import { ClassGateCard } from "@/components/classVault/ClassGateCard";
import { RewardVault } from "@/components/classVault/RewardVault";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { classGates } from "@/lib/mockData";
import { calculateUnitIndex } from "@/lib/scoring";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function ClassVaultPage() {
  const { activeSubjects } = usePrototypeState();
  const subjects = activeSubjects.length ? activeSubjects : [];
  const unitIndex = subjects.length ? calculateUnitIndex(subjects) : 0;

  return (
    <AppShell>
      <SectionTitle eyebrow="Class Gates" title="Class Vault" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {classGates.map((gate) => (
          <ClassGateCard key={gate.className} gate={gate} unitIndex={unitIndex} />
        ))}
      </div>
      <div className="mt-5">
        <RewardVault />
      </div>
    </AppShell>
  );
}
