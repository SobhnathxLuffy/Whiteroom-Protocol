"use client";

import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { ProtocolItemCard } from "@/components/protocol/ProtocolItemCard";
import { RecoveryModeCard } from "@/components/protocol/RecoveryModeCard";
import { usePrototypeState } from "@/components/state/PrototypeState";

export default function ProtocolPage() {
  const { protocolItems } = usePrototypeState();

  return (
    <AppShell>
      <SectionTitle eyebrow="Daily Protocol" title="Protocol Items" />
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Panel className="p-5">
          <div className="space-y-4">
            {protocolItems.map((item) => (
              <ProtocolItemCard key={item.id} item={item} />
            ))}
          </div>
        </Panel>
        <RecoveryModeCard />
      </div>
    </AppShell>
  );
}
