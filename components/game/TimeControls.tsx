"use client";

import { FastForward, Pause, Play } from "lucide-react";

import GameButton from "../ui/GameButton";

interface Props {
  speed: 1 | 2 | 4;
  paused: boolean;
  onPause(): void;
  onResume(): void;
  onSpeed(speed: 1 | 2 | 4): void;
}

export default function TimeControls({
  speed,
  paused,
  onPause,
  onResume,
  onSpeed,
}: Props) {
  return (
    <div className="flex items-center gap-3">
      {/* Play / Pause */}

      <GameButton onClick={paused ? onResume : onPause}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </GameButton>

      {/* Speed */}

      <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
        {[1, 2, 4].map((value) => (
          <button
            key={value}
            onClick={() => onSpeed(value as 1 | 2 | 4)}
            className={`
              h-7
              min-w-8
              rounded-md
              px-2
              text-[11px]
              font-semibold
              transition

              ${
                speed === value
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-white"
              }
            `}
          >
            {value}×
          </button>
        ))}
      </div>

      {/* Status */}

      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">
        <FastForward
          size={14}
          className={paused ? "text-slate-400" : "text-blue-600"}
        />

        <div className="leading-tight">
          <div className="text-[9px] font-semibold uppercase tracking-wider text-slate-400">
            Simulation
          </div>

          <div className="text-[11px] font-semibold text-slate-700">
            {paused ? "Paused" : `Running ×${speed}`}
          </div>
        </div>
      </div>
    </div>
  );
}
