import { ReactNode } from "react";
import { gameUI } from "@/components/ui/game";

interface IconBadgeProps {
  icon: ReactNode;
  color?: "slate" | "blue" | "emerald" | "amber" | "red" | "purple" | "cyan";
  size?: "sm" | "md" | "lg";
}

const colors = {
  slate: "bg-slate-100 text-slate-600",
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
  amber: "bg-amber-50 text-amber-600",
  red: "bg-red-50 text-red-600",
  purple: "bg-violet-50 text-violet-600",
  cyan: "bg-cyan-50 text-cyan-600",
};

const sizes = {
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

export default function IconBadge({
  icon,
  color = "slate",
  size = "md",
}: IconBadgeProps) {
  return (
    <div
      className={`
        ${gameUI.icon}
        ${sizes[size]}
        ${colors[color]}
        shrink-0
      `}
    >
      {icon}
    </div>
  );
}
