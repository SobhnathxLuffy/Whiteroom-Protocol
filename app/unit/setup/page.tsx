"use client";

import { useState } from "react";
import Link from "next/link";
import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function UnitSetupPage() {
  const { createUnit, unitName, inviteCode, hasCurrentEvaluation } =
    usePrototypeState();
  const [name, setName] = useState(unitName ?? "Class D-02");

  return (
    <AppShell>
      <SectionTitle eyebrow="Unit Setup" title="Create Unit" />
      {!hasCurrentEvaluation ? (
        <Panel className="p-5">
          <p className="text-sm text-stone-400">
            Subject 001 must complete Initial Evaluation before Unit creation.
          </p>
          <Link
            href="/evaluation"
            className="mt-4 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
          >
            Begin Subject Evaluation
          </Link>
        </Panel>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <Panel className="p-5">
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">
                Unit Name
              </span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none"
              />
            </label>
            <button
              type="button"
              onClick={() => createUnit(name)}
              className="mt-4 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
            >
              Generate Mock Invite
            </button>
            {inviteCode ? (
              <div className="mt-5 border border-amber-900/35 bg-black/30 p-4">
                <p className="text-[10px] font-semibold uppercase text-stone-500">
                  Invite Code
                </p>
                <p className="mt-2 text-2xl font-semibold text-amber-200">
                  {inviteCode}
                </p>
                <p className="mt-3 break-all text-sm text-stone-400">
                  http://localhost:3000/join?unit={encodeURIComponent(name)}
                  &code={inviteCode}
                </p>
                <button
                  type="button"
                  className="mt-4 border border-stone-700 px-4 py-3 text-xs font-semibold uppercase text-stone-300"
                >
                  Copy Invite Link
                </button>
              </div>
            ) : null}
          </Panel>
          <Panel className="p-5">
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              Member Slots
            </p>
            <div className="mt-4 space-y-3">
              <div className="border border-stone-800 bg-black/30 p-4">
                <p className="text-sm font-semibold uppercase text-stone-100">
                  Subject 001: Current Subject
                </p>
              </div>
              <div className="border border-stone-800 bg-black/30 p-4">
                <p className="text-sm font-semibold uppercase text-stone-500">
                  Subject 002: Awaiting Evaluation
                </p>
              </div>
            </div>
          </Panel>
        </div>
      )}
    </AppShell>
  );
}
