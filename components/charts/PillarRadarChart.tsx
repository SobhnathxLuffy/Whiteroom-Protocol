"use client";

import { useSyncExternalStore } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import type { PillarScore } from "@/lib/types";

export function PillarRadarChart({ data }: { data: PillarScore[] }) {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  return (
    <div className="h-80 w-full">
      {mounted ? (
        <ResponsiveContainer>
          <RadarChart data={data} outerRadius="72%">
            <PolarGrid stroke="rgba(245,158,11,0.24)" />
            <PolarAngleAxis
              dataKey="name"
              tick={{ fill: "#a8a29e", fontSize: 10 }}
            />
            <Radar
              dataKey="score"
              stroke="#f59e0b"
              fill="#f59e0b"
              fillOpacity={0.18}
            />
          </RadarChart>
        </ResponsiveContainer>
      ) : null}
    </div>
  );
}
