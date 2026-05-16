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
      { name: "Retention", score: 81 },
      { name: "Pattern Recognition", score: 88 },
      { name: "Focus Control", score: 74 },
      { name: "Physical Conditioning", score: 66 },
      { name: "Composure", score: 79 },
      { name: "Strategic Thinking", score: 91 },
      { name: "Self-Reliance", score: 84 },
    ],
    deviations: {
      Fatigue: 3,
      Distraction: 5,
      "Poor Planning": 2,
      "Low Recall": 2,
      Avoidance: 1,
      Overconfidence: 2,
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
      { name: "Retention", score: 72 },
      { name: "Pattern Recognition", score: 77 },
      { name: "Focus Control", score: 69 },
      { name: "Physical Conditioning", score: 82 },
      { name: "Composure", score: 71 },
      { name: "Strategic Thinking", score: 75 },
      { name: "Self-Reliance", score: 68 },
    ],
    deviations: {
      Fatigue: 4,
      Distraction: 3,
      "Poor Planning": 5,
      "Low Recall": 4,
      Avoidance: 3,
      Overconfidence: 1,
    },
  },
];

export const protocolItems: ProtocolItem[] = [
  {
    id: "p-001",
    title: "90-minute deep work block",
    pillar: "Focus Control",
    priority: "Critical",
    estimate: "090 min",
  },
  {
    id: "p-002",
    title: "Closed-book recall drill",
    pillar: "Retention",
    priority: "Standard",
    estimate: "030 min",
  },
  {
    id: "p-003",
    title: "Pattern log review",
    pillar: "Pattern Recognition",
    priority: "Standard",
    estimate: "025 min",
  },
  {
    id: "p-004",
    title: "Conditioning minimum",
    pillar: "Physical Conditioning",
    priority: "Critical",
    estimate: "040 min",
  },
  {
    id: "p-005",
    title: "Evening strategic audit",
    pillar: "Strategic Thinking",
    priority: "Standard",
    estimate: "020 min",
  },
];

export const classGates: ClassGate[] = [
  {
    className: "Class D",
    minimumIndex: 0,
    condition: "Baseline participation and daily protocol visibility.",
  },
  {
    className: "Class C",
    minimumIndex: 58,
    condition: "Momentum Chain above 50% and no unchecked critical item.",
  },
  {
    className: "Class B",
    minimumIndex: 70,
    condition: "Four pillars above 72 with logged deviation recovery.",
  },
  {
    className: "Class A",
    minimumIndex: 82,
    condition: "Unit Index above 78 and stable verification queue.",
  },
  {
    className: "Class S",
    minimumIndex: 92,
    condition: "Sustained elite output with no recurring dominant deviation.",
  },
];

export const rewards: Reward[] = [
  {
    id: "r-001",
    title: "Low-friction evening block",
    requirement: "Complete 10 of 14 Momentum Chain cells.",
    unlocked: true,
  },
  {
    id: "r-002",
    title: "Extended independent project window",
    requirement: "Reach Class A as a Unit.",
    unlocked: false,
  },
  {
    id: "r-003",
    title: "Protocol reduction pass",
    requirement: "Complete all Critical items for seven days.",
    unlocked: false,
  },
];

export const verificationQueue = [
  "Sobhnath: evidence required for strategic audit",
  "Aakash: recovery note pending for Low Recall",
  "Unit: pact review scheduled for next weekly report",
];

export const weeklyTrend = [
  { day: "Mon", Sobhnath: 76, Aakash: 68 },
  { day: "Tue", Sobhnath: 79, Aakash: 70 },
  { day: "Wed", Sobhnath: 75, Aakash: 67 },
  { day: "Thu", Sobhnath: 82, Aakash: 73 },
  { day: "Fri", Sobhnath: 84, Aakash: 72 },
  { day: "Sat", Sobhnath: 80, Aakash: 75 },
  { day: "Sun", Sobhnath: 86, Aakash: 74 },
];
