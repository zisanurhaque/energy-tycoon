"use client";

import { ReactNode, useState } from "react";
import DockPanel from "./DockPanel";

interface Props {
  inspector: ReactNode;
  finance: ReactNode;
  research: ReactNode;
}

export default function RightPanel({ inspector, finance, research }: Props) {
  const [open, setOpen] = useState<"inspector" | "finance" | "research">(
    "inspector",
  );

  return (
    <aside
      className="
        w-80
        h-full
        flex
        flex-col
        gap-2
        shrink-0
      "
    >
      <DockPanel
        title="Inspector"
        subtitle="Selected building details"
        open={open === "inspector"}
        onToggle={() => setOpen("inspector")}
      >
        {inspector}
      </DockPanel>

      <DockPanel
        title="Finance"
        subtitle="Economy & taxation"
        open={open === "finance"}
        onToggle={() => setOpen("finance")}
      >
        {finance}
      </DockPanel>

      <DockPanel
        title="Research"
        subtitle="Technology progression"
        open={open === "research"}
        onToggle={() => setOpen("research")}
      >
        {research}
      </DockPanel>
    </aside>
  );
}
