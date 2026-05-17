"use client";

import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { WeeklyReport } from "@/components/report/WeeklyReport";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function ReportPage() {
  const { activeSubjects, demoMode, hasFriend, generateWeeklyReport, weeklyReports } = usePrototypeState();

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
        <>
          <button type="button" onClick={() => generateWeeklyReport()} className="mb-5 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100">
            Generate Weekly Report
          </button>
          <WeeklyReport subjects={activeSubjects} report={weeklyReports[0]} />
        </>
      )}
    </AppShell>
  );
}
