// game/constants/research.ts

import { TechID } from "@/types/GameStatsType";

export interface TechDefinition {
  id: TechID;
  name: string;
  description: string;
  cost: number;
}

export const RESEARCH: Record<TechID, TechDefinition> = {
  efficiency_solar: {
    id: "efficiency_solar",
    name: "High Efficiency Cells",
    description: "Solar output +20%",
    cost: 500000,
  },

  grid_optimization: {
    id: "grid_optimization",
    name: "Grid AI",
    description: "Maintenance -15%",
    cost: 1000000,
  },

  advanced_batteries: {
    id: "advanced_batteries",
    name: "Solid State Storage",
    description: "Battery Capacity +50%",
    cost: 1500000,
  },
};
