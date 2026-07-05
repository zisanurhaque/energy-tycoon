"use client";

import { AlertTriangle, Clock3 } from "lucide-react";

import { GameEvent } from "@/types/GameStatsType";

interface Props {
  event: GameEvent | null;
}

export default function EventBanner({ event }: Props) {
  if (!event)
    return (
      <div className="h-full flex items-center justify-center text-slate-400">
        No Active Event
      </div>
    );

  return (
    <div className="h-full flex items-center px-6 bg-linear-to-r from-blue-600 to-cyan-500 text-white">
      <AlertTriangle className="mr-4" size={26} />

      <div className="flex-1">
        <div className="font-black text-lg">{event.title}</div>

        <div className="text-sm opacity-90">{event.description}</div>
      </div>

      <div className="flex items-center gap-2 font-semibold">
        <Clock3 size={18} />
        {event.durationHours}h
      </div>
    </div>
  );
}
