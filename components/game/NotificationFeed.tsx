"use client";

import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";

import { LogEntry } from "@/types/GameStatsType";
import { AnimatePresence, motion } from "framer-motion";

interface Props {
  logs: LogEntry[];
}

export default function NotificationFeed({ logs }: Props) {
  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex-1 overflow-auto">
        <AnimatePresence>
          {logs.length === 0 && (
            <div className="flex h-full items-center justify-center text-slate-400">
              No events yet
            </div>
          )}

          {logs
            .slice()
            .reverse()
            .map((log) => (
              <LogItem key={log.id} log={log} />
            ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function LogItem({ log }: { log: LogEntry }) {
  const config = {
    success: {
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },

    warning: {
      icon: AlertTriangle,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },

    error: {
      icon: XCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },

    info: {
      icon: Info,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
  }[log.type];

  const Icon = config.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
      className={`border-b px-4 py-3 ${config.bg}`}
    >
      <div className="flex gap-3">
        <div className={`mt-0.5 ${config.color}`}>
          <Icon size={18} />
        </div>

        <div className="flex-1">
          <p className="text-sm text-slate-700 leading-relaxed">{log.msg}</p>
        </div>
      </div>
    </motion.div>
  );
}
