"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  MinusCircle,
  Play,
  Target,
  XCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { MetricCard } from "@/components/common/MetricCard";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { SectionTitle } from "@/components/common/SectionTitle";
import { SubjectAnalysis } from "@/components/subject/SubjectAnalysis";
import { WeeklyTrendChart } from "@/components/charts/WeeklyTrendChart";
import { usePrototypeState } from "@/components/state/PrototypeState";
import {
  calculateClassRank,
  calculateEliteIndex,
  calculateUnitIndex,
} from "@/lib/scoring";

const protocolChecklist = [
  {
    title: "Focused Study Block",
    status: "pending",
    pillar: "Focus Control",
    icon: Clock3,
  },
  {
    title: "Physical Activation",
    status: "completed",
    pillar: "Physical Conditioning",
    icon: CheckCircle2,
  },
  {
    title: "Revision Minimum",
    status: "failed",
    pillar: "Retention",
    icon: XCircle,
  },
  {
    title: "Night Evaluation",
    status: "reduced",
    pillar: "Strategic Thinking",
    icon: MinusCircle,
  },
];

const personalBests = [
  ["Longest focus block", "92 min"],
  ["Best revision streak", "5 days"],
  ["Lowest distraction week", "2 incidents"],
  ["Fastest recovery", "1 day"],
  ["Most questions solved", "48"],
];

const statusTone: Record<string, "amber" | "muted" | "danger"> = {
  completed: "amber",
  pending: "muted",
  failed: "danger",
  reduced: "muted",
};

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
  const [priorityDebtOpen, setPriorityDebtOpen] = useState(true);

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
  const nextAction = priorityDebtOpen
    ? {
        name: "Clear Priority Debt",
        duration: "Physics Revision - 45 min",
        reason: "Replaced by chess yesterday.",
        pillar: "Retention + Focus Control",
        difficulty: "High friction",
        directive: "Complete this before side skills.",
      }
    : {
        name: "Focused Study Block",
        duration: "90 min",
        reason: "No unpaid priority debt detected.",
        pillar: "Focus Control",
        difficulty: "Standard",
        directive: "Phone outside room. Start with first problem only.",
      };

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
      <Panel className="mb-5 p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              Next Action
            </p>
            <h2 className="mt-2 text-2xl font-semibold uppercase text-stone-100">
              {nextAction.name}
            </h2>
            <p className="mt-2 text-sm font-semibold uppercase text-amber-100">
              {nextAction.duration}
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100 transition hover:bg-amber-500/25"
          >
            <Play size={16} />
            Begin Protocol
          </button>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Reason", nextAction.reason],
            ["Pillar", nextAction.pillar],
            ["Difficulty", nextAction.difficulty],
            ["Directive", nextAction.directive],
          ].map(([label, value]) => (
            <div key={label} className="border border-stone-800 bg-black/30 p-4">
              <p className="text-[10px] font-semibold uppercase text-stone-500">
                {label}
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-300">{value}</p>
            </div>
          ))}
        </div>
      </Panel>
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Active Elite Index" value={activeIndex} detail={normalizedActiveSubject.name} />
        <MetricCard label="Active Class" value={calculateClassRank(activeIndex)} detail="subject gate" />
        <MetricCard label="Unit Index" value={unitIndex} detail={calculateClassRank(unitIndex)} />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.25fr_0.95fr]">
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">
            Today&apos;s Protocol
          </p>
          <div className="mt-4 grid gap-3">
            {protocolChecklist.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-3 border border-stone-800 bg-black/30 p-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-amber-900/45 bg-amber-500/10 text-amber-200">
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold uppercase text-stone-100">
                        {item.title}
                      </p>
                      <p className="mt-1 truncate text-xs uppercase text-stone-500">
                        {item.pillar}
                      </p>
                    </div>
                  </div>
                  <Pill tone={statusTone[item.status]}>{item.status}</Pill>
                </div>
              );
            })}
          </div>
        </Panel>
        <Panel className="p-5">
          <div className="flex items-center gap-3">
            <Target size={18} className="text-amber-300" />
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              System Directive
            </p>
          </div>
          <div className="mt-4 space-y-4 text-sm leading-6">
            <p className="text-stone-300">
              <span className="font-semibold uppercase text-stone-500">
                Primary variable detected:
              </span>{" "}
              Distraction.
            </p>
            <p className="text-stone-300">
              <span className="font-semibold uppercase text-stone-500">
                Correction:
              </span>{" "}
              Phone outside room during recovery breaks.
            </p>
            <p className="text-stone-300">
              <span className="font-semibold uppercase text-stone-500">
                Experiment:
              </span>{" "}
              No-phone lunch for 3 days.
            </p>
          </div>
        </Panel>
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
      <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.35fr]">
        <Panel className="p-5">
          <div className="flex items-center gap-3">
            <AlertTriangle size={18} className="text-red-200" />
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              Priority Debt
            </p>
          </div>
          <p className="mt-4 text-lg font-semibold uppercase text-stone-100">
            {priorityDebtOpen
              ? "Physics Revision - 45 min unpaid"
              : "No unpaid priority debt"}
          </p>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            {priorityDebtOpen
              ? "Reason: moved twice / replaced by chess"
              : "Priority sequence is clear for the next block."}
          </p>
          <button
            type="button"
            onClick={() => setPriorityDebtOpen(false)}
            className="mt-5 inline-flex items-center gap-2 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!priorityDebtOpen}
          >
            <ClipboardCheck size={16} />
            Clear Debt
          </button>
        </Panel>
        <Panel className="p-5">
          <p className="text-[10px] font-semibold uppercase text-amber-500">
            Personal Bests
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {personalBests.map(([label, value]) => (
              <div key={label} className="border border-stone-800 bg-black/30 p-4">
                <p className="text-[10px] font-semibold uppercase text-stone-500">
                  {label}
                </p>
                <p className="mt-2 text-2xl font-semibold text-amber-200">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
