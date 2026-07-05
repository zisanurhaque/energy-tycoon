"use client";

import { Target, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

interface Props {
  children: React.ReactNode;
}

export default function MissionDrawer({ children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.2 }}
            className="
                        fixed
                        bottom-20
                        right-5
                        w-80
                        h-96
                        rounded-xl
                        border
                        border-white/30
                        bg-white/80
                        backdrop-blur-xl
                        shadow-2xl
                        overflow-hidden
                        z-50
                        "
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="
                fixed
                bottom-5
                right-5
                h-12
                px-5
                rounded-full
                border
                border-white/30
                bg-white/60
                backdrop-blur-xl
                shadow-xl
                flex
                items-center
                gap-2
                z-50
                "
      >
        <Target size={18} />

        <span className="text-sm font-semibold">Missions</span>

        <ChevronUp
          size={16}
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </motion.button>
    </>
  );
}
