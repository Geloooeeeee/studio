"use client";

import type { HeartRateReading } from "@/lib/types";
import {
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";

type HistoryChartProps = {
  readings: HeartRateReading[];
};

export default function HistoryChart({ readings }: HistoryChartProps) {
  const chartData = [...readings]
    .reverse()
    .map((r) => ({
      time: format(r.timestamp, "HH:mm"),
      date: format(r.timestamp, "MMM d"),
      bpm: r.bpm,
      baseline:
        r.analysis.calculatedBaselineBpm > 0
          ? Math.round(r.analysis.calculatedBaselineBpm)
          : null,
    }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart />
          Heart Rate History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {readings.length > 1 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={['dataMin - 10', 'dataMax + 10']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
                labelStyle={{
                  color: "hsl(var(--foreground))"
                }}
              />
              <Line
                type="monotone"
                dataKey="bpm"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ r: 4, fill: "hsl(var(--primary))" }}
                activeDot={{ r: 6 }}
                name="BPM"
              />
              <Line
                type="monotone"
                dataKey="baseline"
                stroke="hsl(var(--accent))"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Baseline"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-[250px] items-center justify-center text-center">
            <p className="text-muted-foreground">
              Add at least two readings to see your history chart.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
