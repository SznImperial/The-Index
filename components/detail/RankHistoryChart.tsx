"use client";

import { useMemo } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface RankHistoryChartProps {
  history: { date: string; rank: number }[];
}

export function RankHistoryChart({ history }: RankHistoryChartProps) {
  // Recharts needs data sorted chronologically
  const chartData = useMemo(() => {
    return [...history].reverse().map(item => ({
      ...item,
      // For charting, we invert the rank so that 1 is at the top of the chart
      // We'll map this back in the tick formatter and tooltip
      displayRank: 101 - item.rank,
      formattedDate: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }));
  }, [history]);

  return (
    <div className="flex flex-col gap-6 rounded-xl border border-surface-raised bg-surface p-6 md:p-8">
      <h2 className="font-display text-2xl font-semibold text-text">Rank History</h2>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRank" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(201,168,106)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="rgb(201,168,106)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="formattedDate" 
              stroke="var(--text-muted)" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              minTickGap={30}
            />
            <YAxis 
              stroke="var(--text-muted)" 
              fontSize={12} 
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${101 - value}`} // Reverse the formatting
              domain={[1, 100]} // 100 is rank 1, 1 is rank 100 in displayRank
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-lg border border-surface-raised bg-bg p-3 shadow-xl">
                      <p className="mb-1 text-xs text-text-muted">{payload[0].payload.formattedDate}</p>
                      <p className="font-mono text-sm font-medium text-accent-gold">
                        Rank: {101 - (payload[0].value as number)}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area 
              type="monotone" 
              dataKey="displayRank" 
              stroke="var(--accent-gold)" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorRank)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
