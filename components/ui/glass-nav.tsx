"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: siteContent.nav.about, href: "#about" },
  { label: siteContent.nav.work, href: "#work" },
  { label: siteContent.nav.contact, href: "#contact" },
];

export function GlassNav({ className }: { className?: string }) {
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
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-surface/60 hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </div>
      <a
        href="#contact"
        className="rounded-full border border-highlight/40 bg-highlight/10 px-5 py-2 text-sm font-semibold text-ink transition-colors hover:bg-highlight/20"
      >
        {siteContent.nav.cta}
      </a>
    </motion.nav>
  );
}
