"use client";

import { motion } from "framer-motion";
import { BentoGrid } from "@/components/ui/bento-grid";

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="relative px-6 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 hardware-grid opacity-40" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 200, damping: 28 }}
        className="relative mx-auto max-w-6xl"
      >
        <BentoGrid />
      </motion.div>
    </section>
  );
}
