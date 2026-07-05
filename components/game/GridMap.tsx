"use client";

import { Battery, Factory, Sun, Wind } from "lucide-react";
import { motion } from "framer-motion";

import { Building } from "@/models/Building";
import { BuildingType, GridCell } from "@/types/GameStatsType";

import PanelHeader from "../ui/PanelHeader";
import ProgressBar from "../ui/ProgressBar";

interface GridMapProps {
  grid: GridCell[];
  buildings: Building[];
  activeMode: BuildingType | null;
  selectedBuildingId: string | null;
  onCellClick(cell: GridCell): void;
  onBuildingSelect(id: string): void;
}

export default function GridMap({
  grid,
  buildings,
  activeMode,
  selectedBuildingId,
  onCellClick,
  onBuildingSelect,
}: GridMapProps) {
  return (
    <div className="flex h-full flex-col bg-white">
      <PanelHeader
        title="Sector 1A"
        subtitle="Renewable Energy District"
        right={
          <div className="flex gap-2">
            <Badge>{buildings.length} Buildings</Badge>

            <Badge color="blue">{grid.length} Tiles</Badge>

            {activeMode && (
              <Badge color="emerald" pulse>
                {activeMode}
              </Badge>
            )}
          </div>
        }
      />

      <div className="flex-1 overflow-auto p-3">
        <div className="grid grid-cols-8 gap-3">
          {grid.map((cell) => {
            const building = buildings.find(
              (b) => b.x === cell.x && b.y === cell.y,
            );

            return (
              <Tile
                key={cell.id}
                building={building}
                selected={building?.id === selectedBuildingId}
                placing={!!activeMode}
                onClick={() =>
                  building ? onBuildingSelect(building.id) : onCellClick(cell)
                }
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface TileProps {
  building?: Building;
  selected: boolean;
  placing: boolean;
  onClick(): void;
}

function Tile({ building, selected, placing, onClick }: TileProps) {
  const empty = !building;

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        h-18
        w-18
        rounded-lg
        border
        transition

        ${
          empty
            ? "border-emerald-200 bg-linear-to-br from-green-50 to-emerald-100 hover:border-blue-400"
            : "border-slate-200 bg-white hover:shadow"
        }

        ${selected ? "ring-2 ring-blue-500 border-blue-500" : ""}

        ${placing && empty ? "animate-pulse" : ""}
      `}
    >
      {building ? <PlacedBuilding building={building} /> : <EmptyTile />}
    </motion.button>
  );
}

function EmptyTile() {
  return (
    <div className="flex h-full flex-col items-center justify-center">
      <div className="h-5 w-5 rounded-full border border-dashed border-slate-300" />

      <div className="mt-1 text-[9px] text-slate-400">Empty</div>
    </div>
  );
}

function PlacedBuilding({ building }: { building: Building }) {
  const Icon =
    building.type === "solar"
      ? Sun
      : building.type === "wind"
        ? Wind
        : building.type === "battery"
          ? Battery
          : Factory;

  const color =
    building.type === "solar"
      ? "text-amber-500"
      : building.type === "wind"
        ? "text-cyan-500"
        : building.type === "battery"
          ? "text-violet-500"
          : "text-slate-700";

  return (
    <div className="flex h-full flex-col justify-between p-2">
      <div className="flex justify-between">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100">
          <Icon size={16} className={color} />
        </div>

        <div className="rounded bg-blue-600 px-1.5 py-0.5 text-[9px] font-semibold text-white">
          Lv.{building.level}
        </div>
      </div>

      <div>
        <ProgressBar label="" value={building.health} />

        <div className="mt-1 flex justify-between text-[9px] text-slate-500">
          <span className="font-semibold">
            {Math.round(building.efficiency)}%
          </span>

          <span>{building.age.toFixed(0)}d</span>
        </div>
      </div>
    </div>
  );
}

function Badge({
  children,
  color = "slate",
  pulse = false,
}: {
  children: React.ReactNode;
  color?: "slate" | "blue" | "emerald";
  pulse?: boolean;
}) {
  const colors = {
    slate: "bg-slate-100 text-slate-700",
    blue: "bg-blue-50 text-blue-700",
    emerald: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div
      className={`
        rounded-md
        px-2
        py-1
        text-[10px]
        font-semibold
        ${colors[color]}
        ${pulse ? "animate-pulse" : ""}
      `}
    >
      {children}
    </div>
  );
}
