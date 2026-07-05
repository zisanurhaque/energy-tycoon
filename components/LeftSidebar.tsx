"use client";

import { ReactNode, useState } from "react";
import DockPanel from "@/components/DockPanel";

interface Props {
  buildMenu: ReactNode;
  notifications: ReactNode;
}

export default function LeftSidebar({ buildMenu, notifications }: Props) {
  const [open, setOpen] = useState<"build" | "logs">("build");

  return (
    <aside
      className="
        w-72
        h-full
        flex
        flex-col
        gap-2
        shrink-0
      "
    >
      <DockPanel
        title="Construction"
        subtitle="Build new infrastructure"
        open={open === "build"}
        onToggle={() => setOpen("build")}
      >
        {buildMenu}
      </DockPanel>

      <DockPanel
        title="Event Log"
        subtitle="Latest simulation events"
        open={open === "logs"}
        onToggle={() => setOpen("logs")}
      >
        {notifications}
      </DockPanel>
    </aside>
  );
}
