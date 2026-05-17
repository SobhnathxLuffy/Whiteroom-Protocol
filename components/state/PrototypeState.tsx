"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultProtocolItems,
  rewards as demoRewards,
  subjects as demoSubjects,
} from "@/lib/mockData";
import {
  applyDailyCaps,
  calculateClassRank,
  calculateEliteIndex,
  getDifficultyPoints,
  getWeakestPillar,
} from "@/lib/scoring";
import type {
  ActivityLog,
  DeviationLog,
  DeviationName,
  EvaluationResult,
  PillarName,
  PillarScore,
  PriorityDebt,
  ProtocolItem,
  Reward,
  ScheduleCalibration,
  ScoreEvent,
  Subject,
  UnitMission,
  VerificationQueueItem,
  WeeklyReport,
} from "@/lib/types";

const STORAGE_KEY = "whiteroom-prototype-state-v2";
const today = () => new Date().toISOString().slice(0, 10);
const now = () => new Date().toISOString();
const id = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

type CompletePayload = {
  minutes: number;
  proofType: "self-report" | "reflection" | "evidence" | "friend verified";
  reflection: string;
};

type FailPayload = {
  deviation: DeviationName;
  reason: string;
  replacedPriorityWork: boolean;
};

type ActivityPayload = Omit<
  ActivityLog,
  "id" | "subjectId" | "classification" | "score" | "mappedPillar" | "priorityConflict" | "createdAt"
>;

type AppState = {
  demoMode: boolean;
  activeSubjectId: string;
  subjects: Subject[];
  protocolItems: ProtocolItem[];
  scheduleCalibration: ScheduleCalibration;
  activityLogs: ActivityLog[];
  deviationLogs: DeviationLog[];
  priorityDebts: PriorityDebt[];
  scoreEvents: ScoreEvent[];
  unitMissions: UnitMission[];
  verificationQueue: VerificationQueueItem[];
  rewards: Reward[];
  weeklyReports: WeeklyReport[];
  currentEvaluation: EvaluationResult | null;
  friendEvaluation: EvaluationResult | null;
  unitName: string | null;
  inviteCode: string | null;
};

type PrototypeState = AppState & {
  setDemoMode: (value: boolean) => void;
  setActiveSubjectId: (id: string) => void;
  setCurrentEvaluation: (result: EvaluationResult) => void;
  setFriendEvaluation: (result: EvaluationResult) => void;
  createUnit: (name: string) => void;
  activeSubjects: Subject[];
  hasCurrentEvaluation: boolean;
  hasUnit: boolean;
  hasFriend: boolean;
  completeProtocolItem: (itemId: string, payload: CompletePayload) => string;
  failProtocolItem: (itemId: string, payload: FailPayload) => string;
  resetProtocolItem: (itemId: string) => void;
  generateProtocol: (calibration: ScheduleCalibration, customItems?: ProtocolItem[]) => void;
  scheduleAction: (itemId: string, action: string) => void;
  submitActivityLog: (payload: ActivityPayload) => ActivityLog;
  clearPriorityDebt: (debtId?: string) => void;
  submitMissionProof: (objectiveId: string, proofText: string) => void;
  reviewVerification: (itemId: string, status: "approved" | "rejected") => void;
  claimReward: (rewardId: string) => void;
  generateWeeklyReport: () => WeeklyReport;
};

const PrototypeContext = createContext<PrototypeState | null>(null);

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function createInviteCode(unitName: string) {
  const seed = unitName.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 2);
  return `${seed || "D0"}2-7X9K`;
}

