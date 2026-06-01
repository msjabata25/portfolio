"use client";

import { useEffect, useState } from "react";
import type { NavSection } from "@/lib/content";

const SECTION_IDS: NavSection[] = ["about", "work", "contact"];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState<NavSection | null>(null);

  useEffect(() => {
    const visible = new Map<NavSection, number>();

    const observers = SECTION_IDS.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          let best: NavSection | null = null;
          let bestRatio = 0;
          visible.forEach((ratio, sectionId) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = sectionId;
            }
          });
          setActiveSection(bestRatio > 0 ? best : null);
        },
        {
          rootMargin: "-20% 0px -55% 0px",
          threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
        },
      );

      observer.observe(element);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return activeSection;
}
