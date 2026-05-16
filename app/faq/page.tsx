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
      "Class is derived from Elite Index gates: D below 58, C from 58, B from 70, A from 82, and S from 92.",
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
