"use client";

import { ReactNode } from "react";

import LeftSidebar from "./LeftSidebar";
import RightPanel from "./RightPanel";
import MissionDrawer from "@/components/game/MissionDrawer";

interface Props {
  statusBar: ReactNode;
  buildMenu: ReactNode;
  grid: ReactNode;
  inspector: ReactNode;
  finance: ReactNode;
  research: ReactNode;
  charts: ReactNode;
  notifications: ReactNode;
  missions: ReactNode;
}

export default function GameLayout({
  statusBar,
  buildMenu,
  grid,
  inspector,
  finance,
  research,
  charts,
  notifications,
  missions,
}: Props) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-100">
      {statusBar}

      <main className="flex-1 overflow-hidden p-3">
        <div className="flex h-full space-x-3">
          <LeftSidebar buildMenu={buildMenu} notifications={notifications} />

          <div className="grid h-full grid-rows-[1fr_220px] gap-3">
            <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              {grid}
            </section>

            <div className="grid">
              <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                {charts}
              </section>
            </div>
          </div>

          <RightPanel
            inspector={inspector}
            finance={finance}
            research={research}
          />
        </div>
      </main>

      <MissionDrawer>{missions}</MissionDrawer>
    </div>
  );
}
