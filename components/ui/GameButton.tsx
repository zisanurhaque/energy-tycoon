import { ReactNode } from "react";
import { gameUI } from "./game";

interface Props {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "success" | "warning" | "danger";
  disabled?: boolean;
}

export default function GameButton({
  children,
  onClick,
  variant = "primary",
  disabled,
}: Props) {
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700",
    success: "bg-emerald-600 hover:bg-emerald-700 text-white",
    warning: "bg-amber-100 hover:bg-amber-200 text-amber-700",
    danger: "bg-red-50 hover:bg-red-100 text-red-600",
  };

  return (
    <button
      onClick={onClick}
      className={`${gameUI.button} ${variants[variant]}`}
      disabled={disabled ? disabled : false}
    >
      {children}
    </button>
  );
}
