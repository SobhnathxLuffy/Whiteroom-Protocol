"use client";

import Link from "next/link";
import { useState } from "react";
import { MetricCard } from "@/components/common/MetricCard";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";
import { calculateEliteIndex, calculateUnitIndex } from "@/lib/scoring";

export default function UnitPage() {
  const { activeSubjects, demoMode, hasFriend, hasUnit, inviteCode, unitName, unitMissions, verificationQueue, submitMissionProof } =
    usePrototypeState();
  const subjects = activeSubjects;
  const [proofText, setProofText] = useState<Record<string, string>>({});

  if (!demoMode && !hasUnit) {
    return (
      <AppShell>
        <SectionTitle eyebrow="Unit Analysis" title="No Unit Created" />
        <Panel className="p-5">
          <p className="text-sm text-stone-400">
            Create a Unit after Subject 001 baseline evaluation.
          </p>
          <Link
            href="/unit/setup"
            className="mt-4 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
          >
            Create Unit
          </Link>
        </Panel>
      </AppShell>
    );
  }

  if (!demoMode && !hasFriend) {
    return (
      <AppShell>
        <SectionTitle eyebrow="Unit Analysis" title={unitName ?? "Unit"} />
        <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
          {subjects[0] ? (
            <Panel className="p-5">
              <p className="text-[10px] font-semibold uppercase text-amber-500">
                Subject 001
              </p>
              <h2 className="mt-2 text-2xl font-semibold uppercase text-stone-100">
                {subjects[0].name}
              </h2>
              <p className="mt-4 text-4xl font-semibold text-amber-200">
                {calculateEliteIndex(subjects[0].pillars)}
              </p>
            </Panel>
          ) : null}
          <Panel className="p-5">
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              Invite Card
            </p>
            <h2 className="mt-2 text-xl font-semibold uppercase text-stone-100">
              Awaiting Subject 002
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-500">
              Comparison and Unit Pact analysis unlock after Subject 002
              completes Initial Evaluation.
            </p>
            <p className="mt-4 border border-stone-800 bg-black/30 p-3 text-lg font-semibold text-amber-200">
              {inviteCode ?? "Generate invite in Unit Setup"}
            </p>
            <Link
              href="/join"
              className="mt-4 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
            >
              Mock Accept Invite
            </Link>
          </Panel>
        </div>
        <Panel className="mt-5 p-8 text-center">
          <p className="text-sm font-semibold uppercase text-stone-500">
            Side-by-side comparison locked
          </p>
        </Panel>
      </AppShell>
    );
  }

  const unitIndex = calculateUnitIndex(subjects);
  const mission = unitMissions[0];
  const totalMissionTarget = mission?.objectives.reduce((sum, item) => sum + item.target, 0) ?? 0;
  const totalMissionProgress = mission?.objectives.reduce((sum, item) => sum + item.progress, 0) ?? 0;
  const compliance = totalMissionTarget ? Math.round((totalMissionProgress / totalMissionTarget) * 100) : 0;

  return (
    <AppShell>
      <SectionTitle eyebrow="Unit Analysis" title="Side-By-Side Evaluation" />
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Unit Index" value={unitIndex} detail="two-subject average" />
        <MetricCard label="Weekly Pact" value="Active" detail="roles assigned" />
        <MetricCard label="Verification" value={verificationQueue.filter((item) => item.status === "pending").length} detail="open queue items" />
      </div>
      <Panel className="mt-5 p-5">
        <p className="text-[10px] font-semibold uppercase text-amber-500">
          Weekly Unit Mission
        </p>
        <h2 className="mt-2 text-2xl font-semibold uppercase text-stone-100">
          Mission: {mission?.title ?? "Not generated"}
        </h2>
        <p className="mt-2 text-sm uppercase text-amber-100">Unit compliance {compliance}%</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {mission?.objectives.map((objective) => (
            <div key={objective.id} className="border border-stone-800 bg-black/30 p-4">
              <p className="text-[10px] font-semibold uppercase text-stone-500">
                {subjects.find((subject) => subject.id === objective.subjectId)?.name ?? "Subject"} objective
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-300">{objective.title}</p>
              <p className="mt-2 text-xs uppercase text-amber-100">{objective.progress} / {objective.target}</p>
              <textarea value={proofText[objective.id] ?? ""} onChange={(event) => setProofText((current) => ({ ...current, [objective.id]: event.target.value }))} className="mt-3 min-h-20 w-full border border-amber-900/45 bg-black p-2 text-sm text-stone-100 outline-none" placeholder="Proof text" />
              <button type="button" onClick={() => submitMissionProof(objective.id, proofText[objective.id] || objective.title)} className="mt-3 border border-amber-500/50 px-3 py-2 text-[10px] font-semibold uppercase text-amber-100">
                Submit Proof
              </button>
            </div>
          ))}
        </div>
      </Panel>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {subjects.map((subject) => (
          <Panel key={subject.id} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase text-amber-500">
                  {subject.code}
                </p>
                <h2 className="mt-2 text-2xl font-semibold uppercase text-stone-100">
                  {subject.name}
                </h2>
              </div>
              <Pill>{subject.weeklyRole}</Pill>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="border border-stone-800 bg-black/30 p-4">
                <p className="text-[10px] font-semibold uppercase text-stone-500">
                  Elite Index
                </p>
                <p className="mt-3 text-3xl font-semibold text-amber-200">
                  {calculateEliteIndex(subject.pillars)}
                </p>
                <p className="mt-2 text-xs uppercase text-stone-500">
                  current cycle
                </p>
              </div>
              <div className="border border-stone-800 bg-black/30 p-4">
                <p className="text-[10px] font-semibold uppercase text-stone-500">
                  Momentum
                </p>
                <p className="mt-3 text-3xl font-semibold text-amber-200">
                  {subject.momentumChain.filter(Boolean).length}
                </p>
                <p className="mt-2 text-xs uppercase text-stone-500">
                  of 14 cells
                </p>
              </div>
            </div>
          </Panel>
        ))}
      </div>
      <Panel className="mt-5 p-5">
        <p className="text-[10px] font-semibold uppercase text-amber-500">
          Unit Pact
        </p>
        <p className="mt-3 text-sm leading-7 text-stone-400">
          Sobhnath owns planning and strategic audit quality. Aakash owns
          execution tracking and evidence discipline. Weekly review compares
          completion integrity, deviation recurrence, and recovery response.
        </p>
      </Panel>
    </AppShell>
  );
}
