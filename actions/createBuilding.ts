import { Building } from "../models/Building";
import { BuildingType } from "@/types/GameStatsType";

export function createBuilding(
  type: Exclude<BuildingType, "empty">,
  x: number,
  y: number,
): Building {
  return {
    id: crypto.randomUUID(),
    type,
    level: 1,
    age: 0,
    health: 100,
    efficiency: 100,
    maintenance: 100,
    x,
    y,
  };
}
