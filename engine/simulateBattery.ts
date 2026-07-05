// game/engine/simulateBattery.ts

export interface BatteryResult {
  supply: number;
  stored: number;
}

export function simulateBattery(
  supply: number,

  demand: number,

  stored: number,

  capacity: number,
): BatteryResult {
  let currentSupply = supply;

  let currentStored = stored;

  if (currentSupply > demand) {
    currentStored += Math.min(currentSupply - demand, capacity - currentStored);
  }

  if (currentSupply < demand) {
    const discharged = Math.min(currentStored, demand - currentSupply);

    currentStored -= discharged;

    currentSupply += discharged;
  }

  return {
    supply: currentSupply,

    stored: currentStored,
  };
}
