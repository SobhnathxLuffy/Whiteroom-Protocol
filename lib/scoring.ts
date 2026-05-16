import type { ClassRank, PillarScore, Subject } from "./types";

export function calculateEliteIndex(pillars: PillarScore[]) {
  const total = pillars.reduce((sum, pillar) => sum + pillar.score, 0);
  return Math.round(total / pillars.length);
}

export function calculateClassRank(eliteIndex: number): ClassRank {
  if (eliteIndex >= 92) return "Class S";
  if (eliteIndex >= 82) return "Class A";
  if (eliteIndex >= 70) return "Class B";
  if (eliteIndex >= 56) return "Class C+";
  if (eliteIndex >= 48) return "Class C";
  if (eliteIndex >= 42) return "Class C-";
  if (eliteIndex >= 36) return "Class D+";
  if (eliteIndex >= 28) return "Class D";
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
