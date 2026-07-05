import { BuildingType, GameState, TechID } from "@/types/GameStatsType";

export type GameAction =
  | {
      type: "TICK";
    }
  | {
      type: "BUILD";
      building: Exclude<BuildingType, "empty">;
      cellId: string;
    }
  | {
      type: "RESEARCH";
      tech: TechID;
    }
  | {
      type: "TAKE_LOAN";
    }
  | {
      type: "REPAY_LOAN";
    }
  | {
      type: "BUY_CARBON_CREDITS";
    }
  | {
      type: "SET_PRICE";
      rate: number;
    }
  | {
      type: "LOAD";
      payload: GameState;
    }
  | {
      type: "RESET";
      payload: GameState;
    };
