import { gameUI } from "./game";

interface Props {
  label: string;
  value: number;
}

export default function ProgressBar({ label, value }: Props) {
  const color =
    value >= 75
      ? "bg-emerald-500"
      : value >= 40
        ? "bg-amber-500"
        : "bg-red-500";

  return (
    <div>
      <div className="mb-1 flex justify-between text-[10px]">
        <span className="text-slate-500">{label}</span>

        <span className="font-semibold text-slate-700">
          {Math.round(value)}%
        </span>
      </div>

      <div className={gameUI.progress}>
        <div className={`h-full ${color}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
