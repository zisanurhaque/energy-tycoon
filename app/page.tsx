"use client";

import { useEffect, useState } from "react";

import GameLayout from "@/components/GameLayout";

import BuildMenu from "@/components/game/BuildMenu";
import InspectorPanel from "@/components/game/InspectorPanel";
import MissionPanel from "@/components/game/MissionPanel";
import NotificationFeed from "@/components/game/NotificationFeed";
import StatusBar from "@/components/game/StatusBar";

import GridMap from "@/components/game/GridMap";
import FinancePanel from "@/components/game/FinancePanel";
import TechTree from "@/components/game/TechTree";
import ChartsPanel from "@/components/game/ChartsPanel";

import { initialGameState } from "@/engine/initialGameState";
import { useGame } from "@/hooks/useGame";

import { BuildingType, GridCell } from "@/types/GameStatsType";

export default function GameManager() {
  const game = useGame(initialGameState);

  const [activeMode, setActiveMode] = useState<Exclude<
    BuildingType,
    "empty"
  > | null>(null);

  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(
    null,
  );

  const [paused, setPaused] = useState(false);

  const [speed, setSpeed] = useState<1 | 2 | 4>(1);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      game.tick();
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [paused, speed, game]);

  const handleCellClick = (cell: GridCell) => {
    if (!activeMode) return;

    game.build(activeMode, cell.id);
  };

  const selectedBuilding =
    game.state.buildingEntities.find((b) => b.id === selectedBuildingId) ??
    null;

  return (
    <GameLayout
      statusBar={
        <StatusBar
          state={game.state}
          paused={paused}
          speed={speed}
          onPause={() => setPaused(true)}
          onResume={() => setPaused(false)}
          onSpeed={setSpeed}
        />
      }
      notifications={<NotificationFeed logs={game.state.logs} />}
      missions={<MissionPanel missions={game.state.missions} />}
      buildMenu={
        <BuildMenu
          funds={game.state.funds}
          activeMode={activeMode}
          onSelect={setActiveMode}
        />
      }
      inspector={
        <InspectorPanel
          building={selectedBuilding}
          onRepair={() => {}}
          onUpgrade={() => {}}
          onSell={() => {}}
        />
      }
      finance={
        <FinancePanel
          gameState={game.state}
          onTakeLoan={game.takeLoan}
          onRepayLoan={game.repayLoan}
          onBuyCarbonCredits={game.buyCarbonCredits}
          onSetPrice={game.setPrice}
        />
      }
      research={<TechTree gameState={game.state} onResearch={game.research} />}
      charts={<ChartsPanel history={game.state.history} />}
      grid={
        <GridMap
          grid={game.state.grid}
          buildings={game.state.buildingEntities}
          activeMode={activeMode}
          selectedBuildingId={selectedBuildingId}
          onCellClick={handleCellClick}
          onBuildingSelect={setSelectedBuildingId}
        />
      }
    />
  );
}
