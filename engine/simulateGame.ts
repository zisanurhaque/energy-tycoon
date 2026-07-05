import { simulateApproval } from "./simulateApproval";
import { simulateBattery } from "./simulateBattery";
import { simulateDemand } from "./simulateDemand";
import { simulateEconomy } from "./simulateEconomy";
import { simulateSupply } from "./simulateSupply";
import { simulateTime } from "./simulateTime";

import { updateBuildings } from "./updateBuilding";
import { updateHistory } from "./updateHistory";
import { updateLogs } from "./updateLogs";
import { updateMissions } from "./updateMission";
import { updateEvents } from "./updateEvents";

import type { GameState } from "@/types/GameStatsType";

export function simulateGame(state: GameState): GameState {
  // Time
  const time = simulateTime(state);

  // Building simulation
  const buildingEntities = updateBuildings(state.buildingEntities);

  // Supply & Demand
  const demand = simulateDemand(state, time.hour);

  const supply = simulateSupply(
    {
      ...state,
      weather: time.weather,
      buildingEntities,
    },
    time.hour,
  );

  // Battery
  const battery = simulateBattery(
    supply.supply,
    demand,
    state.storedEnergy,
    supply.batteryCapacity,
  );

  // Economy
  const economy = simulateEconomy(state, battery.supply, demand);

  // Public approval
  const approval = simulateApproval(
    state.approval,
    state.energyPriceRate,
    battery.supply,
    demand,
  );

  // Charts
  const history = updateHistory(
    state.history,
    time.hour,
    battery.supply,
    demand,
  );

  // Base state
  let nextState: GameState = {
    ...state,

    day: time.day,
    hour: time.hour,
    weather: time.weather,

    buildingEntities,

    currentSupply: battery.supply,
    currentDemand: demand,

    storedEnergy: battery.stored,
    batteryCapacity: supply.batteryCapacity,

    funds: economy.funds,
    carbonEmission: economy.carbon,
    taxRate: economy.tax,

    approval,

    history,
  };

  nextState.logs = updateLogs(nextState);

  const missionResult = updateMissions(nextState);

  nextState.missions = missionResult.missions;
  nextState.logs = missionResult.logs;

  // Random events
  nextState = updateEvents(nextState);

  return nextState;
}
