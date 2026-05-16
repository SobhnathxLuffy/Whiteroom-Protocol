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
    question: "How does local scoring work in Phase 1?",
    answer:
      "Protocol completion shows immediate local feedback inside the interface. No score is persisted yet; Phase 1 keeps scoring auditable with mock data and React state only.",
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
