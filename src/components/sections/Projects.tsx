"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { Terminal, type TerminalLine } from "@/components/Terminal";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { ProjectModal } from "@/components/ProjectModal";
import type { Project } from "@/lib/types";

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [terminalComplete, setTerminalComplete] = useState(false);

  const terminalLines: TerminalLine[] = [
    { text: "GET /api/projects", delay: 400, color: "accent" },
    { text: "→ 200 OK", delay: 600, color: "success" },
    { text: `→ payload: ${projects.length} project(s)`, delay: 500, color: "muted" },
    { text: "→ rendering grid...", delay: 700, color: "muted" },
  ];

  return (
    <section id="projects" className="relative px-4 py-28 md:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionLabel number="05" label="projects" />

        <div className="mb-10 grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <TextReveal
              as="h2"
              className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl"
            >
              Selected work.
            </TextReveal>
          </div>
          <div className="lg:justify-self-end">
            <Terminal
              lines={terminalLines}
              onComplete={() => setTerminalComplete(true)}
            />
          </div>
        </div>

        <StaggerContainer
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          stagger={0.1}
          delayChildren={terminalComplete ? 0.1 : 0.6}
        >
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <ProjectCard
                project={project}
                onSelect={() => setSelectedProject(project)}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group block w-full text-left focus:outline-none"
      aria-label={`View details for ${project.name}`}
    >
      <motion.article
        className="glass-card relative overflow-hidden rounded-2xl"
        whileHover={{ y: -8, rotateX: 2, rotateY: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={project.cover}
            alt={project.name}
            fill
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-base/20 to-transparent" />

          {project.inProgress && (
            <span className="absolute right-3 top-3 rounded-full bg-accent/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
              In Progress
            </span>
          )}

          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <MagneticButton strength={0.15}>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black">
                View Details <ArrowUpRight size={16} />
              </span>
            </MagneticButton>
          </motion.div>
        </div>

        <div className="p-5 md:p-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-text-muted"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-text-muted">
                +{project.stack.length - 4}
              </span>
            )}
          </div>
          <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-accent">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">
            {project.tagline}
          </p>

          <div className="mt-4 border-t border-white/10 pt-4">
            <span className="font-mono-label text-xs text-text-muted">
              {project.timeline}
            </span>
          </div>
        </div>
      </motion.article>
    </button>
  );
}
