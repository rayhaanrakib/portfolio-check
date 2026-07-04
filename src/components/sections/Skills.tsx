"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import { SkillIcon } from "@/components/SkillIcon";
import type { SkillCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SkillsProps {
  categories: SkillCategory[];
}

export function Skills({ categories }: SkillsProps) {
  return (
    <section id="skills" className="relative px-4 py-28 md:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <SectionLabel number="02" label="skills" />

        <div className="mb-16 max-w-3xl">
          <TextReveal
            as="h2"
            className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl"
          >
            Tools I use to build
            end-to-end products.
          </TextReveal>
        </div>

        <div className="grid gap-10 md:gap-12">
          {categories.map((category, ci) => (
            <div key={category.name}>
              <div className="mb-5 flex items-center gap-3">
                <span className="font-mono-label text-xs uppercase tracking-widest text-text-muted">
                  // {String(ci + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-medium text-white md:text-xl">
                  {category.name}
                </h3>
                <span className="ml-auto h-px flex-1 bg-white/10" />
              </div>

              {category.name.toLowerCase().includes("soft") ? (
                <motion.div
                  className="flex flex-wrap gap-3"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.04 },
                    },
                  }}
                >
                  {category.items.map((skill) => (
                    <motion.span
                      key={skill.name}
                      variants={{
                        hidden: { opacity: 0, scale: 0.9 },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          transition: { ease: [0.16, 1, 0.3, 1], duration: 0.4 },
                        },
                      }}
                      className="rounded-full glass px-4 py-2 text-sm text-text-secondary transition-colors hover:border-white/20 hover:text-white"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </motion.div>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                  {category.items.map((skill, si) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: si * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={{
                        y: -6,
                        transition: { duration: 0.25 },
                      }}
                      className={cn(
                        "group flex flex-col items-center justify-center gap-3 rounded-xl glass-card p-4 text-center md:p-5",
                        "cursor-default focus-within:outline-none focus-within:ring-2 focus-within:ring-accent/50"
                      )}
                      tabIndex={0}
                    >
                      <SkillIcon
                        name={skill.name}
                        icon={skill.icon}
                        size={28}
                        className="transition-transform duration-300 group-hover:scale-110 group-focus:scale-110"
                      />
                      <span className="text-xs font-medium text-text-secondary transition-colors group-hover:text-white md:text-sm">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
