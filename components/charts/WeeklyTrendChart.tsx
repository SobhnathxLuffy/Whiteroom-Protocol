"use client";

import { useSyncExternalStore } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { subjects as demoSubjects, weeklyTrend } from "@/lib/mockData";
import type { Subject } from "@/lib/types";

export function WeeklyTrendChart({ subjects = demoSubjects }: { subjects?: Subject[] }) {
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  return (
    <div className="h-72 w-full">
      {mounted ? (
        <ResponsiveContainer>
          <LineChart
            data={weeklyTrend.map((item) => ({
              day: item.day,
              [subjects[0]?.name ?? "Subject 001"]: item.Sobhnath,
              [subjects[1]?.name ?? "Subject 002"]: item.Aakash,
            }))}
          >
            <CartesianGrid stroke="rgba(120,113,108,0.18)" />
            <XAxis dataKey="day" stroke="#78716c" fontSize={11} />
            <YAxis stroke="#78716c" fontSize={11} domain={[25, 95]} />
            <Tooltip
              contentStyle={{
                background: "#120d0a",
                border: "1px solid rgba(245,158,11,0.35)",
                color: "#f5f5f4",
              }}
            />
            <Line
              type="monotone"
              dataKey={subjects[0]?.name ?? "Subject 001"}
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey={subjects[1]?.name ?? "Subject 002"}
              stroke="#fb923c"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      ) : null}
    </div>
  );
}
