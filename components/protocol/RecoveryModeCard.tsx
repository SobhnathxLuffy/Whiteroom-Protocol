"use client";

import { ShieldAlert } from "lucide-react";
import { useState } from "react";
import { Panel } from "@/components/common/Panel";

export function RecoveryModeCard() {
  const [enabled, setEnabled] = useState(false);

  return (
    <Panel className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <ShieldAlert className="mt-1 text-amber-400" size={20} />
          <div>
            <p className="text-[10px] font-semibold uppercase text-amber-500">
              Recovery Mode
            </p>
            <h2 className="mt-1 text-xl font-semibold uppercase text-stone-100">
              Protocol Adjustment
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-500">
              Reduces daily load after repeated deviations while preserving
              minimum accountability.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setEnabled((value) => !value)}
          className={`h-8 w-16 border p-1 transition ${
            enabled
              ? "border-amber-400 bg-amber-500/20"
              : "border-stone-700 bg-black"
          }`}
          aria-pressed={enabled}
        >
          <span
            className={`block h-full w-6 bg-amber-300 transition ${
              enabled ? "translate-x-7" : "translate-x-0 bg-stone-600"
            }`}
          />
        </button>
      </div>
    </Panel>
  );
}
