"use client";

import { Cloud, CloudRain, Sun, Wind } from "lucide-react";

import { GameState } from "@/types/GameStatsType";

export default function WeatherBadge({
  weather,
}: {
  weather: GameState["weather"];
}) {
  switch (weather) {
    case "Sunny":
      return (
        <>
          <Sun size={16} className="text-amber-500" />
          <span>Sunny</span>
        </>
      );

    case "Cloudy":
      return (
        <>
          <Cloud size={16} className="text-slate-500" />
          <span>Cloudy</span>
        </>
      );

    case "Windy":
      return (
        <>
          <Wind size={16} className="text-cyan-500" />
          <span>Windy</span>
        </>
      );

    case "Storm":
      return (
        <>
          <CloudRain size={16} className="text-indigo-500" />
          <span>Storm</span>
        </>
      );
  }
}
