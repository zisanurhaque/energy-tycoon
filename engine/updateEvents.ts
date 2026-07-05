import { GameEvent, GameState, LogEntry } from "@/types/GameStatsType";

const EVENTS: GameEvent[] = [
  {
    id: "heatwave",
    title: "Heatwave",
    description: "Electricity demand has increased significantly.",
    type: "debuff",
    durationHours: 24,
    effect: "heatwave",
  },
  {
    id: "wind_surge",
    title: "Strong Winds",
    description: "Wind turbines generate extra power.",
    type: "buff",
    durationHours: 24,
    effect: "wind_surge",
  },
  {
    id: "breakdown",
    title: "Equipment Failure",
    description: "Wind turbines operate at reduced capacity.",
    type: "alert",
    durationHours: 24,
    effect: "breakdown",
  },
];

export function updateEvents(state: GameState): GameState {
  // Events only change at the start of a new day
  if (state.hour !== 0) {
    return state;
  }

  // Clear yesterday's event
  const nextState: GameState = {
    ...state,
    activeEvent: null,
  };

  // 90% chance nothing happens today
  if (Math.random() > 0.1) {
    return nextState;
  }

  const event = EVENTS[Math.floor(Math.random() * EVENTS.length)];

  const log: LogEntry = {
    id: Date.now(),
    msg: `⚠️ ${event.title}: ${event.description}`,
    type: "warning",
  };

  return {
    ...nextState,

    activeEvent: event,

    logs: [log, ...nextState.logs].slice(0, 30),
  };
}
