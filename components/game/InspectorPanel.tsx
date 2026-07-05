"use client";

import {
  Battery,
  Factory,
  Heart,
  Hammer,
  Sun,
  TrendingUp,
  Wind,
  Clock3,
} from "lucide-react";

import { Building } from "@/models/Building";
import { BUILDINGS } from "@/constants/buildings";
import PanelHeader from "../ui/PanelHeader";
import StatCard from "../ui/StatCard";
import ProgressBar from "../ui/ProgressBar";
import GameSection from "../ui/GameSection";
import GameButton from "../ui/GameButton";
import InfoRow from "../ui/InfoRow";

interface InspectorPanelProps {
  building: Building | null;
  onRepair: (id: string) => void;
  onUpgrade: (id: string) => void;
  onSell: (id: string) => void;
}

export default function InspectorPanel({
  building,
  onRepair,
  onUpgrade,
  onSell,
}: InspectorPanelProps) {
  if (!building) {
    return (
      <aside className="w-80 bg-white border-l border-slate-200 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center">
            <Factory className="text-slate-400" size={28} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-slate-700">
            No Building Selected
          </h2>

          <p className="mt-2 text-sm text-slate-500 px-8">
            Click any building on the map to inspect it.
          </p>
        </div>
      </aside>
    );
  }

  const data = BUILDINGS[building.type];

  const Icon =
    building.type === "solar"
      ? Sun
      : building.type === "wind"
        ? Wind
        : building.type === "battery"
          ? Battery
          : Factory;

  const output = Math.round(
    data.output *
      (building.efficiency / 100) *
      (1 + (building.level - 1) * 0.2),
  );

  const repairCost = Math.round((100 - building.health) * 1200);

  const upgradeCost = data.cost * building.level;

  const sellValue = Math.round(data.cost * 0.4);

  return (
    <aside className="w-80 bg-white border-l border-slate-200 flex flex-col">
      <PanelHeader
        icon={<Icon size={18} />}
        title={data.name}
        subtitle={`#${building.id.slice(0, 6)}`}
      />

      <div className="flex-1 overflow-auto p-5 space-y-5">
        <div className="grid grid-cols-2 gap-2 p-3">
          <StatCard
            icon={<TrendingUp size={14} />}
            title="Output"
            value={`${output} MW`}
          />

          <StatCard
            icon={<Heart size={14} />}
            title="Health"
            value={`${Math.round(building.health)}%`}
          />

          <StatCard
            icon={<Hammer size={14} />}
            title="Maintain"
            value={`${Math.round(building.maintenance)}%`}
          />

          <StatCard
            icon={<Clock3 size={14} />}
            title="Age"
            value={`${building.age.toFixed(1)}d`}
          />

          <StatCard
            icon={<TrendingUp size={14} />}
            title="Efficiency"
            value={`${Math.round(building.efficiency)}%`}
          />

          <StatCard
            icon={<Factory size={14} />}
            title="Level"
            value={`Lv ${building.level}`}
          />
        </div>

        <div className="space-y-3">
          <GameSection title="Status">
            <ProgressBar label="Health" value={building.health} />
            <ProgressBar label="Maintenance" value={building.maintenance} />
            <ProgressBar label="Efficiency" value={building.efficiency} />
          </GameSection>

          <GameSection title="Economy">
            <InfoRow
              label="Upgrade"
              value={`$${upgradeCost.toLocaleString()}`}
            />
            <InfoRow label="Repair" value={`$${repairCost.toLocaleString()}`} />
            <InfoRow label="Sell" value={`$${sellValue.toLocaleString()}`} />
          </GameSection>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-slate-200 p-3">
        <GameButton onClick={() => onUpgrade(building.id)}>Upgrade</GameButton>

        <GameButton variant="warning" onClick={() => onRepair(building.id)}>
          Repair
        </GameButton>

        <GameButton variant="danger" onClick={() => onSell(building.id)}>
          Sell
        </GameButton>
      </div>
    </aside>
  );
}
