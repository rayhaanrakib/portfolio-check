"use client";

import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[], offset = 0.5) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");

  useEffect(() => {
    if (sectionIds.length === 0) return;

    const observers: IntersectionObserver[] = [];
    const ratios = new Map<string, number>();

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        ratios.set(entry.target.id, entry.intersectionRatio);
      });

      let maxRatio = 0;
      let currentId = sectionIds[0] ?? "";
      sectionIds.forEach((id) => {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > maxRatio) {
          maxRatio = ratio;
          currentId = id;
        }
      });
      setActiveId(currentId);
    };

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(handleIntersection, {
        root: null,
        rootMargin: `-${Math.round(offset * 100)}% 0px -${Math.round(
          (1 - offset) * 100
        )}% 0px`,
        threshold: [0, 0.25, 0.5, 0.75, 1],
      });
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [sectionIds, offset]);

  return activeId;
}
