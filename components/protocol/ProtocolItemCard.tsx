"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import { Pill } from "@/components/common/Pill";
import type { DeviationName, ProtocolItem } from "@/lib/types";

const deviations: DeviationName[] = [
  "Fatigue",
  "Distraction",
  "Poor Planning",
  "Low Recall",
  "Avoidance",
  "Overconfidence",
];

export function ProtocolItemCard({ item }: { item: ProtocolItem }) {
  const [status, setStatus] = useState<"open" | "complete" | "failed">("open");
  const [deviation, setDeviation] = useState<DeviationName>("Distraction");
  const [feedback, setFeedback] = useState<string | null>(null);

  return (
    <article className="border border-amber-900/35 bg-[#120d0a]/80 p-4">
      {feedback ? (
        <div
          className={`mb-4 border p-3 text-xs font-semibold uppercase ${
            status === "complete"
              ? "border-amber-500/40 bg-amber-500/10 text-amber-100"
              : "border-red-500/35 bg-red-500/10 text-red-100"
          }`}
        >
          {feedback}
        </div>
      ) : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap gap-2">
            <Pill tone={item.priority === "Critical" ? "danger" : "muted"}>
              {item.priority}
            </Pill>
            <Pill>{item.estimate}</Pill>
          </div>
          <h3 className="mt-3 text-lg font-semibold uppercase text-stone-100">
            {item.title}
          </h3>
          <p className="mt-1 text-xs uppercase text-stone-500">
            Pillar: {item.pillar}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setStatus("complete");
              setFeedback(
                "+3 Focus Control / +1 Pattern Recognition / Elite Index updated locally",
              );
            }}
            className="flex h-10 w-10 items-center justify-center border border-amber-600/50 bg-amber-500/10 text-amber-100 transition hover:bg-amber-500/20"
            aria-label={`Complete ${item.title}`}
          >
            <Check size={18} />
          </button>
          <button
            type="button"
            onClick={() => {
              setStatus("failed");
              setFeedback(
                "Deviation logged / No score gained / Possible penalty if repeated",
              );
            }}
            className="flex h-10 w-10 items-center justify-center border border-red-500/40 bg-red-500/10 text-red-100 transition hover:bg-red-500/20"
            aria-label={`Fail ${item.title}`}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {status !== "open" ? (
        <div className="mt-4 border-t border-stone-800 pt-4">
          {status === "complete" ? (
            <p className="text-xs font-semibold uppercase text-amber-200">
              Local scoring feedback recorded for this session.
            </p>
          ) : (
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">
                Select Deviation
              </span>
              <select
                value={deviation}
                onChange={(event) =>
                  setDeviation(event.target.value as DeviationName)
                }
                className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-sm uppercase text-stone-200 outline-none"
              >
                {deviations.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          )}
        </div>
      ) : null}
    </article>
  );
}
