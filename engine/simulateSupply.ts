// game/engine/simulateSupply.ts

import type { GameState } from "@/types/GameStatsType";
import { WEATHER } from "../constants/weather";

export interface SupplyResult {
  supply: number;
  batteryCapacity: number;
}

export function simulateSupply(state: GameState, hour: number): SupplyResult {
  let solarMultiplier =
    hour >= 6 && hour <= 18 ? Math.sin(((hour - 6) / 12) * Math.PI) : 0;

  solarMultiplier *= WEATHER[state.weather].solarMultiplier;

  let windMultiplier = WEATHER[state.weather].windMultiplier;

  if (state.activeEvent?.effect === "breakdown") {
    windMultiplier *= 0.5;
  }

  if (state.activeEvent?.effect === "wind_surge") {
    windMultiplier *= 1.5;
  }

  const solarResearch = state.researchedTechs.includes("efficiency_solar")
    ? 1.2
    : 1;

  const batteryResearch = state.researchedTechs.includes("advanced_batteries")
    ? 1.5
    : 1;

  const gas = state.buildings.gas * 50;

  const wind = state.buildings.wind * 15 * windMultiplier;

  const solar = state.buildings.solar * 10 * solarMultiplier * solarResearch;

  return {
    supply: Math.round(gas + wind + solar),

    batteryCapacity: state.buildings.battery * 100 * batteryResearch,
  };
}
