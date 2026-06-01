"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/lib/content";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const navLinks = [
  { id: "about" as const, label: siteContent.nav.about, href: "#about" },
  { id: "work" as const, label: siteContent.nav.work, href: "#work" },
];

const activePillClass =
  "border border-highlight/40 bg-highlight/10 text-ink shadow-sm";

const inactivePillClass =
  "border border-transparent text-ink/80 hover:bg-surface/60 hover:text-ink";

export function GlassNav({ className }: { className?: string }) {
  const activeSection = useActiveSection();

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.2 }}
      className={cn(
        "fixed left-1/2 top-6 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-ink/10 bg-surface/40 px-2 py-2 shadow-lg backdrop-blur-md",
        className,
      )}
    >
      <div className="hidden items-center gap-1 sm:flex">
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                isActive ? activePillClass : inactivePillClass,
              )}
            >
              {link.label}
            </a>
          );
        })}
      </div>
      <a
        href="#contact"
        className={cn(
          "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
          activeSection === "contact" ? activePillClass : inactivePillClass,
        )}
      >
        {siteContent.nav.cta}
      </a>
    </motion.nav>
  );
}
