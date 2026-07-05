// game/engine/simulateWeather.ts

import type { GameState } from "@/types/GameStatsType";

export function simulateWeather(state: GameState): GameState["weather"] {
  if (Math.random() < 0.25) {
    return state.weather;
  }

  const weathers: GameState["weather"][] = [
    "Sunny",
    "Cloudy",
    "Windy",
    "Storm",
  ];

  return weathers[Math.floor(Math.random() * weathers.length)];
}
