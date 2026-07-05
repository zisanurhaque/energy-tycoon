import { BuildingType } from "@/types/GameStatsType";

export interface Building {
  id: string;
  type: Exclude<BuildingType, "empty">;
  level: number;
  age: number;
  health: number;
  efficiency: number;
  maintenance: number;
  x: number;
  y: number;
}
