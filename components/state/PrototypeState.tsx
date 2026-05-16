"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { subjects as demoSubjects } from "@/lib/mockData";
import {
  calculateClassRank,
  calculateEliteIndex,
  getWeakestPillar,
} from "@/lib/scoring";
import type { EvaluationResult, PillarScore, Subject } from "@/lib/types";

type PrototypeState = {
  demoMode: boolean;
  setDemoMode: (value: boolean) => void;
  currentEvaluation: EvaluationResult | null;
  friendEvaluation: EvaluationResult | null;
  unitName: string | null;
  inviteCode: string | null;
  setCurrentEvaluation: (result: EvaluationResult) => void;
  setFriendEvaluation: (result: EvaluationResult) => void;
  createUnit: (name: string) => void;
  activeSubjects: Subject[];
  hasCurrentEvaluation: boolean;
  hasUnit: boolean;
  hasFriend: boolean;
};

const PrototypeContext = createContext<PrototypeState | null>(null);

function makeResultSubject(
  result: EvaluationResult,
  code: string,
  name: string,
): Subject {
  return {
    id: code === "Subject 001" ? "current-subject" : "friend-subject",
    code,
    name,
    status: result.eliteIndex >= 58 ? "Stable" : "Under Review",
    weeklyRole: code === "Subject 001" ? "Primary Subject" : "Invited Subject",
    momentumChain: [
      true,
      true,
      false,
      true,
      false,
      true,
      true,
      false,
      true,
      true,
      false,
      true,
      false,
      true,
    ],
    pillars: result.pillars,
    deviations: {
      Fatigue: 1,
      Distraction: 2,
      "Poor Planning": 1,
      "Low Recall": 1,
      Avoidance: 1,
      Overconfidence: 0,
    },
  };
}

function createInviteCode(unitName: string) {
  const seed = unitName.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 2);
  return `${seed || "D0"}2-7X9K`;
}

export function buildEvaluationResult(pillars: PillarScore[]): EvaluationResult {
  const eliteIndex = calculateEliteIndex(pillars);
  const strongestPillar = [...pillars].sort((a, b) => b.score - a.score)[0];
  const weakestPillar = getWeakestPillar({
    id: "evaluation",
    code: "Subject",
    name: "Evaluation",
    status: "Stable",
    weeklyRole: "Pending",
    momentumChain: [],
    pillars,
    deviations: {
      Fatigue: 0,
      Distraction: 0,
      "Poor Planning": 0,
      "Low Recall": 0,
      Avoidance: 0,
      Overconfidence: 0,
    },
  });

  return {
    eliteIndex,
    classRank: calculateClassRank(eliteIndex),
    strongestPillar,
    weakestPillar,
    recommendedProtocol:
      weakestPillar.score < 55
        ? `Minimum Protocol with ${weakestPillar.name} reinforcement`
        : `${weakestPillar.name} stabilization block plus daily review`,
    pillars,
  };
}

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [demoMode, setDemoMode] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] =
    useState<EvaluationResult | null>(null);
  const [friendEvaluation, setFriendEvaluation] =
    useState<EvaluationResult | null>(null);
  const [unitName, setUnitName] = useState<string | null>(null);
  const [inviteCode, setInviteCode] = useState<string | null>(null);

  const activeSubjects = useMemo(() => {
    if (demoMode) return demoSubjects;
    if (!currentEvaluation) return [];

    const current = makeResultSubject(
      currentEvaluation,
      "Subject 001",
      "Current Subject",
    );

    if (!friendEvaluation) return [current];

    return [
      current,
      makeResultSubject(friendEvaluation, "Subject 002", "Invited Subject"),
    ];
  }, [currentEvaluation, demoMode, friendEvaluation]);

  return (
    <PrototypeContext.Provider
      value={{
        demoMode,
        setDemoMode,
        currentEvaluation,
        friendEvaluation,
        unitName,
        inviteCode,
        setCurrentEvaluation,
        setFriendEvaluation,
        createUnit: (name) => {
          setUnitName(name);
          setInviteCode(createInviteCode(name));
        },
        activeSubjects,
        hasCurrentEvaluation: Boolean(currentEvaluation),
        hasUnit: Boolean(unitName),
        hasFriend: Boolean(friendEvaluation) || demoMode,
      }}
    >
      {children}
    </PrototypeContext.Provider>
  );
}

export function usePrototypeState() {
  const state = useContext(PrototypeContext);
  if (!state) {
    throw new Error("usePrototypeState must be used inside PrototypeProvider");
  }
  return state;
}
