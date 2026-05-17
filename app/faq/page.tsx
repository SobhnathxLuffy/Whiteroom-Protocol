import { Panel } from "@/components/common/Panel";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";

const items = [
  {
    question: "What is the Elite Index?",
    answer:
      "A subject's average score across the seven pillars. It is intentionally simple in Phase 1 so changes remain visible and auditable.",
  },
  {
    question: "How is Class calculated?",
    answer:
      "Class is derived from Elite Index gates. Phase 1 uses sub-classes so movement from D to A feels gradual and earned.",
  },
  {
    question: "What are Variables?",
    answer:
      "Variables are logged failure causes. They explain why a Protocol Item failed and guide recovery decisions.",
  },
  {
    question: "What is Recovery Mode?",
    answer:
      "Recovery Mode lowers operational load after repeated deviations while keeping critical accountability intact.",
  },
  {
    question: "What is Momentum Chain?",
    answer:
      "A fourteen-day execution grid. It tracks consistency without inflating the score with decorative rewards.",
  },
  {
    question: "Why is the dashboard action-first?",
    answer:
      "The dashboard must identify the next correction before it displays analysis. Metrics explain the system, but the next action changes the day.",
  },
  {
    question: "What is Priority Debt?",
    answer:
      "Priority Debt is unpaid work created when a scheduled protocol block is replaced by a lower-priority activity. It must be cleared before side skills count as clean progress.",
  },
  {
    question: "How are side skills judged?",
    answer:
      "Side skills are valid when they are planned, time-bounded, and do not replace priority protocol. If they replace study, recovery, or evaluation work, they can be classified as productive procrastination.",
  },
  {
    question: "Why are demo scores low?",
    answer:
      "The demo begins near Class D and Class C- so progression has weight. WHITEROOM is meant to show adaptation over time, not start every subject near elite status.",
  },
  {
    question: "How does protocol work?",
    answer:
      "Each protocol item must be completed or failed with context. Completion asks for minutes, proof type, and reflection. Failure asks for the deviation, reason, and whether priority work was replaced.",
  },
  {
    question: "How are points gained?",
    answer:
      "Completion awards rule-based pillar points by difficulty: Easy gives +1 primary, Standard +2 primary and +1 secondary, Critical +3 primary and +1 secondary, Evaluation +5 primary and +2 secondary. Daily caps are +6 per pillar and +15 total.",
  },
  {
    question: "How do Variables increase or decrease?",
    answer:
      "Variables are derived from deviation logs. Each failure log adds an incident. Three matching incidents within seven days raise severity. No incidents for three days reduces severity; no incidents for seven days marks the variable Controlled.",
  },
  {
    question: "How does Class progression work?",
    answer:
      "Class is calculated from Elite Index ranges from D- through A. Rank-up also displays gates for five active days, no three-day collapse, and a generated weekly report.",
  },
  {
    question: "How does the Reward Vault work?",
    answer:
      "Rewards have explicit local conditions such as ten of fourteen momentum cells, Class C or above with no debt, or completion of critical protocol items. Claiming a reward writes a reward event.",
  },
  {
    question: "What does Demo Mode mean?",
    answer:
      "Demo Mode loads mock subjects and is on by default for development when onboarding is not complete. The toggle is stored locally and remains after refresh.",
  },
  {
    question: "What does localStorage mean?",
    answer:
      "The prototype stores state in this browser only. Protocol results, logs, rewards, queue items, and reports persist on refresh, but they are not synced to a server.",
  },
  {
    question: "Why are reports rule-based for now?",
    answer:
      "Reports are generated from the local event ledger with deterministic rules. There is no AI, backend, API route, auth, or database in this prototype.",
  },
];

export default function FaqPage() {
  return (
    <AppShell>
      <SectionTitle eyebrow="System Logic" title="FAQ" />
      <div className="grid gap-4">
        {items.map((item) => (
          <Panel key={item.question} className="p-5">
            <h2 className="text-lg font-semibold uppercase text-stone-100">
              {item.question}
            </h2>
            <p className="mt-3 text-sm leading-7 text-stone-500">
              {item.answer}
            </p>
          </Panel>
        ))}
      </div>
    </AppShell>
  );
}
