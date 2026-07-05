"use client";

import { Battery, CheckCircle2, Lock, Sun, Zap } from "lucide-react";

import type { GameState, TechID } from "@/types/GameStatsType";

import PanelHeader from "../ui/PanelHeader";
import GameButton from "../ui/GameButton";
import { gameUI } from "@/components/ui/game";

interface TechTreeProps {
  gameState: GameState;
  onResearch: (tech: TechID, cost: number) => void;
}

const TECHS = [
  {
    id: "efficiency_solar",
    name: "High-Efficiency Cells",
    description: "Solar output +20%",
    cost: 500000,
    icon: Sun,
    color: "amber",
  },
  {
    id: "grid_optimization",
    name: "Grid AI",
    description: "Maintenance -15%",
    cost: 1000000,
    icon: Zap,
    color: "blue",
  },
  {
    id: "advanced_batteries",
    name: "Solid-State Storage",
    description: "Storage +50%",
    cost: 1500000,
    icon: Battery,
    color: "purple",
  },
] as const;

const iconColors = {
  amber: "bg-amber-100 text-amber-600",
  blue: "bg-blue-100 text-blue-600",
  purple: "bg-purple-100 text-purple-600",
};

export default function TechTree({ gameState, onResearch }: TechTreeProps) {
  return (
    <div className="flex h-full flex-col">
      <PanelHeader
        icon={<></>}
        title="Research"
        subtitle="Permanent technology upgrades"
      />

      <div className="flex-1 overflow-y-auto space-y-2 p-3">
        {TECHS.map((tech) => {
          const Icon = tech.icon;

          const unlocked = gameState.researchedTechs.includes(tech.id);

          const affordable = gameState.funds >= tech.cost;

          return (
            <div
              key={tech.id}
              className={`${gameUI.section} p-3 transition hover:border-slate-300`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`${gameUI.icon} ${
                    iconColors[tech.color as keyof typeof iconColors]
                  }`}
                >
                  <Icon size={16} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={gameUI.title}>{tech.name}</h3>

                    {unlocked && (
                      <span className="flex items-center gap-1 rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        <CheckCircle2 size={12} />
                        Done
                      </span>
                    )}
                  </div>

                  <p className={`${gameUI.subtitle} mt-0.5`}>
                    {tech.description}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="rounded bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600">
                      ${(tech.cost / 1000).toFixed(0)}k
                    </span>

                    {!unlocked && (
                      <GameButton
                        disabled={!affordable}
                        onClick={() => onResearch(tech.id, tech.cost)}
                      >
                        {affordable ? (
                          "Research"
                        ) : (
                          <span className="flex items-center gap-1">
                            <Lock size={10} />
                            Locked
                          </span>
                        )}
                      </GameButton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
