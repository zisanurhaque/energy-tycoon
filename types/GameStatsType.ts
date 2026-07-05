import { Building } from "@/models/Building";
import { Mission } from "@/components/game/MissionPanel";

export type BuildingType = "empty" | "wind" | "solar" | "gas" | "battery";

export type WeatherType = "Sunny" | "Cloudy" | "Windy" | "Storm";

export type TechID =
  | "efficiency_solar"
  | "grid_optimization"
  | "advanced_batteries";

export interface GridCell {
  id: string;
  x: number;
  y: number;
  type: BuildingType;
}

export interface GameEvent {
  id: string;

  title: string;

  description: string;

  type: "buff" | "debuff" | "alert";

  durationHours: number;

  effect: "heatwave" | "subsidy" | "breakdown" | "wind_surge" | "none";
}

export interface BuildingStats {
  wind: number;
  solar: number;
  gas: number;
  battery: number;
}

export interface ChartData {
  time: string;
  supply: number;
  demand: number;
}

export interface LogEntry {
  id: number;

  msg: string;

  type: "info" | "warning" | "success" | "error";
}

export interface GameState {
  // ==========================
  // Time
  // ==========================

  day: number;

  hour: number;

  // ==========================
  // Environment
  // ==========================

  weather: WeatherType;

  activeEvent: GameEvent | null;

  // ==========================
  // Economy
  // ==========================

  funds: number;

  debt: number;

  taxRate: number;

  energyPriceRate: number;

  approval: number;

  // ==========================
  // Energy
  // ==========================

  currentSupply: number;

  currentDemand: number;

  storedEnergy: number;

  batteryCapacity: number;

  // ==========================
  // Pollution
  // ==========================

  carbonEmission: number;

  // ==========================
  // Buildings
  // ==========================

  buildings: BuildingStats;

  buildingEntities: Building[];

  grid: GridCell[];

  // ==========================
  // Research
  // ==========================

  researchedTechs: TechID[];

  // ==========================
  // Missions
  // ==========================

  missions: Mission[];

  // ==========================
  // Analytics
  // ==========================

  history: ChartData[];

  logs: LogEntry[];

  // ==========================
  // Game Status
  // ==========================

  isGameOver: boolean;

  gameOverReason: string | null;
}
