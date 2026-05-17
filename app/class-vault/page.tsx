"use client";

import { ClassGateCard } from "@/components/classVault/ClassGateCard";
import { RewardVault } from "@/components/classVault/RewardVault";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { classGates } from "@/lib/mockData";
import { calculateUnitIndex } from "@/lib/scoring";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function ClassVaultPage() {
  const { activeSubjects, protocolItems, weeklyReports } = usePrototypeState();
  const subjects = activeSubjects.length ? activeSubjects : [];
  const unitIndex = subjects.length ? calculateUnitIndex(subjects) : 0;
  const activeDays = Math.min(7, protocolItems.filter((item) => item.status === "completed").length + subjects[0]?.momentumChain.filter(Boolean).slice(-7).length || 0);
  const hasCollapse = subjects[0]?.momentumChain.slice(-3).every((cell) => !cell) ?? false;
  const hasWeeklyReport = weeklyReports.length > 0;

  return (
    <AppShell>
      <SectionTitle eyebrow="Class Gates" title="Class Vault" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {classGates.map((gate) => (
          <ClassGateCard key={gate.className} gate={gate} unitIndex={unitIndex} activeDays={activeDays} hasCollapse={hasCollapse} hasWeeklyReport={hasWeeklyReport} />
        ))}
      </div>
      <div className="mt-5">
        <RewardVault />
      </div>
    </AppShell>
  );
}
