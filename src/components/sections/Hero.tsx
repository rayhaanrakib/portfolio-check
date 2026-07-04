"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Download, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { TextReveal } from "@/components/animations/TextReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen items-center px-4 pt-32 pb-20 md:px-6 lg:px-12"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y, opacity }}
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-white/[0.03] blur-[100px]" />
      </motion.div>

      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
        <StaggerContainer className="order-2 lg:order-1" stagger={0.12}>
          <StaggerItem>
            <span className="section-eyebrow mb-4 inline-block">
              // full-stack developer
            </span>
          </StaggerItem>

          <StaggerItem>
            <TextReveal
              as="h1"
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl"
            >
              {profile.name}
            </TextReveal>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary md:text-xl">
              {profile.tagline}
            </p>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-3 flex items-center gap-2 text-sm text-text-muted">
              <MapPin size={14} />
              <span>{profile.location}</span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton strength={0.25}>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-black transition-shadow hover:shadow-[0_0_24px_rgba(245,158,11,0.35)]"
                >
                  <Download size={16} />
                  View Resume
                </a>
              </MagneticButton>

              <MagneticButton strength={0.25}>
                <button
                  onClick={() => scrollTo("#projects")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  See Projects
                </button>
              </MagneticButton>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="mt-8 flex items-center gap-4">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-text-secondary transition-colors hover:text-white"
                aria-label="GitHub"
              >
                <FaGithub className="text-base transition-transform group-hover:scale-110" />
                <span className="hidden sm:inline">{profile.github}</span>
              </a>
              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "group flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-text-secondary transition-colors hover:text-white",
                  profile.linkedInUrl === "#" && "cursor-help opacity-70"
                )}
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-base transition-transform group-hover:scale-110" />
                <span className="hidden sm:inline">LinkedIn</span>
              </a>
            </div>
          </StaggerItem>
        </StaggerContainer>

        <motion.div
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative aspect-[3/4] w-full max-w-[360px] overflow-hidden rounded-2xl lg:max-w-[420px]">
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.1, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 768px) 80vw, 420px"
              />
            </motion.div>
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            <div className="absolute -bottom-6 -right-6 -z-10 h-full w-full rounded-2xl bg-accent/10 blur-2xl" />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-text-muted md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="block h-6 w-4 rounded-full border border-white/20" />
      </motion.div>
    </section>
  );
}
