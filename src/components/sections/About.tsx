"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";
import type { Profile } from "@/lib/types";

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  return (
    <section
      id="about"
      className="relative px-4 py-28 md:px-6 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel number="01" label="about" />

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <TextReveal
              as="h2"
              className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl"
            >
              A self-taught developer
              pushing into full-stack.
            </TextReveal>
          </div>

          <StaggerContainer className="flex flex-col gap-6" stagger={0.1}>
            <StaggerItem>
              <p className="text-lg leading-relaxed text-text-primary">
                {profile.about.intro}{" "}
                <span className="text-accent">{profile.location}</span>.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="leading-relaxed text-text-secondary">
                {profile.about.journey}
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="leading-relaxed text-text-secondary">
                {profile.about.work}
              </p>
            </StaggerItem>
            <StaggerItem>
              <motion.div
                className="glass-card rounded-xl p-5"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="font-mono-label text-xs uppercase tracking-widest text-accent mb-2">
                  // off-screen
                </p>
                <p className="text-sm text-text-secondary">
                  {profile.about.hobbies}
                </p>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
