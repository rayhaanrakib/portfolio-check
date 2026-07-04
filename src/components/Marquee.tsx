"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  pauseOnHover?: boolean;
  direction?: "left" | "right";
}

export function Marquee({
  children,
  className,
  speed = 40,
  pauseOnHover = false,
  direction = "left",
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden whitespace-nowrap",
        pauseOnHover && "group",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex will-change-transform",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animation: `marquee-${direction} ${speed}s linear infinite`,
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
