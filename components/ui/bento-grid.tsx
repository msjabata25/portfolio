"use client";

import { BarChart3, Bot, Film, Shield } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BentoCard } from "@/components/ui/bento-card";
import { GradualTextReveal } from "@/components/ui/gradual-text-reveal";
import { cn } from "@/lib/utils";

export interface ProjectItem {
  title: string;
  description: string;
  icon: LucideIcon;
  tag: string;
  className: string;
}

export const projects: ProjectItem[] = [
  {
    title: "Pragma",
    description:
      "Scans your repo with Semgrep, runs a RAG-powered agent through OWASP + CWE knowledge, and generates plain-English security reports in Technical, CEO, and Public modes.",
    icon: Shield,
    tag: "AI Security",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Reel-Mind",
    description:
      "Drop a URL → yt-dlp grabs the reel → Gemini categorizes it → Supabase saves it. Actually worked. Instagram killed it. Open-sourced and moved on.",
    icon: Film,
    tag: "Full-Stack",
    className: "md:col-span-2",
  },
  {
    title: "Sales Dashboard",
    description:
      "My first real Python project — revenue, expenses, profit, and customers across four chart types. Everyone has an origin story. This is mine.",
    icon: BarChart3,
    tag: "Python",
    className: "md:col-span-1",
  },
  {
    title: "Assistive Robotics",
    description:
      "Socially assistive robots for autistic children — dual-role AI layer as companion and passive clinical observer. Currently in active development.",
    icon: Bot,
    tag: "Robotics",
    className: "md:col-span-1",
  },
];

export function BentoGrid({ className }: { className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-12">
        <GradualTextReveal
          text="Things I've Shipped"
          className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        />
        <p className="mt-4 max-w-lg text-ink/65">
          From RAG security scanners to reel organizers — always cooking something.
        </p>
      </div>

      <div className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
        {projects.map((project) => (
          <BentoCard
            key={project.title}
            title={project.title}
            description={project.description}
            icon={project.icon}
            tag={project.tag}
            className={project.className}
          />
        ))}
      </div>
    </div>
  );
}
