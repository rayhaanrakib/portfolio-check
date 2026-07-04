"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { SectionLabel } from "@/components/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { StaggerContainer, StaggerItem } from "@/components/animations/Stagger";
import type { Certification, Education as EducationType } from "@/lib/types";

interface EducationProps {
  education: EducationType;
  certifications: Certification[];
}

export function Education({ education, certifications }: EducationProps) {
  return (
    <section id="education" className="relative px-4 py-28 md:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionLabel number="03" label="education" />

        <div className="mb-12 max-w-3xl">
          <TextReveal
            as="h2"
            className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl"
          >
            Learning by doing, and doing by learning.
          </TextReveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <StaggerContainer stagger={0.1}>
            <StaggerItem>
              <motion.div
                className="glass-card rounded-2xl p-6 md:p-8"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="rounded-full bg-accent/10 p-2.5 text-accent">
                    <GraduationCap size={22} />
                  </div>
                  <span className="font-mono-label text-xs uppercase tracking-widest text-text-muted">
                    // degree
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white md:text-2xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-text-secondary">{education.field}</p>
                <p className="mt-3 text-sm text-text-muted">
                  {education.institution}
                </p>
                <div className="mt-5 flex items-center gap-2 text-sm font-medium text-accent">
                  <Calendar size={14} />
                  <span>
                    {education.startYear} — {education.status}
                  </span>
                </div>
                <p className="mt-2 text-xs text-text-muted">
                  {education.statusNote}
                </p>
              </motion.div>
            </StaggerItem>
          </StaggerContainer>

          <StaggerContainer stagger={0.1} delayChildren={0.15}>
            {certifications.map((cert, i) => (
              <StaggerItem key={`${cert.title}-${i}`}>
                <motion.div
                  className="glass-card rounded-2xl p-6 md:p-8"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="rounded-full bg-accent/10 p-2.5 text-accent">
                      <Award size={22} />
                    </div>
                    <span className="font-mono-label text-xs uppercase tracking-widest text-text-muted">
                      // cert.{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white md:text-2xl">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-text-secondary">{cert.issuer}</p>
                  <p className="mt-3 text-sm font-medium text-accent">
                    {cert.year}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
