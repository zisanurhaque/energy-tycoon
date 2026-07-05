import { GameState } from "@/types/GameStatsType";

export function updateMissions(state: GameState) {
  let funds = state.funds;
  let approval = state.approval;

  const logs = [...state.logs];

  const missions = state.missions.map((mission) => {
    if (mission.completed) return mission;

    let progress = mission.progress;
    let completed = false;

    switch (mission.id) {
      // First Solar Farm
      case "m1":
        progress = state.buildings.solar;

        if (progress >= mission.goal) {
          completed = true;
          funds += 100000;

          logs.unshift({
            id: Date.now(),
            msg: "Mission Complete: First Solar Farm (+$100k)",
            type: "success",
          });
        }

        break;

      // Reach 100 MW
      case "m2":
        progress = state.currentSupply;

        if (progress >= mission.goal) {
          completed = true;
          funds += 250000;

          logs.unshift({
            id: Date.now() + 1,
            msg: "Mission Complete: 100 MW Generated (+$250k)",
            type: "success",
          });
        }

        break;

      // Green City
      case "m3":
        progress = state.carbonEmission < 5000 ? 1 : 0;

        if (progress >= mission.goal) {
          completed = true;
          approval = Math.min(100, approval + 10);

          logs.unshift({
            id: Date.now() + 2,
            msg: "Mission Complete: Green City (+10 Approval)",
            type: "success",
          });
        }

        break;
    }

    return {
      ...mission,
      progress,
      completed,
    };
  });

  return {
    missions,
    funds,
    approval,
    logs: logs.slice(0, 30),
  };
}
