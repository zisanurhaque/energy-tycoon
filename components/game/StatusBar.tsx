"use client";

import {
  BatteryCharging,
  CalendarDays,
  Clock3,
  DollarSign,
  Users,
  Zap,
} from "lucide-react";

import { GameState } from "@/types/GameStatsType";

import StatusMetric from "@/components/game/StatusMetric";
import WeatherBadge from "@/components/game/WeatherBadge";
import TimeControls from "./TimeControls";

interface Props {
  state: GameState;

  speed: 1 | 2 | 4;

  paused: boolean;

  onPause(): void;

  onResume(): void;

  onSpeed(speed: 1 | 2 | 4): void;
}

export default function StatusBar({
  state,
  paused,
  speed,
  onPause,
  onResume,
  onSpeed,
}: Props) {
  const supplyEnough = state.currentSupply >= state.currentDemand;

  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <div className="flex h-14 items-center justify-between px-4">
        {/* LEFT */}

        <div className="flex items-center gap-8">
          <div>
            <h1 className="text-sm font-bold">AeroGrid</h1>

            <p className="text-[10px] text-slate-500">
              Renewable Energy Simulator
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1.5">
              <CalendarDays size={15} />
              Day {state.day}
            </div>

            <div className="flex items-center gap-1.5">
              <Clock3 size={15} />
              {state.hour.toString().padStart(2, "0")}:00
            </div>

            <div className="flex items-center gap-1.5">
              <WeatherBadge weather={state.weather} />
            </div>
          </div>
        </div>

        {/* CENTER */}

        <div className="flex items-center gap-7">
          <StatusMetric
            icon={<DollarSign size={15} />}
            label="Funds"
            value={`$${(state.funds / 1_000_000).toFixed(2)}M`}
            color="text-emerald-600"
          />

          <StatusMetric
            icon={<Zap size={15} />}
            label="Grid"
            value={`${state.currentSupply}/${state.currentDemand}`}
            color={supplyEnough ? "text-emerald-600" : "text-red-500"}
          />

          <StatusMetric
            icon={<BatteryCharging size={15} />}
            label="Storage"
            value={`${Math.round(state.storedEnergy)} MWh`}
            color="text-violet-600"
          />

          <StatusMetric
            icon={<Users size={15} />}
            label="Approval"
            value={`${state.approval}%`}
            color={
              state.approval >= 75
                ? "text-emerald-600"
                : state.approval >= 50
                  ? "text-amber-500"
                  : "text-red-500"
            }
          />
        </div>

        {/* RIGHT */}

        <TimeControls
          paused={paused}
          speed={speed}
          onPause={onPause}
          onResume={onResume}
          onSpeed={onSpeed}
        />
      </div>

      <div className="h-px bg-slate-200">
        <div
          className={`h-full transition-all duration-500 ${
            supplyEnough ? "bg-emerald-500" : "bg-red-500"
          }`}
          style={{
            width: `${Math.min(
              100,
              (state.currentSupply / Math.max(state.currentDemand, 1)) * 100,
            )}%`,
          }}
        />
      </div>
    </header>
  );
}
