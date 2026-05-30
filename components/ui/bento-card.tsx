"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  tag?: string;
  className?: string;
}

export function BentoCard({
  title,
  description,
  icon: Icon,
  tag,
  className,
}: BentoCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      whileHover={{ scale: 0.98, y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/8 bg-surface p-6 sm:p-8",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovering ? 1 : 0,
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, color-mix(in srgb, #A8BFE8 35%, transparent), transparent 45%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink/10 bg-background/60">
            <Icon className="h-5 w-5 text-ink" strokeWidth={1.75} />
          </div>
          {tag ? (
            <span className="rounded-full border border-highlight/30 bg-highlight/10 px-3 py-1 text-xs font-medium text-ink/70">
              {tag}
            </span>
          ) : null}
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65 sm:text-base">
          {description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-ink/50 transition-colors group-hover:text-ink/80">
          <span>Explore project</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>
    </motion.article>
  );
}