function makeResultSubject(result: EvaluationResult, code: string, name: string): Subject {
  return {
    id: code === "Subject 001" ? "current-subject" : "friend-subject",
    code,
    name,
    status: result.eliteIndex >= 42 ? "Stable" : "Under Review",
    weeklyRole: code === "Subject 001" ? "Primary Subject" : "Invited Subject",
    momentumChain: [true, true, false, true, false, true, true, false, true, true, false, true, false, true],
    pillars: result.pillars,
    deviations: {
      Fatigue: 0,
      Distraction: 0,
      "Poor Planning": 0,
      "Low Recall": 0,
      Avoidance: 0,
      Overconfidence: 0,
      Other: 0,
    },
  };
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
      Other: 0,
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

function baseState(): AppState {
  const subjects = clone(demoSubjects);
  return {
    demoMode: true,
    activeSubjectId: subjects[0]?.id ?? "",
    subjects,
    protocolItems: clone(defaultProtocolItems),
    scheduleCalibration: {
      dayMode: "Normal Day",
      usableHours: 6.5,
      energyLevel: "Medium",
      mainPriority: "Physics Revision",
      fixedEvent: "Coaching commute",
    },
    activityLogs: [],
    deviationLogs: [],
    priorityDebts: [
      {
        id: "debt-demo-1",
        subjectId: subjects[0]?.id ?? "sobhnath",
        title: "Physics Revision",
        reason: "Moved twice / replaced by chess",
        amount: "45 min",
        status: "active",
        createdAt: now(),
      },
    ],
    scoreEvents: [],
    unitMissions: [
      {
        id: "mission-focus",
        title: "Focus Stabilization",
        weekOf: today(),
        objectives: [
          { id: "obj-1", subjectId: subjects[0]?.id ?? "sobhnath", title: "Complete 4 no-phone focus blocks.", target: 4, progress: 0 },
          { id: "obj-2", subjectId: subjects[1]?.id ?? "aakash", title: "Submit proof for 4 protocol items.", target: 4, progress: 0 },
          { id: "obj-3", subjectId: subjects[0]?.id ?? "sobhnath", title: "No unlogged zero-days.", target: 1, progress: 0 },
          { id: "obj-4", subjectId: subjects[1]?.id ?? "aakash", title: "Complete weekly pact review.", target: 1, progress: 0 },
        ],
      },
    ],
    verificationQueue: [],
    rewards: clone(demoRewards),
    weeklyReports: [],
    currentEvaluation: null,
    friendEvaluation: null,
    unitName: "WHITEROOM Demo Unit",
    inviteCode: "WH2-7X9K",
  };
}

function classifyActivity(payload: ActivityPayload) {
  let score = 0;
  if (payload.planned) score += 2;
  if (payload.category === "Skill Development" && payload.intent === "Deliberate Practice") score += 2;
  if (payload.intent === "Recovery" && payload.energy === "Better") score += 2;
  if (payload.replaced === "Nothing") score += 2;
  if (payload.energy === "Better") score += 1;
  if (payload.replaced === "Study Block" || payload.replaced === "Revision") score -= 3;
  if (payload.intent === "Avoidance/Escape") score -= 3;
  if (payload.energy === "Guilty" || payload.energy === "Worse") score -= 2;
  if (payload.timeSpent > 90 && !payload.planned) score -= 2;

  if (score >= 5) return { score, label: "Productive Skill Work" };
  if (score >= 1) return { score, label: "Neutral / Recovery" };
  if (score >= -1) return { score, label: "Suspicious" };
  return { score, label: "Productive Procrastination" };
}

function mapPillar(activityName: string, category: string, classification: string) {
  const value = activityName.toLowerCase();
  if (classification === "Productive Procrastination") return "Focus Control deviation";
  if (value.includes("chess")) return "Pattern Recognition or Strategic Thinking";
  if (value.includes("drawing")) return "Pattern Recognition or Self-Reliance";
  if (value.includes("coding")) return "Strategic Thinking or Self-Reliance";
  if (value.includes("reading")) return "Retention";
  if (value.includes("clean")) return "Self-Reliance";
  if (category === "Recovery") return "Composure";
  return "Context review required";
}

function protocolForCalibration(calibration: ScheduleCalibration): ProtocolItem[] {
  const date = today();
  const make = (
    suffix: string,
    title: string,
    pillar: PillarName,
    priority: ProtocolItem["priority"],
    estimate: string,
    secondaryPillar?: PillarName,
  ): ProtocolItem => ({
    id: `p-${date}-${suffix}`,
    title,
    pillar,
    secondaryPillar,
    priority,
    estimate,
    status: "pending",
    scheduledFor: date,
  });

  if (calibration.dayMode === "Low Energy Day") {
    return [
      make("low-1", "25-Minute Focus Minimum", "Focus Control", "Standard", "025 min", "Composure"),
      make("low-2", "10-Minute Walk / Reset", "Physical Conditioning", "Easy", "010 min", "Composure"),
      make("low-3", "10-Minute Revision", "Retention", "Easy", "010 min"),
      make("low-4", "Night Evaluation", "Strategic Thinking", "Evaluation", "015 min", "Self-Reliance"),
    ];
  }
  if (calibration.dayMode === "Outside/Travel Day") {
    return [
      make("travel-1", "10-Minute Recall", "Retention", "Easy", "010 min"),
      make("travel-2", "5-Minute Formula Review", "Pattern Recognition", "Easy", "005 min"),
      make("travel-3", "Night Log", "Strategic Thinking", "Standard", "010 min", "Self-Reliance"),
    ];
  }
  if (calibration.dayMode === "High Performance Day") {
    return [
      make("high-1", "Deep Work Block 1", "Focus Control", "Critical", "090 min", "Pattern Recognition"),
      make("high-2", "Deep Work Block 2", "Focus Control", "Critical", "090 min", "Strategic Thinking"),
      make("high-3", "Revision Block", "Retention", "Standard", "045 min", "Pattern Recognition"),
      make("high-4", "Physical Conditioning", "Physical Conditioning", "Critical", "040 min", "Composure"),
      make("high-5", "Night Evaluation", "Strategic Thinking", "Evaluation", "020 min", "Self-Reliance"),
    ];
  }
  return [
    make("normal-1", "Focused Study Block", "Focus Control", "Critical", "090 min", "Pattern Recognition"),
    make("normal-2", "Physical Activation", "Physical Conditioning", "Standard", "030 min", "Composure"),
    make("normal-3", "Revision Minimum", "Retention", "Standard", "030 min", "Strategic Thinking"),
    make("normal-4", "Night Evaluation", "Strategic Thinking", "Evaluation", "020 min", "Self-Reliance"),
  ];
}

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const fallback = baseState();
    if (typeof window === "undefined") return fallback;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return fallback;
      try {
        return { ...fallback, ...JSON.parse(stored) };
      } catch {
        return fallback;
      }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const activeSubjects = useMemo(() => {
    if (state.demoMode) return state.subjects;
    if (!state.currentEvaluation) return [];
    const current = makeResultSubject(state.currentEvaluation, "Subject 001", "Current Subject");
    if (!state.friendEvaluation) return [current];
    return [current, makeResultSubject(state.friendEvaluation, "Subject 002", "Invited Subject")];
  }, [state.currentEvaluation, state.demoMode, state.friendEvaluation, state.subjects]);

  function addEvent(draft: AppState, event: Omit<ScoreEvent, "id" | "createdAt">) {
    draft.scoreEvents.unshift({ ...event, id: id("event"), createdAt: now() });
  }

  const value: PrototypeState = {
    ...state,
    activeSubjects,
    hasCurrentEvaluation: Boolean(state.currentEvaluation) || state.demoMode,
    hasUnit: Boolean(state.unitName) || state.demoMode,
    hasFriend: Boolean(state.friendEvaluation) || state.demoMode,
    setDemoMode: (demoMode) => setState((current) => ({ ...current, demoMode })),
    setActiveSubjectId: (activeSubjectId) => setState((current) => ({ ...current, activeSubjectId })),
    setCurrentEvaluation: (result) =>
      setState((current) => ({
        ...current,
        currentEvaluation: result,
        subjects: current.demoMode ? current.subjects : [makeResultSubject(result, "Subject 001", "Current Subject")],
        activeSubjectId: current.activeSubjectId || "current-subject",
      })),
    setFriendEvaluation: (result) =>
      setState((current) => ({
        ...current,
        friendEvaluation: result,
        subjects: current.demoMode ? current.subjects : [
          ...current.subjects.filter((subject) => subject.id !== "friend-subject"),
          makeResultSubject(result, "Subject 002", "Invited Subject"),
        ],
      })),
    createUnit: (name) => setState((current) => ({ ...current, unitName: name, inviteCode: createInviteCode(name) })),
    completeProtocolItem: (itemId, payload) => {
      let feedback = "";
      setState((current) => {
        const draft = clone(current);
        const subjectId = draft.activeSubjectId || draft.subjects[0]?.id;
        const item = draft.protocolItems.find((protocolItem) => protocolItem.id === itemId);
        const subject = draft.subjects.find((candidate) => candidate.id === subjectId);
        if (!item || !subject) return current;
        const dayEvents = draft.scoreEvents.filter((event) => event.type === "task_completed" && event.createdAt.slice(0, 10) === today());
        const alreadyAwarded: Partial<Record<PillarName, number>> = {};
        for (const event of dayEvents) {
          for (const [pillar, points] of Object.entries(event.points ?? {}) as [PillarName, number][]) {
            alreadyAwarded[pillar] = (alreadyAwarded[pillar] ?? 0) + points;
          }
        }
        const points = applyDailyCaps({ requested: getDifficultyPoints(item), alreadyAwarded });
        subject.pillars = subject.pillars.map((pillar) => ({
          ...pillar,
          score: Math.min(100, pillar.score + (points[pillar.name] ?? 0)),
        }));
        item.status = "completed";
        item.completion = { ...payload, completedAt: now(), pointsAwarded: points };
        feedback = Object.entries(points).map(([pillar, value]) => `+${value} ${pillar}`).join(" / ") || "Daily cap reached";
        item.feedback = feedback;
        addEvent(draft, {
          type: "task_completed",
          subjectId,
          points,
          description: `Completed ${item.title}`,
          metadata: { itemId, minutes: payload.minutes, proofType: payload.proofType },
        });
        if (payload.proofType !== "self-report" || payload.reflection.trim()) {
          draft.verificationQueue.unshift({
            id: id("verify"),
            subjectId,
            subjectName: subject.name,
            source: "protocol",
            sourceId: itemId,
            proofText: payload.reflection || `${item.title} completed with ${payload.proofType}.`,
            status: "pending",
            createdAt: now(),
          });
        }
        return draft;
      });
      return feedback;
    },
    failProtocolItem: (itemId, payload) => {
      let feedback = "";
      setState((current) => {
        const draft = clone(current);
        const subjectId = draft.activeSubjectId || draft.subjects[0]?.id;
        const item = draft.protocolItems.find((protocolItem) => protocolItem.id === itemId);
        const subject = draft.subjects.find((candidate) => candidate.id === subjectId);
        if (!item || !subject) return current;
        item.status = "failed";
        item.failure = { ...payload, failedAt: now() };
        feedback = `Deviation logged: ${payload.deviation}. No score gained.`;
        item.feedback = feedback;
        subject.deviations[payload.deviation] = (subject.deviations[payload.deviation] ?? 0) + 1;
        const deviationLog: DeviationLog = {
          id: id("deviation"),
          subjectId,
          deviation: payload.deviation,
          reason: payload.reason,
          source: item.title,
          createdAt: now(),
          replacedPriorityWork: payload.replacedPriorityWork,
        };
        draft.deviationLogs.unshift(deviationLog);
        addEvent(draft, { type: "task_failed", subjectId, description: `Failed ${item.title}`, metadata: { itemId } });
        addEvent(draft, { type: "deviation_logged", subjectId, description: feedback, metadata: { deviation: payload.deviation } });
        return draft;
      });
      return feedback;
    },
    resetProtocolItem: (itemId) =>
      setState((current) => ({
        ...current,
        protocolItems: current.protocolItems.map((item) =>
          item.id === itemId ? { ...item, status: "pending", completion: undefined, failure: undefined, feedback: undefined } : item,
        ),
      })),
    generateProtocol: (calibration, customItems) =>
      setState((current) => ({
        ...current,
        scheduleCalibration: calibration,
        protocolItems: customItems?.length ? customItems : protocolForCalibration(calibration),
      })),
    scheduleAction: (itemId, action) => {
      if (action === "Complete") {
        value.completeProtocolItem(itemId, { minutes: 25, proofType: "self-report", reflection: "Completed from schedule controls." });
        return;
      }
      if (action === "Fail") {
        value.failProtocolItem(itemId, { deviation: "Poor Planning", reason: "Failed from schedule controls.", replacedPriorityWork: false });
        return;
      }
      setState((current) => ({
        ...current,
        protocolItems: current.protocolItems.map((item) =>
          item.id === itemId
            ? {
                ...item,
                status: action === "Move Later" ? "moved" : action === "Reduce" ? "reduced" : "recovery",
                feedback: action,
              }
            : item,
        ),
      }));
    },
    submitActivityLog: (payload) => {
      const classified = classifyActivity(payload);
      const priorityConflict = payload.replaced !== "Nothing";
      const entry: ActivityLog = {
        ...payload,
        id: id("activity"),
        subjectId: state.activeSubjectId || state.subjects[0]?.id,
        classification: classified.label,
        score: classified.score,
        mappedPillar: mapPillar(payload.activityName, payload.category, classified.label),
        priorityConflict,
        createdAt: now(),
      };
      setState((current) => {
        const draft = clone(current);
        draft.activityLogs.unshift(entry);
        addEvent(draft, { type: "activity_logged", subjectId: entry.subjectId, description: `Logged ${entry.activityName}`, metadata: { classification: entry.classification } });
        if (entry.classification === "Productive Procrastination" && (entry.replaced === "Study Block" || entry.replaced === "Revision")) {
          const debt: PriorityDebt = {
            id: id("debt"),
            subjectId: entry.subjectId,
            title: entry.replaced,
            reason: `${entry.activityName} replaced priority work`,
            amount: `${Math.max(25, entry.timeSpent)} min`,
            status: "active",
            createdAt: now(),
          };
          draft.priorityDebts.unshift(debt);
          addEvent(draft, { type: "priority_debt_created", subjectId: entry.subjectId, description: `${debt.title} debt created`, metadata: { debtId: debt.id } });
        }
        return draft;
      });
      return entry;
    },
    clearPriorityDebt: (debtId) =>
      setState((current) => {
        const draft = clone(current);
        const debt = draft.priorityDebts.find((item) => item.status === "active" && (!debtId || item.id === debtId));
        if (!debt) return current;
        debt.status = "cleared";
        debt.clearedAt = now();
        addEvent(draft, { type: "priority_debt_cleared", subjectId: debt.subjectId, description: `${debt.title} debt cleared`, metadata: { debtId: debt.id } });
        return draft;
      }),
    submitMissionProof: (objectiveId, proofText) =>
      setState((current) => {
        const draft = clone(current);
        const objective = draft.unitMissions.flatMap((mission) => mission.objectives).find((item) => item.id === objectiveId);
        const subject = draft.subjects.find((item) => item.id === objective?.subjectId);
        if (!objective || !subject) return current;
        draft.verificationQueue.unshift({
          id: id("verify"),
          subjectId: subject.id,
          subjectName: subject.name,
          source: "mission",
          sourceId: objectiveId,
          proofText,
          status: "pending",
          createdAt: now(),
        });
        addEvent(draft, { type: "mission_submitted", subjectId: subject.id, description: `Mission proof submitted: ${objective.title}`, metadata: { objectiveId } });
        return draft;
      }),
    reviewVerification: (itemId, status) =>
      setState((current) => {
        const draft = clone(current);
        const item = draft.verificationQueue.find((candidate) => candidate.id === itemId);
        if (!item) return current;
        item.status = status;
        item.reviewedAt = now();
        item.reviewedBy = draft.subjects.find((subject) => subject.id !== item.subjectId)?.name ?? "Other subject";
        if (status === "approved" && item.source === "mission") {
          for (const mission of draft.unitMissions) {
            const objective = mission.objectives.find((candidate) => candidate.id === item.sourceId);
            if (objective) objective.progress = Math.min(objective.target, objective.progress + 1);
          }
        }
        if (status === "approved") addEvent(draft, { type: "mission_verified", subjectId: item.subjectId, description: `${item.source} proof approved`, metadata: { sourceId: item.sourceId } });
        return draft;
      }),
    claimReward: (rewardId) =>
      setState((current) => {
        const draft = clone(current);
        const reward = draft.rewards.find((item) => item.id === rewardId);
        if (!reward || reward.claimed) return current;
        reward.claimed = true;
        reward.claimedAt = now();
        addEvent(draft, { type: "reward_claimed", subjectId: draft.activeSubjectId, description: `${reward.title} claimed`, metadata: { rewardId } });
        return draft;
      }),
    generateWeeklyReport: () => {
      const events = state.scoreEvents;
      const completed = events.filter((event) => event.type === "task_completed").length;
      const failed = events.filter((event) => event.type === "task_failed").length;
      const totalScore = events.reduce((sum, event) => sum + Object.values(event.points ?? {}).reduce((inner, value) => inner + (value ?? 0), 0), 0);
      const pillarTotals = events.reduce<Record<string, number>>((acc, event) => {
        for (const [pillar, points] of Object.entries(event.points ?? {})) acc[pillar] = (acc[pillar] ?? 0) + (points ?? 0);
        return acc;
      }, {});
      const biggestPillar = Object.entries(pillarTotals).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "No pillar movement yet";
      const commonVariable = Object.entries(
        state.deviationLogs.reduce<Record<string, number>>((acc, log) => {
          acc[log.deviation] = (acc[log.deviation] ?? 0) + 1;
          return acc;
        }, {}),
      ).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "No variable logged";
      const unitMission = state.unitMissions[0];
      const missionProgress = unitMission
        ? `${unitMission.objectives.reduce((sum, item) => sum + item.progress, 0)} / ${unitMission.objectives.reduce((sum, item) => sum + item.target, 0)} objectives`
        : "No mission";
      const report: WeeklyReport = {
        id: id("report"),
        weekOf: today(),
        generatedAt: now(),
        sections: {
          "Tasks Completed": String(completed),
          "Tasks Failed": String(failed),
          "Total Score Gained": String(totalScore),
          "Biggest Pillar Improvement": biggestPillar,
          "Most Common Variable": commonVariable,
          "Priority Debt": `${state.priorityDebts.filter((debt) => debt.status === "active").length} active / ${events.filter((event) => event.type === "priority_debt_cleared").length} cleared`,
          "Rewards Claimed": String(events.filter((event) => event.type === "reward_claimed").length),
          "Unit Mission Status": missionProgress,
          "Class Movement": `Current unit class ${calculateClassRank(Math.round(state.subjects.reduce((sum, subject) => sum + calculateEliteIndex(subject.pillars), 0) / Math.max(1, state.subjects.length)))}`,
          "Next Week Focus": commonVariable === "No variable logged" ? "Generate enough logged evidence for review." : `Reduce ${commonVariable} incidents before adding optional work.`,
        },
      };
      setState((current) => {
        const draft = clone(current);
        draft.weeklyReports.unshift(report);
        addEvent(draft, { type: "weekly_report_generated", subjectId: draft.activeSubjectId, description: "Weekly report generated", metadata: { reportId: report.id } });
        return draft;
      });
      return report;
    },
  };

  return <PrototypeContext.Provider value={value}>{children}</PrototypeContext.Provider>;
}

export function usePrototypeState() {
  const state = useContext(PrototypeContext);
  if (!state) throw new Error("usePrototypeState must be used inside PrototypeProvider");
  return state;
}
