"use client";

import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { WeeklyReport } from "@/components/report/WeeklyReport";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function ReportPage() {
  const { activeSubjects, demoMode, hasFriend } = usePrototypeState();

  return (
    <AppShell>
      <SectionTitle eyebrow="Weekly Report" title="Cycle Summary" />
      {!demoMode && !hasFriend ? (
        <Panel className="p-5">
          <p className="text-sm text-stone-400">
            Full weekly Unit report unlocks after Subject 002 completes Initial
            Evaluation. Demo Mode shows the complete report.
          </p>
        </Panel>
      ) : (
        <WeeklyReport subjects={activeSubjects} />
      )}
    </AppShell>
  );
}
