import { Building } from "../models/Building";

export function updateBuildings(buildings: Building[]): Building[] {
  return buildings.map((building) => {
    const age = building.age + 1 / 24;

    let health = building.health;
    let maintenance = building.maintenance;

    // buildings slowly degrade
    health = Math.max(0, health - 0.08);

    maintenance = Math.max(0, maintenance - 0.05);

    // efficiency depends on health
    const efficiency = Math.max(40, Math.round((health * maintenance) / 100));

    return {
      ...building,
      age,
      health,
      maintenance,
      efficiency,
    };
  });
}
