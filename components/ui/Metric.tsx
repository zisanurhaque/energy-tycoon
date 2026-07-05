import { ReactNode } from "react";
import { gameUI } from "@/components/ui/game";

interface MetricProps {
  icon: ReactNode;
  label: string;
  value: ReactNode;
  color?: string;
}

export default function Metric({
  icon,
  label,
  value,
  color = "text-slate-800",
}: MetricProps) {
  return (
    <div
      className="
        flex
        items-center
        gap-2
        rounded-lg
        border
        border-slate-200
        bg-white
        px-2.5
        py-1.5
      "
    >
      <div className={`${gameUI.icon} h-7 w-7 bg-slate-100 text-slate-600`}>
        {icon}
      </div>

      <div className="leading-tight">
        <div className={gameUI.statTitle}>{label}</div>

        <div className={`${gameUI.statValue} ${color}`}>{value}</div>
      </div>
    </div>
  );
}
