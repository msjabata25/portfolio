"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const blobVariants = {
  accent: {
    animate: {
      x: [0, 80, -40, 0],
      y: [0, -60, 40, 0],
      scale: [1, 1.15, 0.95, 1],
    },
    transition: { duration: 22, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const },
  },
  highlight: {
    animate: {
      x: [0, -70, 50, 0],
      y: [0, 50, -30, 0],
      scale: [1, 0.9, 1.1, 1],
    },
    transition: { duration: 18, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const },
  },
  blend: {
    animate: {
      x: [0, 40, -60, 0],
      y: [0, 30, -50, 0],
      scale: [1, 1.05, 0.98, 1],
    },
    transition: { duration: 25, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const },
  },
};

export function AuroraBackground({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden blur-[80px] opacity-70",
        className,
      )}
    >
      <motion.div
        className="absolute -left-[20%] -top-[20%] h-[80vw] w-[80vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, #A8BFE8 0%, color-mix(in srgb, #A8BFE8 40%, transparent) 50%, transparent 70%)",
        }}
        animate={blobVariants.accent.animate}
        transition={blobVariants.accent.transition}
      />
      <motion.div
        className="absolute -bottom-[15%] -right-[10%] h-[70vw] w-[70vw] rounded-full"
        style={{
          background:
            "radial-gradient(circle, #C49A82 0%, color-mix(in srgb, #C49A82 45%, transparent) 55%, transparent 75%)",
        }}
        animate={blobVariants.highlight.animate}
        transition={blobVariants.highlight.transition}
      />
      <motion.div
        className="absolute left-[30%] top-[40%] h-[50vw] w-[50vw] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, #A8BFE8 50%, #C49A82) 0%, transparent 65%)",
        }}
        animate={blobVariants.blend.animate}
        transition={blobVariants.blend.transition}
      />
    </div>
  );
}
