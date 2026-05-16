import Link from "next/link";
import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";

export default function OnboardingPage() {
  return (
    <AppShell>
      <SectionTitle eyebrow="WHITEROOM Intake" title="Unevaluated Subject" />
      <Panel className="p-6">
        <p className="text-sm leading-7 text-stone-400">
          WHITEROOM Protocol begins with an Initial Subject Evaluation. The
          baseline creates starting Pillar scores, Elite Index, Class, and a
          recommended Protocol path before any Unit comparison is shown.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {["Baseline", "Pillars", "Class"].map((item) => (
            <div key={item} className="border border-stone-800 bg-black/30 p-4">
              <p className="text-[10px] font-semibold uppercase text-stone-500">
                Intake Component
              </p>
              <p className="mt-2 text-xl font-semibold uppercase text-amber-100">
                {item}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/evaluation"
          className="mt-6 inline-flex border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
        >
          Begin Subject Evaluation
        </Link>
      </Panel>
    </AppShell>
  );
}
