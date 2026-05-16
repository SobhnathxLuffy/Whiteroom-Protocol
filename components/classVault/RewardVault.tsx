import { rewards } from "@/lib/mockData";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";

export function RewardVault() {
  return (
    <Panel className="p-5">
      <p className="text-[10px] font-semibold uppercase text-amber-500">
        Reward Vault
      </p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {rewards.map((reward) => (
          <div key={reward.id} className="border border-stone-800 bg-black/30 p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold uppercase text-stone-100">
                {reward.title}
              </h3>
              <Pill tone={reward.unlocked ? "amber" : "muted"}>
                {reward.unlocked ? "Open" : "Locked"}
              </Pill>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-500">
              {reward.requirement}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
