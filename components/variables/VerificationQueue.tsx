import { Panel } from "@/components/common/Panel";
import { verificationQueue } from "@/lib/mockData";

export function VerificationQueue() {
  return (
    <Panel className="p-5">
      <p className="text-[10px] font-semibold uppercase text-amber-500">
        Verification Queue
      </p>
      <div className="mt-4 space-y-3">
        {verificationQueue.map((item, index) => (
          <div
            key={item}
            className="flex items-center gap-3 border border-stone-800 bg-black/30 p-3 text-sm text-stone-300"
          >
            <span className="text-xs font-semibold text-amber-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item}
          </div>
        ))}
      </div>
    </Panel>
  );
}
