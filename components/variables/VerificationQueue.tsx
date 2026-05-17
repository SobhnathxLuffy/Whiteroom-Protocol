"use client";

import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { usePrototypeState } from "@/components/state/PrototypeState";

export function VerificationQueue() {
  const { verificationQueue, reviewVerification } = usePrototypeState();

  return (
    <Panel className="p-5">
      <p className="text-[10px] font-semibold uppercase text-amber-500">
        Verification Queue
      </p>
      <div className="mt-4 space-y-3">
        {verificationQueue.length === 0 ? (
          <p className="text-sm text-stone-500">No pending proof submissions.</p>
        ) : null}
        {verificationQueue.map((item, index) => (
          <div
            key={item.id}
            className="border border-stone-800 bg-black/30 p-3 text-sm text-stone-300"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-amber-400">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-semibold uppercase text-stone-100">{item.subjectName} / {item.source}</p>
              </div>
              <Pill tone={item.status === "approved" ? "amber" : item.status === "rejected" ? "danger" : "muted"}>{item.status}</Pill>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-400">{item.proofText}</p>
            {item.status === "pending" ? (
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => reviewVerification(item.id, "approved")} className="border border-amber-500/50 px-3 py-2 text-[10px] font-semibold uppercase text-amber-100">Approve</button>
                <button type="button" onClick={() => reviewVerification(item.id, "rejected")} className="border border-red-500/35 px-3 py-2 text-[10px] font-semibold uppercase text-red-100">Reject</button>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Panel>
  );
}
