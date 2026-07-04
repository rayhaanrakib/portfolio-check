"use client";

import { Marquee } from "@/components/Marquee";

export function StatementMarquee() {
  const items = [
    "React",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "Tailwind",
    "Firebase",
    "Framer Motion",
  ];

  return (
    <div className="border-y border-white/10 bg-white/[0.02] py-5 overflow-hidden">
      <Marquee speed={30} pauseOnHover>
        <div className="flex items-center gap-8 px-4">
          {items.map((tech, i) => (
            <span
              key={i}
              className="flex items-center gap-8 font-display text-xl font-semibold text-white/80 md:text-2xl"
            >
              <span className="font-mono-label text-sm text-accent/80">{`//`}</span>
              {tech}
              <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
}
