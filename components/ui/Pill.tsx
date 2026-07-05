import { ReactNode } from "react";

interface PillProps {
  children: ReactNode;
  icon?: ReactNode;
  color?: "slate" | "blue" | "emerald" | "amber" | "red" | "purple" | "cyan";
}

const colors = {
  slate: "bg-slate-100 text-slate-700",
  blue: "bg-blue-50 text-blue-700",
  emerald: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-red-50 text-red-700",
  purple: "bg-violet-50 text-violet-700",
  cyan: "bg-cyan-50 text-cyan-700",
};

export default function Pill({ children, icon, color = "slate" }: PillProps) {
  return (
    <div
      className={`
        inline-flex
        items-center
        gap-1.5
        rounded-md
        px-2
        py-1
        text-[10px]
        font-semibold
        whitespace-nowrap
        ${colors[color]}
      `}
    >
      {icon && <span className="flex items-center">{icon}</span>}

      <span>{children}</span>
    </div>
  );
}
