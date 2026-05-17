"use client";

import { useMemo, useState } from "react";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { SectionTitle } from "@/components/common/SectionTitle";
import { AppShell } from "@/components/layout/AppShell";
import { usePrototypeState } from "@/components/state/PrototypeState";

const examples = [
  ["Chess tactics", "30 min", "planned", "Productive Skill Work", "Pattern Recognition"],
  ["Drawing anatomy", "45 min", "planned", "Skill Development", "Pattern Recognition"],
  ["Bullet chess", "90 min", "replaced Physics", "Productive Procrastination", "Focus Control deviation"],
  ["Cleaning room", "20 min", "planned", "Maintenance", "Self-Reliance"],
];

function classifyActivity({
  category,
  intent,
  planned,
  replaced,
  energy,
  timeSpent,
}: {
  category: string;
  intent: string;
  planned: boolean;
  replaced: string;
  energy: string;
  timeSpent: number;
}) {
  let score = 0;
  if (planned) score += 2;
  if (category === "Skill Development" && intent === "Deliberate Practice") score += 2;
  if (intent === "Recovery" && energy === "Better") score += 2;
  if (replaced === "Nothing") score += 2;
  if (energy === "Better") score += 1;
  if (
    replaced === "Study Block" ||
    replaced === "Revision" ||
    replaced === "Physics Revision"
  ) {
    score -= 3;
  }
  if (intent === "Avoidance/Escape") score -= 3;
  if (energy === "Guilty" || energy === "Worse") score -= 2;
  if (timeSpent > 90 && !planned) score -= 2;

  if (score >= 5) return { score, label: "Productive Skill Work" };
  if (score >= 1) return { score, label: "Neutral / Recovery" };
  if (score >= -1) return { score, label: "Suspicious" };
  return { score, label: "Productive Procrastination" };
}

function mapPillar(activityName: string, category: string, classification: string) {
  const value = activityName.toLowerCase();
  if (classification === "Productive Procrastination") {
    return "Focus Control deviation";
  }
  if (value.includes("chess")) return "Pattern Recognition or Strategic Thinking";
  if (value.includes("drawing")) return "Pattern Recognition or Self-Reliance";
  if (value.includes("coding")) return "Strategic Thinking or Self-Reliance";
  if (value.includes("reading")) return "Retention";
  if (value.includes("chore") || value.includes("clean")) return "Self-Reliance";
  if (category === "Recovery") return "Composure";
  return "Context review required";
}

