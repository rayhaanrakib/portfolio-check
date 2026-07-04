"use client";

import { useState } from "react";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiTypescript,
  SiWordpress,
  SiElementor,
  SiShopify,
  SiSublimetext,
  SiFigma,
  SiFramer,
  SiGoogle,
  SiNeon,
} from "react-icons/si";
import {
  Layers,
  Code2,
  Briefcase,
  Palette,
  PenTool,
  LayoutTemplate,
  Video,
  Monitor,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  react: SiReact,
  javascript: SiJavascript,
  html5: SiHtml5,
  css: SiCss,
  tailwindcss: SiTailwindcss,
  bootstrap: SiBootstrap,
  express: SiExpress,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  neon: SiNeon,
  supabase: SiSupabase,
  typescript: SiTypescript,
  oop: Layers,
  wordpress: SiWordpress,
  elementor: SiElementor,
  shopify: SiShopify,
  vscode: Monitor,
  sublime: SiSublimetext,
  figma: SiFigma,
  framer: SiFramer,
  office: Briefcase,
  google: SiGoogle,
  adobe: Palette,
  photoshop: Palette,
  illustrator: PenTool,
  xd: LayoutTemplate,
  premiere: Video,
};

interface SkillIconProps {
  name: string;
  icon?: string;
  className?: string;
  size?: number;
}

export function SkillIcon({ name, icon, className, size = 24 }: SkillIconProps) {
  const [hovered, setHovered] = useState(false);
  const Icon = icon ? iconMap[icon] ?? Code2 : Code2;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center transition-transform duration-300 ease-out",
        hovered && "scale-110",
        className
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Icon
        size={size}
        className={cn(
          "transition-colors duration-300",
          hovered ? "text-accent" : "text-text-secondary"
        )}
      />
      <span className="sr-only">{name}</span>
    </span>
  );
}
