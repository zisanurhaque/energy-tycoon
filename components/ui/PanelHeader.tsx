"use client";

import { ReactNode } from "react";
import { gameUI } from "./game";

interface Props {
  title: string;
  icon?: ReactNode;
  subtitle?: string;
  right?: ReactNode;
}

export default function PanelHeader({ icon, title, subtitle, right }: Props) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 p-3">
      <div className="flex items-center gap-3">
        {icon && (
          <div className={`${gameUI.icon} bg-blue-50 text-blue-600`}>
            {icon}
          </div>
        )}

        <div>
          <h2 className={gameUI.title}>{title}</h2>

          {subtitle && <p className={gameUI.subtitle}>{subtitle}</p>}
        </div>
      </div>

      {right && <div className="flex items-center gap-2">{right}</div>}
    </div>
  );
}
