export type PillarName =
  | "Retention"
  | "Pattern Recognition"
  | "Focus Control"
  | "Physical Conditioning"
  | "Composure"
  | "Strategic Thinking"
  | "Self-Reliance";

export type ClassRank =
  | "Class D-"
  | "Class D"
  | "Class D+"
  | "Class C-"
  | "Class C"
  | "Class C+"
  | "Class B-"
  | "Class B"
  | "Class B+"
  | "Class A-"
  | "Class A";

export type DeviationName =
  | "Fatigue"
  | "Distraction"
  | "Poor Planning"
  | "Low Recall"
  | "Avoidance"
  | "Overconfidence"
  | "Other";

export type PillarScore = {
  name: PillarName;
  score: number;
};

export type Subject = {
  id: string;
  code: string;
  name: string;
  status: "Stable" | "Under Review";
  weeklyRole: string;
  momentumChain: boolean[];
  pillars: PillarScore[];
  deviations: Record<DeviationName, number>;
};

export type EvaluationResult = {
  eliteIndex: number;
  classRank: ClassRank;
  strongestPillar: PillarScore;
  weakestPillar: PillarScore;
  recommendedProtocol: string;
  pillars: PillarScore[];
};

export type ProtocolItem = {
  id: string;
  title: string;
  pillar: PillarName;
  secondaryPillar?: PillarName;
  priority: "Easy" | "Standard" | "Critical" | "Evaluation";
  estimate: string;
  status?: "pending" | "completed" | "failed" | "moved" | "reduced" | "recovery";
  scheduledFor?: string;
  feedback?: string;
  completion?: {
    minutes: number;
    proofType: "self-report" | "reflection" | "evidence" | "friend verified";
    reflection: string;
    completedAt: string;
    pointsAwarded: Partial<Record<PillarName, number>>;
  };
  failure?: {
    deviation: DeviationName;
    reason: string;
    replacedPriorityWork: boolean;
    failedAt: string;
  };
};

export type ClassGate = {
  className: ClassRank;
  minimumIndex: number;
  condition: string;
};

export type Reward = {
  id: string;
  title: string;
  requirement: string;
  condition: "momentum_10_of_14" | "class_c_no_debt" | "critical_7_days";
  claimed?: boolean;
  claimedAt?: string;
};

export type ScoreEventType =
  | "task_completed"
  | "task_failed"
  | "deviation_logged"
  | "activity_logged"
  | "priority_debt_created"
  | "priority_debt_cleared"
  | "reward_claimed"
  | "mission_submitted"
  | "mission_verified"
  | "weekly_report_generated";

export type ScoreEvent = {
  id: string;
  type: ScoreEventType;
  subjectId: string;
  createdAt: string;
  points?: Partial<Record<PillarName, number>>;
  description: string;
  metadata?: Record<string, string | number | boolean>;
};

export type DeviationLog = {
  id: string;
  subjectId: string;
  deviation: DeviationName;
  reason: string;
  source: string;
  createdAt: string;
  replacedPriorityWork?: boolean;
};

export type ActivityLog = {
  id: string;
  subjectId: string;
  activityName: string;
  category: string;
  intent: string;
  timeSpent: number;
  planned: boolean;
  replaced: string;
  energy: string;
  reflection: string;
  classification: string;
  score: number;
  mappedPillar: string;
  priorityConflict: boolean;
  createdAt: string;
};

export type PriorityDebt = {
  id: string;
  subjectId: string;
  title: string;
  reason: string;
  amount: string;
  status: "active" | "cleared";
  createdAt: string;
  clearedAt?: string;
};

export type ScheduleCalibration = {
  dayMode: string;
  usableHours: number;
  energyLevel: string;
  mainPriority: string;
  fixedEvent: string;
};

export type VerificationQueueItem = {
  id: string;
  subjectId: string;
  subjectName: string;
  source: "protocol" | "mission" | "recovery";
  sourceId: string;
  proofText: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
};

export type UnitMissionObjective = {
  id: string;
  subjectId: string;
  title: string;
  target: number;
  progress: number;
};

export type UnitMission = {
  id: string;
  title: string;
  weekOf: string;
  objectives: UnitMissionObjective[];
};

export type WeeklyReport = {
  id: string;
  weekOf: string;
  generatedAt: string;
  sections: Record<string, string>;
};

export type DerivedVariable = {
  name: DeviationName;
  incidentCount: number;
  severity: number;
  status: "Active" | "Controlled" | "Eliminated";
  trigger: string;
  damage: string;
  correction: string;
  experiment: string;
};
