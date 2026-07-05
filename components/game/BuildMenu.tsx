"use client";

import { Battery, Factory, Sun, Wind, Check } from "lucide-react";

import { BUILDINGS } from "@/constants/buildings";
import { BuildingType } from "@/types/GameStatsType";

type BuildMode = Exclude<BuildingType, "empty">;

interface Props {
  funds: number;
  activeMode: BuildMode | null;
  onSelect: (building: BuildMode | null) => void;
}

const BUILDING_UI = [
  {
    type: "solar",
    icon: Sun,
    color: "amber",
    production: "10 MW",
  },
  {
    type: "wind",
    icon: Wind,
    color: "cyan",
    production: "15 MW",
  },
  {
    type: "gas",
    icon: Factory,
    color: "slate",
    production: "50 MW",
  },
  {
    type: "battery",
    icon: Battery,
    color: "purple",
    production: "100 MWh",
  },
] as const;

export default function BuildMenu({ funds, activeMode, onSelect }: Props) {
  return (
    <div className="flex flex-col bg-white">
      <div className="flex-1 space-y-3 p-4">
        {BUILDING_UI.map((building) => {
          const data = BUILDINGS[building.type];

          const Icon = building.icon;

          const affordable = funds >= data.cost;

          const selected = activeMode === building.type;

          return (
            <button
              key={building.type}
              disabled={!affordable}
              onClick={() => onSelect(selected ? null : building.type)}
              className={`
                w-full
                rounded
                border
                p-4 py-3
                text-left
                transition-all

                ${
                  selected
                    ? "border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-100"
                    : "border-slate-200 bg-white hover:border-blue-300 hover:shadow"
                }

                ${!affordable ? "cursor-not-allowed opacity-50" : ""}
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div
                    className={`
                    flex h-7 w-7 items-center justify-center rounded

                    ${
                      building.color === "amber"
                        ? "bg-amber-100 text-amber-500"
                        : ""
                    }

                    ${
                      building.color === "cyan"
                        ? "bg-cyan-100 text-cyan-500"
                        : ""
                    }

                    ${
                      building.color === "slate"
                        ? "bg-slate-200 text-slate-700"
                        : ""
                    }

                    ${
                      building.color === "purple"
                        ? "bg-purple-100 text-purple-600"
                        : ""
                    }
                  `}
                  >
                    <Icon size={18} />
                  </div>

                  <h3 className="text-sm font-bold text-slate-800">
                    {data.name}
                  </h3>
                </div>

                {selected && <Check size={18} className="text-blue-600" />}
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2">
                <Info
                  title="Cost"
                  value={`$${(data.cost / 1000).toFixed(0)}k`}
                />
                <Info title="Output" value={building.production} />
                <Info title="Upkeep" value={`$${data.upkeep}/hr`} />
                <Info
                  title="CO₂"
                  value={data.pollution === 0 ? "None" : `+${data.pollution}`}
                />
              </div>

              {!affordable && (
                <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-xs font-bold text-red-600">
                  Insufficient Funds
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer */}

      <div className="border-t border-slate-200 p-4">
        <button
          onClick={() => onSelect(null)}
          disabled={!activeMode}
          className="w-full rounded-xl bg-slate-900 py-3 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Cancel Building
        </button>
      </div>
    </div>
  );
}

interface InfoProps {
  title: string;
  value: string;
}

function Info({ title, value }: InfoProps) {
  return (
    <div className="rounded bg-slate-50 p-2 py-1">
      <div className="text-[8px] font-bold uppercase tracking-wider text-slate-400">
        {title}
      </div>

      <div className="text-xs font-bold text-slate-700">{value}</div>
    </div>
  );
}
