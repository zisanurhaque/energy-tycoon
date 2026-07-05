import { ReactNode } from "react";
import { gameUI } from "./game";

interface Props {
  title: string;
  children: ReactNode;
}

export default function GameSection({ title, children }: Props) {
  return (
    <div className={`${gameUI.section} p-3`}>
      {title && <h3 className={`${gameUI.title} mb-2`}>{title}</h3>}

      <div className="space-y-2">{children}</div>
    </div>
  );
}
