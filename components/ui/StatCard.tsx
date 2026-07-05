import { ReactNode } from "react";
import { gameUI } from "./game";

interface Props {
  icon: ReactNode;
  title: string;
  value: string;
}

export default function StatCard({ icon, title, value }: Props) {
  return (
    <div className={`${gameUI.card} p-2`}>
      <div className="flex items-center gap-1 text-slate-500">
        {icon}

        <span className={gameUI.statTitle}>{title}</span>
      </div>

      <div className={`${gameUI.statValue} mt-1`}>{value}</div>
    </div>
  );
}
