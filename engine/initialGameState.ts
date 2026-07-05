// game/engine/initialGameState.ts

import { GameState, GridCell } from "@/types/GameStatsType";
import { Building } from "../models/Building";

const GRID_SIZE = 8;

const createGrid = (): GridCell[] => {
  const grid: GridCell[] = [];

  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      grid.push({
        id: `${x}-${y}`,
        x,
        y,
        type: "empty",
      });
    }
  }

  return grid;
};

export const initialGameState: GameState = {
  // =====================
  // Time
  // =====================
  day: 1,
  hour: 8,

  // =====================
  // Environment
  // =====================
  weather: "Sunny",
  activeEvent: null,

  // =====================
  // Economy
  // =====================
  funds: 2_000_000,
  debt: 0,
  taxRate: 0,
  energyPriceRate: 2,

  // =====================
  // Power
  // =====================
  currentSupply: 0,
  currentDemand: 60,

  storedEnergy: 0,
  batteryCapacity: 0,

  // =====================
  // Public
  // =====================
  approval: 100,

  // =====================
  // Pollution
  // =====================
  carbonEmission: 0,

  // =====================
  // Buildings
  // =====================
  buildings: {
    wind: 0,
    solar: 0,
    gas: 0,
    battery: 0,
  },

  buildingEntities: [] as Building[],

  grid: createGrid(),

  // =====================
  // Research
  // =====================
  researchedTechs: [],

  // =====================
  // Missions
  // =====================
  missions: [
    {
      id: "m1",
      title: "First Solar Farm",
      description: "Construct your first solar plant.",
      progress: 0,
      goal: 1,
      reward: "$100,000",
      completed: false,
    },
    {
      id: "m2",
      title: "Reach 100 MW",
      description: "Generate at least 100 MW of electricity.",
      progress: 0,
      goal: 100,
      reward: "$250,000",
      completed: false,
    },
    {
      id: "m3",
      title: "Green City",
      description: "Keep carbon emission below 5,000.",
      progress: 0,
      goal: 1,
      reward: "Approval +10%",
      completed: false,
    },
  ],

  // =====================
  // Notification Feed
  // =====================
  logs: [
    {
      id: Date.now(),
      msg: "Welcome to AeroGrid. Build your first power plant.",
      type: "info",
    },
  ],

  // =====================
  // Charts
  // =====================
  history: [],

  // =====================
  // Game Status
  // =====================
  isGameOver: false,
  gameOverReason: null,
};
