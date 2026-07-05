"use client";

import { ReactNode } from "react";
import { gameUI } from "@/components/ui/game";

interface Props {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  color?: string;
}

export default function StatusMetric({
  icon,
  label,
  value,
  color = "text-slate-800",
}: Props) {
  return (
    <div className="flex items-center gap-2">
      <div className={`${gameUI.icon} bg-blue-50 text-blue-600 shrink-0`}>
        {icon}
      </div>

      <div className="leading-tight">
        <div className={gameUI.statTitle}>{label}</div>

        <div className={`${gameUI.statValue} ${color}`}>{value}</div>
      </div>
    </div>
  );
}
