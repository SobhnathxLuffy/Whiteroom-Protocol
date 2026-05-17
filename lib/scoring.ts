import type { ClassRank, PillarName, PillarScore, ProtocolItem, Subject } from "./types";

export function calculateEliteIndex(pillars: PillarScore[]) {
  const total = pillars.reduce((sum, pillar) => sum + pillar.score, 0);
  return Math.round(total / pillars.length);
}

export function calculateClassRank(eliteIndex: number): ClassRank {
  if (eliteIndex >= 95) return "Class A";
  if (eliteIndex >= 90) return "Class A-";
  if (eliteIndex >= 84) return "Class B+";
  if (eliteIndex >= 77) return "Class B";
  if (eliteIndex >= 70) return "Class B-";
  if (eliteIndex >= 60) return "Class C+";
  if (eliteIndex >= 50) return "Class C";
  if (eliteIndex >= 40) return "Class C-";
  if (eliteIndex >= 30) return "Class D+";
  if (eliteIndex >= 20) return "Class D";
  return "Class D-";
}

export function calculateUnitIndex(subjects: Subject[]) {
  const total = subjects.reduce(
    (sum, subject) => sum + calculateEliteIndex(subject.pillars),
    0,
  );
  return Math.round(total / subjects.length);
}

export function getWeakestPillar(subject: Subject) {
  return [...subject.pillars].sort((a, b) => a.score - b.score)[0];
}

export function getDominantDeviation(subject: Subject) {
  return Object.entries(subject.deviations).sort((a, b) => b[1] - a[1])[0];
}

export function getDifficultyPoints(item: ProtocolItem) {
  const primary = item.pillar;
  const secondary = item.secondaryPillar;
  const points: Partial<Record<PillarName, number>> = {};

  if (item.priority === "Easy") {
    points[primary] = 1;
  }
  if (item.priority === "Standard") {
    points[primary] = 2;
    if (secondary) points[secondary] = 1;
  }
  if (item.priority === "Critical") {
    points[primary] = 3;
    if (secondary) points[secondary] = 1;
  }
  if (item.priority === "Evaluation") {
    points[primary] = 5;
    if (secondary) points[secondary] = 2;
  }

  return points;
}

export function applyDailyCaps({
  requested,
  alreadyAwarded,
}: {
  requested: Partial<Record<PillarName, number>>;
  alreadyAwarded: Partial<Record<PillarName, number>>;
}) {
  const capped: Partial<Record<PillarName, number>> = {};
  let total = Object.values(alreadyAwarded).reduce((sum, value) => sum + (value ?? 0), 0);

  for (const [pillar, value] of Object.entries(requested) as [PillarName, number][]) {
    const pillarTotal = alreadyAwarded[pillar] ?? 0;
    const pillarRoom = Math.max(0, 6 - pillarTotal);
    const totalRoom = Math.max(0, 15 - total);
    const awarded = Math.min(value, pillarRoom, totalRoom);
    if (awarded > 0) {
      capped[pillar] = awarded;
      total += awarded;
    }
  }

  return capped;
}