export default function ActivityLogPage() {
  const { activityLogs, submitActivityLog } = usePrototypeState();
  const [activityName, setActivityName] = useState("Chess tactics");
  const [category, setCategory] = useState("Skill Development");
  const [intent, setIntent] = useState("Deliberate Practice");
  const [timeSpent, setTimeSpent] = useState(30);
  const [planned, setPlanned] = useState(true);
  const [replaced, setReplaced] = useState("Nothing");
  const [energy, setEnergy] = useState("Better");
  const [reflection, setReflection] = useState("");
  const [lastResult, setLastResult] = useState<string | null>(null);

  const classification = useMemo(
    () =>
      classifyActivity({
        category,
        intent,
        planned,
        replaced,
        energy,
        timeSpent,
      }),
    [category, energy, intent, planned, replaced, timeSpent],
  );
  const mappedPillar = mapPillar(activityName, category, classification.label);
  const priorityConflict = replaced !== "Nothing";
  const replacedPriority = priorityConflict ? replaced : "Nothing";
  const createsDebt =
    classification.label === "Productive Procrastination" &&
    (replaced === "Study Block" ||
      replaced === "Revision" ||
      replaced === "Physics Revision");
  const debtAmount = createsDebt ? "45 min" : "0 min";
  const classificationReason = createsDebt
    ? "The activity was unplanned, replaced a priority study block, and ended with guilt/worse energy."
    : priorityConflict
      ? "The activity replaced a scheduled priority and requires review before it can be counted as productive."
      : "No priority block was replaced, so the activity remains within the side-skill or recovery budget.";

  return (
    <AppShell>
      <SectionTitle eyebrow="Activity Log" title="Context Classification" />
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <Panel className="p-5">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const entry = submitActivityLog({
                activityName,
                category,
                intent,
                timeSpent,
                planned,
                replaced,
                energy,
                reflection,
              });
              setLastResult(`${entry.classification} / Priority conflict: ${entry.priorityConflict ? "Yes" : "No"}`);
            }}
          >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Activity name</span>
              <input value={activityName} onChange={(event) => setActivityName(event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Category</span>
              <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Study", "Skill Development", "Recovery", "Reward", "Maintenance", "Entertainment", "Other"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Intent</span>
              <select value={intent} onChange={(event) => setIntent(event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Deliberate Practice", "Recovery", "Reward", "Maintenance", "Avoidance/Escape", "Not Sure"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Time spent</span>
              <input type="number" min={0} value={timeSpent} onChange={(event) => setTimeSpent(Number(event.target.value))} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Was it planned?</span>
              <select value={planned ? "Yes" : "No"} onChange={(event) => setPlanned(event.target.value === "Yes")} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                <option>Yes</option>
                <option>No</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">What did it replace?</span>
              <select value={replaced} onChange={(event) => setReplaced(event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Nothing", "Physics Revision", "Study Block", "Revision", "Workout", "Sleep", "Recovery", "Family Work", "Other"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Energy after</span>
              <select value={energy} onChange={(event) => setEnergy(event.target.value)} className="mt-2 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none">
                {["Better", "Same", "Worse", "Guilty"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="block md:col-span-2">
              <span className="text-[10px] font-semibold uppercase text-stone-500">Reflection</span>
              <textarea value={reflection} onChange={(event) => setReflection(event.target.value)} className="mt-2 min-h-28 w-full border border-amber-900/45 bg-black p-3 text-stone-100 outline-none" />
            </label>
          </div>
          <button type="submit" className="mt-5 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100">
            Submit Activity Log
          </button>
          {lastResult ? <p className="mt-3 text-xs font-semibold uppercase text-amber-100">{lastResult}</p> : null}
          </form>
        </Panel>
        <div className="grid gap-5">
          <Panel className="p-5">
            <p className="text-[10px] font-semibold uppercase text-amber-500">Classification Preview</p>
            <p className="mt-3 text-2xl font-semibold uppercase text-stone-100">{classification.label}</p>
            <p className="mt-2 text-sm text-stone-500">Rule score: {classification.score}</p>
            <div className="mt-4 grid gap-3 border-t border-stone-800 pt-4">
              {[
                ["Priority Conflict", priorityConflict ? "Yes" : "No"],
                ["Replaced", replacedPriority],
                [
                  "Priority Debt Created",
                  createsDebt ? `${replacedPriority} - ${debtAmount}` : "No",
                ],
                ["Debt amount", createsDebt ? debtAmount : "None"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 text-xs uppercase">
                  <span className="text-stone-500">{label}</span>
                  <span className="text-right font-semibold text-stone-200">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[10px] font-semibold uppercase text-stone-500">Pillar Mapping</p>
            <p className="mt-2 text-sm uppercase text-amber-100">{mappedPillar}</p>
            <p className="mt-4 text-[10px] font-semibold uppercase text-stone-500">Classification Reason</p>
            <p className="mt-2 text-sm leading-6 text-stone-400">{classificationReason}</p>
          </Panel>
          <Panel className="p-5">
            <p className="text-[10px] font-semibold uppercase text-amber-500">Side Skill Budget</p>
            <p className="mt-3 text-sm uppercase text-stone-300">Today: 30 / 45 min used</p>
            <p className="mt-2 text-sm uppercase text-stone-300">Week: 2h / 4h used</p>
            <p className="mt-4 text-sm leading-6 text-stone-500">Side skills are allowed after priority protocol is complete.</p>
            <p className="mt-3 text-xs uppercase text-stone-500">Logged entries: {activityLogs.length}</p>
          </Panel>
        </div>
      </div>
      {createsDebt ? (
        <Panel className="mt-5 p-5">
          <Pill tone="danger">Priority Debt Created</Pill>
          <p className="mt-3 text-lg font-semibold text-amber-100">
            {replacedPriority} - {debtAmount} unpaid
          </p>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            Reason: {classificationReason}
          </p>
        </Panel>
      ) : null}
      <p className="mt-5 text-[10px] font-semibold uppercase text-amber-500">Example Classifications</p>
      <div className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {examples.map(([name, time, plan, result, mapping]) => (
          <Panel key={name} className="p-4">
            <p className="text-lg font-semibold uppercase text-stone-100">{name}</p>
            <p className="mt-2 text-xs uppercase text-stone-500">{time} / {plan}</p>
            <p className="mt-3 text-sm font-semibold uppercase text-amber-100">{result}</p>
            <p className="mt-2 text-xs uppercase text-stone-500">{mapping}</p>
            <button
              type="button"
              onClick={() => {
                setActivityName(name);
                setTimeSpent(Number.parseInt(time, 10));
                setPlanned(plan === "planned");
                setReplaced(plan.includes("replaced") ? "Study Block" : "Nothing");
                setCategory(result === "Productive Procrastination" ? "Entertainment" : "Skill Development");
                setIntent(result === "Productive Procrastination" ? "Avoidance/Escape" : "Deliberate Practice");
              }}
              className="mt-4 border border-amber-900/45 px-3 py-2 text-[10px] font-semibold uppercase text-stone-300"
            >
              Use Template
            </button>
          </Panel>
        ))}
      </div>
    </AppShell>
  );
}
