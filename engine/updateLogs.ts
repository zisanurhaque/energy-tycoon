import { GameState } from "@/types/GameStatsType";

export function updateLogs(state: GameState) {
  const logs = [...state.logs];

  if (state.currentSupply < state.currentDemand) {
    logs.unshift({
      id: Date.now(),
      msg: "Power shortage detected.",
      type: "warning",
    });
  }

  if (state.approval < 40) {
    logs.unshift({
      id: Date.now() + 1,
      msg: "Citizens are becoming unhappy.",
      type: "error",
    });
  }

  if (state.currentSupply > state.currentDemand + 150) {
    logs.unshift({
      id: Date.now() + 2,
      msg: "Grid is producing surplus energy.",
      type: "success",
    });
  }

  return logs.slice(0, 30);
}
