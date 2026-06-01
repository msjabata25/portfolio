"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlobConfig {
  id: string;
  baseX: number;
  baseY: number;
  size: string;
  gradient: string;
  repelStrength: number;
}

const BLOBS: BlobConfig[] = [
  {
    id: "accent",
    baseX: 0.2,
    baseY: 0.25,
    size: "min(80vw, 720px)",
    gradient:
      "radial-gradient(circle, #A8BFE8 0%, color-mix(in srgb, #A8BFE8 40%, transparent) 50%, transparent 70%)",
    repelStrength: 140,
  },
  {
    id: "highlight",
    baseX: 0.78,
    baseY: 0.72,
    size: "min(70vw, 620px)",
    gradient:
      "radial-gradient(circle, #C49A82 0%, color-mix(in srgb, #C49A82 45%, transparent) 55%, transparent 75%)",
    repelStrength: 120,
  },
  {
    id: "blend",
    baseX: 0.5,
    baseY: 0.48,
    size: "min(55vw, 480px)",
    gradient:
      "radial-gradient(circle, color-mix(in srgb, #A8BFE8 50%, #C49A82) 0%, transparent 65%)",
    repelStrength: 100,
  },
];

function InteractiveBlob({
  config,
  mouseX,
  mouseY,
  isActive,
}: {
  config: BlobConfig;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
  isActive: boolean;
}) {
  const offsetX = useTransform([mouseX, mouseY], ([mx, my]: number[]) => {
    if (!isActive) return 0;
    const dx = config.baseX - mx;
    const dy = config.baseY - my;
    const distance = Math.hypot(dx, dy) + 0.08;
    return (dx / distance) * config.repelStrength;
  });

  const offsetY = useTransform([mouseX, mouseY], ([mx, my]: number[]) => {
    if (!isActive) return 0;
    const dx = config.baseX - mx;
    const dy = config.baseY - my;
    const distance = Math.hypot(dx, dy) + 0.08;
    return (dy / distance) * config.repelStrength;
  });

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: config.size,
        height: config.size,
        left: `${config.baseX * 100}%`,
        top: `${config.baseY * 100}%`,
        x: offsetX,
        y: offsetY,
        translate: "-50% -50%",
        background: config.gradient,
        opacity: config.id === "blend" ? 0.35 : 1,
      }}
    />
  );
}

export function CursorHalo({
  isInsideHero,
  mouse,
}: {
  isInsideHero: boolean;
  mouse: { x: number; y: number };
}) {
  if (isInsideHero) return null;

  return (
    <div
      className="pointer-events-none fixed z-[200]"
      style={{
        left: mouse.x,
        top: mouse.y,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="relative flex h-14 w-14 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-accent/50 bg-accent/10 shadow-[0_0_24px_8px_color-mix(in_srgb,#A8BFE8_35%,transparent)]" />
        <div className="absolute inset-2 rounded-full border border-highlight/30 bg-highlight/5" />
      </div>
    </div>
  );
}

export function InteractiveAuroraBackground({
  className,
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInsideHero, setIsInsideHero] = useState(false);
  const [globalMouse, setGlobalMouse] = useState({ x: 0, y: 0 });

  const mouseX = useSpring(0.5, { stiffness: 80, damping: 22, mass: 0.6 });
  const mouseY = useSpring(0.5, { stiffness: 80, damping: 22, mass: 0.6 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      const position = { x: event.clientX, y: event.clientY };
      setGlobalMouse(position);

      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      setIsInsideHero(inside);

      if (inside) {
        mouseX.set((event.clientX - rect.left) / rect.width);
        mouseY.set((event.clientY - rect.top) / rect.height);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <>
      <div
        ref={containerRef}
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 overflow-hidden blur-[80px] opacity-70",
          className,
        )}
      >
        {BLOBS.map((blob) => (
          <InteractiveBlob
            key={blob.id}
            config={blob}
            mouseX={mouseX}
            mouseY={mouseY}
            isActive={isInsideHero}
          />
        ))}
      </div>
      <CursorHalo isInsideHero={isInsideHero} mouse={globalMouse} />
    </>
  );
}
