"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ExternalLink, Calendar, Layers, AlertTriangle, Rocket, Target } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";
import { MagneticButton } from "@/components/animations/MagneticButton";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function useFocusTrap(active: boolean, containerRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!active || !containerRef.current) return;

    const container = containerRef.current;
    const focusable = container.querySelectorAll<HTMLElement>(
      'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    container.addEventListener("keydown", handleKeyDown);
    return () => container.removeEventListener("keydown", handleKeyDown);
  }, [active, containerRef]);
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const open = !!project;
  useFocusTrap(open, containerRef);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[100]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-end justify-center md:items-center md:p-6">
            <motion.div
              ref={containerRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "glass-card relative flex h-full w-full flex-col overflow-hidden rounded-none outline-none md:h-auto md:max-h-[85vh] md:w-full md:max-w-5xl md:rounded-2xl"
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 rounded-full bg-black/40 p-2 text-text-secondary transition-colors hover:text-white"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>

              <div className="overflow-y-auto">
                <div className="grid gap-8 p-6 md:p-8 lg:grid-cols-2 lg:items-start">
                  <div>
                    <span className="section-eyebrow mb-2 inline-block">
                      // project.{project.slug}
                    </span>
                    <h2
                      id="project-modal-title"
                      className="font-display text-2xl font-bold leading-tight text-white md:text-4xl lg:text-5xl"
                    >
                      {project.name}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium text-text-secondary">
                        <Calendar size={13} /> {project.timeline}
                      </span>
                      {project.inProgress && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent">
                          In Progress
                        </span>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.liveUrl && project.liveUrl !== "#" ? (
                        <MagneticButton strength={0.25}>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_24px_rgba(245,158,11,0.35)]"
                          >
                            <ExternalLink size={16} /> Live Site
                          </a>
                        </MagneticButton>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-text-muted">
                          <ExternalLink size={16} /> Live link coming soon
                        </span>
                      )}
                      <MagneticButton strength={0.25}>
                        <a
                          href={project.githubClientUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10",
                            project.githubClientUrl === "#" && "opacity-60"
                          )}
                        >
                          <FaGithub size={16} /> GitHub
                        </a>
                      </MagneticButton>
                    </div>

                    <section className="mt-8">
                      <h3 className="mb-4 font-display text-lg font-semibold text-white md:text-xl">
                        3 Highlight Features
                      </h3>
                      <StaggerContainer className="space-y-3" stagger={0.05}>
                        {project.features.map((feature, i) => (
                          <StaggerItem key={i}>
                            <div className="flex items-start gap-3 rounded-xl glass p-4">
                              <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-bold text-accent">
                                {i + 1}
                              </span>
                              <span className="text-sm leading-relaxed text-text-secondary">
                                {feature}
                              </span>
                            </div>
                          </StaggerItem>
                        ))}
                      </StaggerContainer>
                    </section>
                  </div>

                  <div className="space-y-6">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl glass">
                      <Image
                        src={project.cover}
                        alt={project.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
                    </div>

                    <div className="glass rounded-2xl p-5">
                      <div className="mb-4 flex items-center gap-2 text-accent">
                        <Layers size={18} />
                        <h3 className="font-display text-lg font-semibold text-white">
                          Tech Stack
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="glass rounded-2xl p-5">
                        <div className="mb-3 flex items-center gap-2 text-accent">
                          <AlertTriangle size={18} />
                          <h3 className="font-display text-base font-semibold text-white">
                            Challenges
                          </h3>
                        </div>
                        <ul className="space-y-2">
                          {project.challenges.map((challenge, i) => (
                            <li
                              key={i}
                              className="text-sm leading-relaxed text-text-secondary"
                            >
                              {challenge}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="glass rounded-2xl p-5">
                        <div className="mb-3 flex items-center gap-2 text-accent">
                          <Rocket size={18} />
                          <h3 className="font-display text-base font-semibold text-white">
                            Future Plans
                          </h3>
                        </div>
                        <ul className="space-y-2">
                          {project.future.map((plan, i) => (
                            <li
                              key={i}
                              className="text-sm leading-relaxed text-text-secondary"
                            >
                              {plan}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="glass rounded-2xl p-5">
                      <div className="mb-4 flex items-center gap-2 text-accent">
                        <Target size={18} />
                        <h3 className="font-display text-lg font-semibold text-white">
                          Highlights
                        </h3>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {project.metrics.map((metric, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-white/5 p-3 text-center"
                          >
                            <p className="font-display text-lg font-bold text-white md:text-2xl">
                              {metric.value}
                            </p>
                            <p className="mt-1 text-[10px] text-text-muted md:text-xs">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                      <p className="mt-3 text-[10px] text-text-muted">
                        // TODO: verify with Rayhan / replace with real
                        Lighthouse or analytics numbers
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
