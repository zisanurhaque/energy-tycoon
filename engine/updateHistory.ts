import { ChartData } from "@/types/GameStatsType";

export function updateHistory(
  history: ChartData[],
  hour: number,
  supply: number,
  demand: number,
): ChartData[] {
  const next = [
    ...history,
    {
      time: `${hour.toString().padStart(2, "0")}:00`,
      supply,
      demand,
    },
  ];

  // keep last 48 records
  return next.slice(-48);
}
