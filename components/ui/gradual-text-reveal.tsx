"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: {},
  visible: (delay: number) => ({
    transition: {
      staggerChildren: 0.03,
      delayChildren: delay,
    },
  }),
};

const charVariants = {
  hidden: {
    y: "110%",
    opacity: 0,
    rotateX: 40,
  },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      type: "spring" as const,
      stiffness: 380,
      damping: 18,
      mass: 0.8,
    },
  },
};

interface GradualTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "span" | "h1" | "h2" | "p";
}

export function GradualTextReveal({
  text,
  className,
  delay = 0,
  as: Tag = "span",
}: GradualTextRevealProps) {
  const characters = text.split("");

  return (
    <Tag className={cn("inline-block", className)}>
      <motion.span
        className="inline-flex flex-wrap"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        custom={delay}
      >
        {characters.map((char, index) => (
          <span key={`${char}-${index}`} className="inline-block overflow-hidden">
            <motion.span
              className="inline-block"
              variants={charVariants}
              style={{ display: "inline-block" }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
