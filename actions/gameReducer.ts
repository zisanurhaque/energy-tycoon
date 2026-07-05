import { GameState } from "@/types/GameStatsType";
import { simulateGame } from "../engine/simulateGame";
import { GameAction } from "./types";

import { BUILDINGS } from "../constants/buildings";
import { RESEARCH } from "../constants/research";
import { ECONOMY } from "../constants/economy";
import { createBuilding } from "./createBuilding";

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "TICK":
      return simulateGame(state);

    case "LOAD":
      return action.payload;

    case "RESET":
      return action.payload;

    case "SET_PRICE":
      return {
        ...state,
        energyPriceRate: action.rate,
      };

    case "TAKE_LOAN":
      return {
        ...state,
        funds: state.funds + ECONOMY.loanAmount,
        debt: state.debt + ECONOMY.loanAmount,
      };

    case "REPAY_LOAN":
      if (state.funds < ECONOMY.repayAmount || state.debt < ECONOMY.repayAmount)
        return state;

      return {
        ...state,
        funds: state.funds - ECONOMY.repayAmount,
        debt: state.debt - ECONOMY.repayAmount,
      };

    case "BUY_CARBON_CREDITS":
      if (state.funds < ECONOMY.carbonCreditCost) return state;

      return {
        ...state,
        funds: state.funds - ECONOMY.carbonCreditCost,
        carbonEmission: Math.max(
          0,
          state.carbonEmission - ECONOMY.carbonReduction,
        ),
      };

    case "RESEARCH": {
      if (state.researchedTechs.includes(action.tech)) return state;

      const tech = RESEARCH[action.tech];

      if (state.funds < tech.cost) return state;

      return {
        ...state,
        funds: state.funds - tech.cost,
        researchedTechs: [...state.researchedTechs, action.tech],
      };
    }

    case "BUILD": {
      const building = BUILDINGS[action.building];

      if (state.funds < building.cost) return state;

      const cell = state.grid.find((x) => x.id === action.cellId);

      if (!cell || cell.type !== "empty") return state;

      return {
        ...state,

        funds: state.funds - building.cost,

        buildings: {
          ...state.buildings,
          [action.building]: state.buildings[action.building] + 1,
        },

        buildingEntities: [
          ...state.buildingEntities,
          createBuilding(action.building, cell.x, cell.y),
        ],

        grid: state.grid.map((gridCell) =>
          gridCell.id === action.cellId
            ? {
                ...gridCell,
                type: action.building,
              }
            : gridCell,
        ),
      };
    }

    default:
      return state;
  }
}
