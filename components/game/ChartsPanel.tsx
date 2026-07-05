"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { TrendingUp } from "lucide-react";

import PanelHeader from "../ui/PanelHeader";
import type { ChartData } from "@/types/GameStatsType";

interface ChartsPanelProps {
  history: ChartData[];
}

export default function ChartsPanel({ history }: ChartsPanelProps) {
  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        icon={<TrendingUp size={14} />}
        title="Grid Performance"
        subtitle="Supply vs Demand"
      />

      <div className="flex-1 p-3">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={history}
            margin={{
              top: 6,
              right: 6,
              left: -24,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="supplyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              minTickGap={24}
              tick={{
                fontSize: 9,
                fill: "#94a3b8",
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              width={28}
              tick={{
                fontSize: 9,
                fill: "#94a3b8",
              }}
            />

            <Tooltip
              cursor={{
                stroke: "#cbd5e1",
                strokeDasharray: "3 3",
              }}
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #e2e8f0",
                boxShadow: "0 6px 16px rgba(15,23,42,.08)",
                fontSize: 11,
                padding: "6px 8px",
              }}
            />

            <Legend
              iconType="line"
              verticalAlign="top"
              align="right"
              iconSize={10}
              wrapperStyle={{
                fontSize: 10,
                paddingBottom: 6,
              }}
            />

            <Area
              type="monotone"
              dataKey="supply"
              name="Supply"
              stroke="#2563eb"
              strokeWidth={2}
              fill="url(#supplyGradient)"
            />

            <Area
              type="monotone"
              dataKey="demand"
              name="Demand"
              stroke="#f97316"
              strokeWidth={2}
              fill="url(#demandGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
