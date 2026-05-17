import type { ClassGate, ProtocolItem, Reward, Subject } from "./types";

export const pillars = [
  "Retention",
  "Pattern Recognition",
  "Focus Control",
  "Physical Conditioning",
  "Composure",
  "Strategic Thinking",
  "Self-Reliance",
] as const;

export const subjects: Subject[] = [
  {
    id: "sobhnath",
    code: "Subject 001",
    name: "Sobhnath",
    status: "Stable",
    weeklyRole: "Primary Strategist",
    momentumChain: [
      true,
      true,
      false,
      true,
      true,
      true,
      false,
      true,
      true,
      true,
      true,
      false,
      true,
      true,
    ],
    pillars: [
      { name: "Retention", score: 44 },
      { name: "Pattern Recognition", score: 49 },
      { name: "Focus Control", score: 35 },
      { name: "Physical Conditioning", score: 38 },
      { name: "Composure", score: 41 },
      { name: "Strategic Thinking", score: 47 },
      { name: "Self-Reliance", score: 40 },
    ],
    deviations: {
      Fatigue: 3,
      Distraction: 5,
      "Poor Planning": 2,
      "Low Recall": 2,
      Avoidance: 1,
      Overconfidence: 2,
      Other: 0,
    },
  },
  {
    id: "aakash",
    code: "Subject 002",
    name: "Aakash",
    status: "Under Review",
    weeklyRole: "Execution Controller",
    momentumChain: [
      true,
      false,
      true,
      true,
      false,
      true,
      true,
      false,
      true,
      true,
      false,
      true,
      true,
      false,
    ],
    pillars: [
      { name: "Retention", score: 35 },
      { name: "Pattern Recognition", score: 41 },
      { name: "Focus Control", score: 31 },
      { name: "Physical Conditioning", score: 44 },
      { name: "Composure", score: 34 },
      { name: "Strategic Thinking", score: 37 },
      { name: "Self-Reliance", score: 30 },
    ],
    deviations: {
      Fatigue: 4,
      Distraction: 3,
      "Poor Planning": 5,
      "Low Recall": 4,
      Avoidance: 3,
      Overconfidence: 1,
      Other: 0,
    },
  },
];

export const protocolItems: ProtocolItem[] = [
  {
    id: "p-001",
    title: "90-minute deep work block",
    pillar: "Focus Control",
    secondaryPillar: "Pattern Recognition",
    priority: "Critical",
    estimate: "090 min",
    status: "pending",
  },
  {
    id: "p-002",
    title: "Closed-book recall drill",
    pillar: "Retention",
    secondaryPillar: "Strategic Thinking",
    priority: "Standard",
    estimate: "030 min",
    status: "pending",
  },
  {
    id: "p-003",
    title: "Pattern log review",
    pillar: "Pattern Recognition",
    secondaryPillar: "Retention",
    priority: "Standard",
    estimate: "025 min",
    status: "pending",
  },
  {
    id: "p-004",
    title: "Conditioning minimum",
    pillar: "Physical Conditioning",
    secondaryPillar: "Composure",
    priority: "Critical",
    estimate: "040 min",
    status: "pending",
  },
  {
    id: "p-005",
    title: "Evening strategic audit",
    pillar: "Strategic Thinking",
    secondaryPillar: "Self-Reliance",
    priority: "Evaluation",
    estimate: "020 min",
    status: "pending",
  },
];

export const classGates: ClassGate[] = [
  {
    className: "Class D-",
    minimumIndex: 0,
    condition: "Elite Index 0-19 plus weekly gates before rank-up.",
  },
  {
    className: "Class D",
    minimumIndex: 20,
    condition: "Elite Index 20-29 plus weekly gates before rank-up.",
  },
  {
    className: "Class D+",
    minimumIndex: 30,
    condition: "Elite Index 30-39 plus weekly gates before rank-up.",
  },
  {
    className: "Class C-",
    minimumIndex: 40,
    condition: "Elite Index 40-49 plus weekly gates before rank-up.",
  },
  {
    className: "Class C",
    minimumIndex: 50,
    condition: "Elite Index 50-59 plus weekly gates before rank-up.",
  },
  {
    className: "Class C+",
    minimumIndex: 60,
    condition: "Elite Index 60-69 plus weekly gates before rank-up.",
  },
  {
    className: "Class B-",
    minimumIndex: 70,
    condition: "Elite Index 70-76 plus weekly gates before rank-up.",
  },
  {
    className: "Class B",
    minimumIndex: 77,
    condition: "Elite Index 77-83 plus weekly gates before rank-up.",
  },
  {
    className: "Class B+",
    minimumIndex: 84,
    condition: "Elite Index 84-89 plus weekly gates before rank-up.",
  },
  {
    className: "Class A-",
    minimumIndex: 90,
    condition: "Elite Index 90-94 plus weekly gates before rank-up.",
  },
  {
    className: "Class A",
    minimumIndex: 95,
    condition: "Elite Index 95-100 plus weekly gates before rank-up.",
  },
];

export const rewards: Reward[] = [
  {
    id: "r-001",
    title: "Low-Friction Evening Block",
    requirement: "Unlock if 10 of 14 momentum cells are complete.",
    condition: "momentum_10_of_14",
  },
  {
    id: "r-002",
    title: "Extended Project Window",
    requirement: "Unlock if Class C or above and no priority debt is active.",
    condition: "class_c_no_debt",
  },
  {
    id: "r-003",
    title: "Protocol Reduction Pass",
    requirement: "Unlock if all critical items are completed for seven days.",
    condition: "critical_7_days",
  },
];

export const defaultProtocolItems: ProtocolItem[] = protocolItems.map((item) => ({
  ...item,
  scheduledFor: new Date().toISOString().slice(0, 10),
}));

export const verificationQueue = [
  "Sobhnath: evidence required for strategic audit",
  "Aakash: recovery note pending for Low Recall",
  "Unit: pact review scheduled for next weekly report",
];

export const weeklyTrend = [
  { day: "Mon", Sobhnath: 38, Aakash: 32 },
  { day: "Tue", Sobhnath: 40, Aakash: 34 },
  { day: "Wed", Sobhnath: 37, Aakash: 33 },
  { day: "Thu", Sobhnath: 43, Aakash: 36 },
  { day: "Fri", Sobhnath: 42, Aakash: 35 },
  { day: "Sat", Sobhnath: 41, Aakash: 38 },
  { day: "Sun", Sobhnath: 42, Aakash: 36 },
];
