"use client";

import { useReducer } from "react";
import { gameReducer } from "../actions/gameReducer";
import { GameState, BuildingType, TechID } from "@/types/GameStatsType";

type Buildable = Exclude<BuildingType, "empty">;

export function useGame(initialState: GameState) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return {
    state,

    tick: () =>
      dispatch({
        type: "TICK",
      }),

    build: (building: Buildable, cellId: string) =>
      dispatch({
        type: "BUILD",
        building,
        cellId,
      }),

    research: (tech: TechID) =>
      dispatch({
        type: "RESEARCH",
        tech,
      }),

    takeLoan: () =>
      dispatch({
        type: "TAKE_LOAN",
      }),

    repayLoan: () =>
      dispatch({
        type: "REPAY_LOAN",
      }),

    buyCarbonCredits: () =>
      dispatch({
        type: "BUY_CARBON_CREDITS",
      }),

    setPrice: (rate: number) =>
      dispatch({
        type: "SET_PRICE",
        rate,
      }),

    load: (state: GameState) =>
      dispatch({
        type: "LOAD",
        payload: state,
      }),

    reset: (state: GameState) =>
      dispatch({
        type: "RESET",
        payload: state,
      }),
  };
}
