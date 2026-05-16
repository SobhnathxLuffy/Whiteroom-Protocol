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
  | "Class B"
  | "Class A"
  | "Class S";

export type DeviationName =
  | "Fatigue"
  | "Distraction"
  | "Poor Planning"
  | "Low Recall"
  | "Avoidance"
  | "Overconfidence";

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
  priority: "Critical" | "Standard";
  estimate: string;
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
  unlocked: boolean;
};
