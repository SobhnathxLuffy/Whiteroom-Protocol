"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { Pill } from "@/components/common/Pill";
import { usePrototypeState } from "@/components/state/PrototypeState";
import type { DeviationName, ProtocolItem } from "@/lib/types";

const deviations: DeviationName[] = [
  "Distraction",
  "Fatigue",
  "Poor Planning",
  "Low Recall",
  "Avoidance",
  "Overconfidence",
  "Other",
];

export function ProtocolItemCard({ item }: { item: ProtocolItem }) {
  const { completeProtocolItem, failProtocolItem, resetProtocolItem } = usePrototypeState();
  const [mode, setMode] = useState<"complete" | "fail" | null>(null);
  const [minutes, setMinutes] = useState(30);
  const [proofType, setProofType] = useState<NonNullable<ProtocolItem["completion"]>["proofType"]>("self-report");
  const [reflection, setReflection] = useState("");
  const [deviation, setDeviation] = useState<DeviationName>("Distraction");
  const [reason, setReason] = useState("");
  const [replacedPriorityWork, setReplacedPriorityWork] = useState(false);

  const locked = item.status === "completed" || item.status === "failed";
  const status = item.status ?? "pending";

  return (
    <article className="border border-amber-900/35 bg-[#120d0a]/80 p-4">
      {item.feedback ? (
        <div
          className={`mb-4 border p-3 text-xs font-semibold uppercase ${
            item.status === "completed"
              ? "border-amber-500/40 bg-amber-500/10 text-amber-100"
              : "border-red-500/35 bg-red-500/10 text-red-100"
          }`}
        >
          {item.feedback}
        </div>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap gap-2">
            <Pill tone={item.priority === "Critical" || item.priority === "Evaluation" ? "danger" : "muted"}>
              {item.priority}
            </Pill>
            <Pill>{item.estimate}</Pill>
            <Pill tone={status === "failed" ? "danger" : status === "completed" ? "amber" : "muted"}>{status}</Pill>
          </div>
          <h3 className="mt-3 text-lg font-semibold uppercase text-stone-100">{item.title}</h3>
          <p className="mt-1 text-xs uppercase text-stone-500">
            Pillar: {item.pillar}
            {item.secondaryPillar ? ` / ${item.secondaryPillar}` : ""}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("complete")}
            disabled={locked}
            className="flex h-10 w-10 items-center justify-center border border-amber-600/50 bg-amber-500/10 text-amber-100 transition hover:bg-amber-500/20 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={`Complete ${item.title}`}
          >
            <Check size={18} />
          </button>
          <button
            type="button"
            onClick={() => setMode("fail")}
            disabled={locked}
            className="flex h-10 w-10 items-center justify-center border border-red-500/40 bg-red-500/10 text-red-100 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={`Fail ${item.title}`}
          >
            <X size={18} />
          </button>
          {locked ? (
            <button
              type="button"
              onClick={() => {
                resetProtocolItem(item.id);
                setMode(null);
              }}
              className="flex h-10 w-10 items-center justify-center border border-stone-700 bg-black/40 text-stone-300 transition hover:border-amber-700"
              aria-label={`Undo ${item.title}`}
            >
              <RotateCcw size={16} />
            </button>
          ) : null}
        </div>
      </div>

      {mode === "complete" && !locked ? (
        <form
          className="mt-4 grid gap-3 border-t border-stone-800 pt-4 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            completeProtocolItem(item.id, { minutes, proofType, reflection });
            setMode(null);
          }}
        >
          <label className="block">
            <span className="text-[10px] font-semibold uppercase text-stone-500">Minutes Completed</span>
            <input type="number" min={1} value={minutes} onChange={(event) => setMinutes(Number(event.target.value))} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-sm text-stone-100 outline-none" />
          </label>
          <label className="block">
            <span className="text-[10px] font-semibold uppercase text-stone-500">Proof Type</span>
            <select value={proofType} onChange={(event) => setProofType(event.target.value as typeof proofType)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-sm uppercase text-stone-200 outline-none">
              {["self-report", "reflection", "evidence", "friend verified"].map((type) => <option key={type}>{type}</option>)}
            </select>
          </label>
          <label className="block md:col-span-2">
            <span className="text-[10px] font-semibold uppercase text-stone-500">Reflection Text</span>
            <textarea value={reflection} onChange={(event) => setReflection(event.target.value)} className="mt-2 min-h-24 w-full border border-amber-900/45 bg-black p-3 text-sm text-stone-100 outline-none" />
          </label>
          <button type="submit" className="border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100">
            Submit Completion
          </button>
        </form>
      ) : null}

      {mode === "fail" && !locked ? (
        <form
          className="mt-4 grid gap-3 border-t border-stone-800 pt-4 md:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            failProtocolItem(item.id, { deviation, reason, replacedPriorityWork });
            setMode(null);
          }}
        >
          <label className="block">
            <span className="text-[10px] font-semibold uppercase text-stone-500">Deviation</span>
            <select value={deviation} onChange={(event) => setDeviation(event.target.value as DeviationName)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-sm uppercase text-stone-200 outline-none">
              {deviations.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-[10px] font-semibold uppercase text-stone-500">Replaced Priority Work</span>
            <select value={replacedPriorityWork ? "Yes" : "No"} onChange={(event) => setReplacedPriorityWork(event.target.value === "Yes")} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-sm uppercase text-stone-200 outline-none">
              <option>Yes</option>
              <option>No</option>
            </select>
          </label>
          <label className="block md:col-span-2">
            <span className="text-[10px] font-semibold uppercase text-stone-500">Failure Reason</span>
            <textarea value={reason} onChange={(event) => setReason(event.target.value)} className="mt-2 min-h-24 w-full border border-amber-900/45 bg-black p-3 text-sm text-stone-100 outline-none" />
          </label>
          <button type="submit" className="border border-red-500/50 bg-red-500/10 px-4 py-3 text-xs font-semibold uppercase text-red-100">
            Submit Failure
          </button>
        </form>
      ) : null}
    </article>
  );
}
