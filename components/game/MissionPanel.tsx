"use client";

import { Award, CheckCircle2, Circle, Gift, Lock } from "lucide-react";

import { motion } from "framer-motion";

import PanelHeader from "../ui/PanelHeader";
import ProgressBar from "../ui/ProgressBar";
import GameSection from "../ui/GameSection";
import { gameUI } from "@/components/ui/game";

export interface Mission {
  id: string;
  title: string;
  description: string;
  progress: number;
  goal: number;
  reward: string;
  completed: boolean;
  locked?: boolean;
}

interface Props {
  missions: Mission[];
}

export default function MissionPanel({ missions }: Props) {
  return (
    <div className="flex h-full flex-col bg-white">
      <PanelHeader
        icon={<Award size={16} />}
        title="Mission Center"
        subtitle={`${missions.filter((m) => !m.completed).length} Active Missions`}
      />

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {missions.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">
            No active missions
          </div>
        ) : (
          missions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))
        )}
      </div>
    </div>
  );
}

function MissionCard({ mission }: { mission: Mission }) {
  const percent = Math.min(100, (mission.progress / mission.goal) * 100);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${gameUI.section} p-3`}
    >
      <div className="flex gap-3">
        <div
          className={`${gameUI.icon} ${
            mission.completed
              ? "bg-emerald-100 text-emerald-600"
              : mission.locked
                ? "bg-slate-100 text-slate-400"
                : "bg-blue-50 text-blue-600"
          }`}
        >
          {mission.completed ? (
            <CheckCircle2 size={16} />
          ) : mission.locked ? (
            <Lock size={16} />
          ) : (
            <Circle size={16} />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className={gameUI.title}>{mission.title}</h3>

            {mission.completed && (
              <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                DONE
              </span>
            )}
          </div>

          <p className={`${gameUI.subtitle} mt-0.5`}>{mission.description}</p>

          {!mission.completed && !mission.locked && (
            <div className="mt-3 space-y-1">
              <ProgressBar
                label={`${mission.progress}/${mission.goal}`}
                value={percent}
              />

              <div className="text-right text-[10px] font-medium text-slate-400">
                {Math.round(percent)}%
              </div>
            </div>
          )}

          <GameSection title="">
            <div className="flex items-center gap-2">
              <Gift size={13} className="text-amber-500" />

              <span className="text-[11px] font-medium text-slate-600">
                Reward
              </span>

              <span className="ml-auto rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                {mission.reward}
              </span>
            </div>
          </GameSection>
        </div>
      </div>
    </motion.div>
  );
}
