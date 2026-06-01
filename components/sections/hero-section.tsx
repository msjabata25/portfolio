"use client";

import { motion } from "framer-motion";
import { GradualTextReveal } from "@/components/ui/gradual-text-reveal";
import { InteractiveAuroraBackground } from "@/components/ui/interactive-aurora-background";
import { GlassNav } from "@/components/ui/glass-nav";
import { siteContent } from "@/lib/content";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-32"
    >
      <InteractiveAuroraBackground />
      <GlassNav />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <GradualTextReveal
          text={siteContent.eyebrow}
          delay={0.1}
          className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-ink/60"
        />

        <h1 className="font-display flex flex-col text-5xl font-bold leading-[0.95] tracking-tight text-ink sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="block">
            <GradualTextReveal text={siteContent.name.first} delay={0.2} />
          </span>
          <span className="block">
            <GradualTextReveal text={siteContent.name.last} delay={0.38} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22, delay: 0.9 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70 sm:text-xl"
        >
          {siteContent.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 22, delay: 1.1 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#work"
            className="rounded-full border border-ink/15 bg-surface/50 px-8 py-3.5 text-sm font-semibold text-ink backdrop-blur-sm transition-colors hover:bg-surface"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-accent/25 transition-transform hover:scale-[1.02]"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
