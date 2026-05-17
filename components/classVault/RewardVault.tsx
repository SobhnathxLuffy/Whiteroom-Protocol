"use client";

import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { usePrototypeState } from "@/components/state/PrototypeState";
import { calculateClassRank, calculateUnitIndex } from "@/lib/scoring";
import type { Reward } from "@/lib/types";

function classAtLeastC(classRank: string) {
  return !["Class D-", "Class D", "Class D+", "Class C-"].includes(classRank);
}

export function RewardVault() {
  const { rewards, activeSubjects, priorityDebts, protocolItems, claimReward } = usePrototypeState();
  const unitClass = activeSubjects.length ? calculateClassRank(calculateUnitIndex(activeSubjects)) : "Class D-";
  const completedMomentum = activeSubjects[0]?.momentumChain.filter(Boolean).length ?? 0;
  const noDebt = !priorityDebts.some((debt) => debt.status === "active");

  function unlocked(reward: Reward) {
    if (reward.condition === "momentum_10_of_14") return completedMomentum >= 10;
    if (reward.condition === "class_c_no_debt") return classAtLeastC(unitClass) && noDebt;
    if (reward.condition === "critical_7_days") {
      const critical = protocolItems.filter((item) => item.priority === "Critical");
      return critical.length > 0 && critical.every((item) => item.status === "completed");
    }
    return false;
  }

  return (
    <Panel className="p-5">
      <p className="text-[10px] font-semibold uppercase text-amber-500">Reward Vault</p>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {rewards.map((reward) => {
          const isUnlocked = unlocked(reward);
          return (
            <div key={reward.id} className="border border-stone-800 bg-black/30 p-4">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold uppercase text-stone-100">{reward.title}</h3>
                <Pill tone={reward.claimed ? "muted" : isUnlocked ? "amber" : "muted"}>{reward.claimed ? "Claimed" : isUnlocked ? "Open" : "Locked"}</Pill>
              </div>
              <p className="mt-3 text-sm leading-6 text-stone-500">{reward.requirement}</p>
              <button
                type="button"
                onClick={() => claimReward(reward.id)}
                disabled={!isUnlocked || reward.claimed}
                className="mt-4 border border-amber-500/50 px-3 py-2 text-[10px] font-semibold uppercase text-amber-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Claim
              </button>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
