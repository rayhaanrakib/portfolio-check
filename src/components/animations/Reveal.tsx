"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  as?: "div" | "span" | "p" | "h2" | "h3" | "li";
}

const distance = 32;

const offsets = {
  up: { y: distance, x: 0 },
  down: { y: -distance, x: 0 },
  left: { x: distance, y: 0 },
  right: { x: -distance, y: 0 },
};

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.25,
  as = "div",
}: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={cn(className)}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </Component>
  );
}
