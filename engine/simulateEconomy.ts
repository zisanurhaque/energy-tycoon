// game/engine/simulateEconomy.ts

import type { GameState } from "@/types/GameStatsType";

export interface EconomyResult {
  funds: number;

  carbon: number;

  tax: number;
}

export function simulateEconomy(
  state: GameState,

  supply: number,

  demand: number,
): EconomyResult {
  const emissions = state.buildings.gas * 2;

  const totalEmission = state.carbonEmission + emissions;

  const tax = Math.min(0.5, totalEmission / 10000);

  const sold = Math.min(supply, demand);

  const revenue = sold * state.energyPriceRate * (1 - tax);

  const upkeep =
    state.buildings.wind * 5 +
    state.buildings.solar * 2 +
    state.buildings.gas * 20 +
    state.buildings.battery * 5;

  const interest = state.debt * 0.015;

  const researchBonus = state.researchedTechs.includes("grid_optimization")
    ? 0.85
    : 1;

  return {
    funds: state.funds + revenue - upkeep * researchBonus - interest,

    carbon: totalEmission,

    tax: tax * 100,
  };
}
