"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TerminalLine {
  text: string;
  delay?: number;
  color?: "accent" | "muted" | "success";
}

interface TerminalProps {
  lines: TerminalLine[];
  className?: string;
  onComplete?: () => void;
  showPrompt?: boolean;
}

const colorClasses = {
  accent: "text-accent",
  muted: "text-text-muted",
  success: "text-emerald-400",
};

export function Terminal({
  lines,
  className,
  onComplete,
  showPrompt = true,
}: TerminalProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    if (visibleCount >= lines.length) {
      onComplete?.();
      return;
    }
    const delay = lines[visibleCount].delay ?? 600;
    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [visibleCount, lines, onComplete]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={cn(
        "glass-card rounded-lg p-4 md:p-5 overflow-hidden",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-3 md:mb-4">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-auto font-mono-label text-[10px] text-text-muted uppercase tracking-widest">
          terminal
        </span>
      </div>
      <div className="font-mono-label text-sm md:text-base leading-relaxed min-h-[4rem]">
        <AnimatePresence>
          {lines.slice(0, visibleCount).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={cn("flex gap-2", colorClasses[line.color || "accent"])}
            >
              {showPrompt && (
                <span className="text-text-muted select-none">{">"}</span>
              )}
              <span className="accent-glow inline-block rounded px-1">
                {line.text}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="flex gap-2 mt-1">
          {showPrompt && <span className="text-text-muted select-none">{">"}</span>}
          <span
            className={cn(
              "inline-block w-2 h-4 md:h-5 bg-accent/80 transition-opacity duration-100",
              cursorVisible ? "opacity-100" : "opacity-0"
            )}
          />
        </div>
      </div>
    </div>
  );
}
