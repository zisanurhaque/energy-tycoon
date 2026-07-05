// game/constants/buildings.ts

import { BuildingType } from "@/types/GameStatsType";

export interface BuildingDefinition {
  type: Exclude<BuildingType, "empty">;
  name: string;
  cost: number;
  upkeep: number;
  output: number;
  pollution: number;
  storage: number;
  color: string;
}

export const BUILDINGS: Record<
  Exclude<BuildingType, "empty">,
  BuildingDefinition
> = {
  solar: {
    type: "solar",
    name: "Solar Farm",
    cost: 180000,
    upkeep: 2,
    output: 10,
    pollution: 0,
    storage: 0,
    color: "#fbbf24",
  },

  wind: {
    type: "wind",
    name: "Wind Turbine",
    cost: 250000,
    upkeep: 5,
    output: 15,
    pollution: 0,
    storage: 0,
    color: "#22d3ee",
  },

  gas: {
    type: "gas",
    name: "Gas Plant",
    cost: 500000,
    upkeep: 20,
    output: 50,
    pollution: 2,
    storage: 0,
    color: "#64748b",
  },

  battery: {
    type: "battery",
    name: "Battery Storage",
    cost: 300000,
    upkeep: 5,
    output: 0,
    pollution: 0,
    storage: 100,
    color: "#a855f7",
  },
};
