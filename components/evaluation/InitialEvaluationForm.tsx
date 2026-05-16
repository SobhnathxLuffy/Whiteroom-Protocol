"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Panel } from "@/components/common/Panel";
import { Pill } from "@/components/common/Pill";
import { ProgressBar } from "@/components/common/ProgressBar";
import { buildEvaluationResult } from "@/components/state/PrototypeState";
import { pillars } from "@/lib/mockData";
import type { EvaluationResult, PillarName } from "@/lib/types";

type InitialEvaluationFormProps = {
  subjectLabel: string;
  onComplete: (result: EvaluationResult) => void;
  redirectTo?: string;
};

const questions = [
  "Current reliability",
  "Recent consistency",
  "Pressure response",
  "Independent execution",
  "Recovery quality",
];

function createDefaultAnswers() {
  return Object.fromEntries(
    pillars.map((pillar) => [pillar, [2, 2, 2, 2, 2]]),
  ) as Record<PillarName, number[]>;
}

export function InitialEvaluationForm({
  subjectLabel,
  onComplete,
  redirectTo,
}: InitialEvaluationFormProps) {
  const router = useRouter();
  const [answers, setAnswers] =
    useState<Record<PillarName, number[]>>(createDefaultAnswers);
  const [result, setResult] = useState<EvaluationResult | null>(null);

  const preview = useMemo(
    () =>
      pillars.map((pillar) => {
        const total = answers[pillar].reduce((sum, value) => sum + value, 0);
        return { name: pillar, score: Math.round((total / 20) * 100) };
      }),
    [answers],
  );

  function updateAnswer(pillar: PillarName, index: number, value: number) {
    setAnswers((current) => ({
      ...current,
      [pillar]: current[pillar].map((item, itemIndex) =>
        itemIndex === index ? value : item,
      ),
    }));
  }

  function submitEvaluation() {
    const completed = buildEvaluationResult(preview);
    setResult(completed);
    onComplete(completed);
  }

  if (result) {
    return (
      <Panel className="p-5">
        <p className="text-[10px] font-semibold uppercase text-amber-500">
          Baseline Complete
        </p>
        <h2 className="mt-2 text-2xl font-semibold uppercase text-stone-100">
          {subjectLabel}
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="border border-stone-800 bg-black/30 p-4">
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Elite Index
            </p>
            <p className="mt-3 text-4xl font-semibold text-amber-200">
              {result.eliteIndex}
            </p>
          </div>
          <div className="border border-stone-800 bg-black/30 p-4">
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Class
            </p>
            <p className="mt-3 text-4xl font-semibold text-amber-200">
              {result.classRank}
            </p>
          </div>
          <div className="border border-stone-800 bg-black/30 p-4">
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Strongest Pillar
            </p>
            <p className="mt-3 text-lg font-semibold uppercase text-stone-100">
              {result.strongestPillar.name}
            </p>
          </div>
          <div className="border border-stone-800 bg-black/30 p-4">
            <p className="text-[10px] font-semibold uppercase text-stone-500">
              Weakest Pillar
            </p>
            <p className="mt-3 text-lg font-semibold uppercase text-stone-100">
              {result.weakestPillar.name}
            </p>
          </div>
        </div>
        <div className="mt-5 border border-amber-900/35 bg-black/30 p-4">
          <p className="text-[10px] font-semibold uppercase text-stone-500">
            Recommended Starting Protocol
          </p>
          <p className="mt-2 text-sm uppercase text-amber-100">
            {result.recommendedProtocol}
          </p>
        </div>
        {redirectTo ? (
          <button
            type="button"
            onClick={() => router.push(redirectTo)}
            className="mt-5 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
          >
            Continue
          </button>
        ) : null}
      </Panel>
    );
  }

  return (
    <Panel className="p-5">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase text-amber-500">
            Initial Evaluation
          </p>
          <h2 className="mt-1 text-2xl font-semibold uppercase text-stone-100">
            {subjectLabel}
          </h2>
        </div>
        <Pill>0-4 Scale</Pill>
      </div>
      <div className="space-y-5">
        {pillars.map((pillar) => (
          <div key={pillar} className="border border-stone-800 bg-black/25 p-4">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-semibold uppercase text-stone-100">
                {pillar}
              </h3>
              <div className="w-full sm:w-52">
                <ProgressBar
                  value={preview.find((item) => item.name === pillar)?.score ?? 0}
                />
              </div>
            </div>
            <div className="grid gap-3">
              {questions.map((question, index) => (
                <label
                  key={`${pillar}-${question}`}
                  className="grid gap-2 md:grid-cols-[180px_1fr_32px] md:items-center"
                >
                  <span className="text-xs uppercase text-stone-500">
                    {question}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={answers[pillar][index]}
                    onChange={(event) =>
                      updateAnswer(pillar, index, Number(event.target.value))
                    }
                    className="accent-amber-500"
                  />
                  <span className="text-sm font-semibold text-amber-200">
                    {answers[pillar][index]}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={submitEvaluation}
        className="mt-5 border border-amber-500/60 bg-amber-500/15 px-4 py-3 text-xs font-semibold uppercase text-amber-100"
      >
        Submit Baseline
      </button>
    </Panel>
  );
}
