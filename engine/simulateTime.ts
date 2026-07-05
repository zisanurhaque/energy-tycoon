// game/engine/simulateTime.ts

import type { GameState } from "@/types/GameStatsType";
import { simulateWeather } from "./simulateWeather";

export interface TimeResult {
  day: number;

  hour: number;

  weather: GameState["weather"];
}

export function simulateTime(state: GameState): TimeResult {
  let day = state.day;

  let hour = state.hour + 1;

  let weather = state.weather;

  if (hour >= 24) {
    hour = 0;

    day++;

    weather = simulateWeather(state);
  }

  return {
    day,

    hour,

    weather,
  };
}
