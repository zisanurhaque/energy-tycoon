"use client";

import { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  open: boolean;
  onToggle(): void;
  children: ReactNode;
}

export default function DockPanel({
  title,
  subtitle,
  open,
  onToggle,
  children,
}: Props) {
  return (
    <section
      className={`
        flex
        flex-col
        rounded-lg
        border
        border-slate-200
        bg-white
        shadow-sm
        overflow-hidden
        transition-all
        duration-300

        ${open ? "flex-1 min-h-0" : "h-11"}
      `}
    >
      <button
        onClick={onToggle}
        className="
          h-11
          px-4
          flex
          items-center
          justify-between
          border-b
          border-slate-200
          hover:bg-slate-50
          transition
          shrink-0
        "
      >
        <div className="text-left">
          <h3 className="text-sm font-semibold text-slate-800">{title}</h3>

          {subtitle && open && (
            <p className="text-[10px] text-slate-500">{subtitle}</p>
          )}
        </div>

        <ChevronDown
          size={18}
          className={`
            transition-transform
            duration-200

            ${open ? "" : "-rotate-90"}
          `}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "100%",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="flex-1 min-h-0 overflow-hidden"
          >
            <div className="h-full overflow-y-auto">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
