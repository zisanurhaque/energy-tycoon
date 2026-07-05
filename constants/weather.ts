// game/constants/weather.ts

export interface WeatherDefinition {
  solarMultiplier: number;
  windMultiplier: number;
}

export const WEATHER = {
  Sunny: {
    solarMultiplier: 1,
    windMultiplier: 0.8,
  },

  Cloudy: {
    solarMultiplier: 0.3,
    windMultiplier: 0.8,
  },

  Windy: {
    solarMultiplier: 1,
    windMultiplier: 1.5,
  },

  Storm: {
    solarMultiplier: 0.3,
    windMultiplier: 2,
  },
} satisfies Record<string, WeatherDefinition>;
