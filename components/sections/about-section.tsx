"use client";

import { motion } from "framer-motion";
import { GradualTextReveal } from "@/components/ui/gradual-text-reveal";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 hardware-grid opacity-25" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 200, damping: 28 }}
          className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center"
        >
          <div>
            <GradualTextReveal
              text={siteContent.about.headline}
              className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            />
            <p className="mt-6 text-lg leading-relaxed text-ink/70">
              {siteContent.about.lead}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-ink/8 bg-surface/60 p-8 backdrop-blur-sm sm:p-10">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, #A8BFE8 0%, transparent 70%)",
              }}
            />
            <div className="relative space-y-5 text-base leading-relaxed text-ink/75">
              {siteContent.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="relative mt-8 flex flex-wrap gap-2">
              {siteContent.about.skills.map((skill) => (
                <span
                  key={skill}
                  className={cn(
                    "rounded-full border border-ink/10 bg-background/70 px-3 py-1.5 text-xs font-medium text-ink/70",
                  )}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 28 }}
          className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {siteContent.about.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-ink/8 bg-surface/40 px-5 py-6 text-center backdrop-blur-sm"
            >
              <div className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-ink/50">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
