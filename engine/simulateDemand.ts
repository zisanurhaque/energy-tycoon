// game/engine/simulateDemand.ts

import type { GameState } from "@/types/GameStatsType";

export function simulateDemand(state: GameState, hour: number): number {
  const timeMultiplier = Math.sin(((hour - 11) / 24) * Math.PI * 2);

  let demand = Math.max(
    200,
    Math.round(400 + timeMultiplier * 150 + state.day * 2),
  );

  if (state.activeEvent?.effect === "heatwave") {
    demand = Math.round(demand * 1.4);
  }

  return demand;
}
