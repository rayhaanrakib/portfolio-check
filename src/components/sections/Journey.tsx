"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import { SectionLabel } from "@/components/SectionLabel";
import { TextReveal } from "@/components/animations/TextReveal";
import type { JourneyEvent } from "@/lib/types";
import { cn } from "@/lib/utils";

interface JourneyProps {
  events: JourneyEvent[];
}

export function Journey({ events }: JourneyProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              end: "bottom 70%",
              scrub: 1,
            },
          }
        );
      }

      itemsRef.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [events]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative px-4 py-28 md:px-6 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <SectionLabel number="04" label="journey" />

        <div className="mb-16 max-w-3xl">
          <TextReveal
            as="h2"
            className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl"
          >
            From first components to
            full-stack ownership.
          </TextReveal>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px origin-top bg-accent md:-translate-x-1/2"
            style={{ transform: "scaleY(0)" }}
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-12">
            {events.map((event, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={i}
                  ref={(el) => {
                    itemsRef.current[i] = el;
                  }}
                  className={cn(
                    "relative grid items-center gap-6 md:grid-cols-2",
                    isLeft ? "md:text-right" : "md:text-left"
                  )}
                >
                  <div
                    className={cn(
                      "pl-12 md:pl-0",
                      isLeft ? "md:order-1 md:pr-12" : "md:order-2 md:pl-12"
                    )}
                  >
                    <div className="glass-card inline-block rounded-xl p-5 md:p-6">
                      <span className="font-mono-label text-xs uppercase tracking-widest text-accent">
                        {event.year}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold text-white md:text-xl">
                        {event.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary md:text-base">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "absolute left-4 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center rounded-full border border-accent/40 bg-base md:left-1/2 md:-translate-x-1/2",
                      isLeft ? "md:order-2" : "md:order-1"
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </div>

                  <div
                    className={cn(
                      "hidden md:block",
                      isLeft ? "md:order-2 md:pl-12" : "md:order-1 md:pr-12"
                    )}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
