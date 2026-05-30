"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface KeyDef {
  id: string;
  label: string;
  width?: number;
}

const KEY_ROWS: KeyDef[][] = [
  [
    { id: "`", label: "`" },
    { id: "1", label: "1" },
    { id: "2", label: "2" },
    { id: "3", label: "3" },
    { id: "4", label: "4" },
    { id: "5", label: "5" },
    { id: "6", label: "6" },
    { id: "7", label: "7" },
    { id: "8", label: "8" },
    { id: "9", label: "9" },
    { id: "0", label: "0" },
    { id: "-", label: "-" },
    { id: "=", label: "=" },
    { id: "Backspace", label: "⌫", width: 1.8 },
  ],
  [
    { id: "Tab", label: "Tab", width: 1.4 },
    { id: "q", label: "Q" },
    { id: "w", label: "W" },
    { id: "e", label: "E" },
    { id: "r", label: "R" },
    { id: "t", label: "T" },
    { id: "y", label: "Y" },
    { id: "u", label: "U" },
    { id: "i", label: "I" },
    { id: "o", label: "O" },
    { id: "p", label: "P" },
    { id: "[", label: "[" },
    { id: "]", label: "]" },
    { id: "\\", label: "\\", width: 1.2 },
  ],
  [
    { id: "CapsLock", label: "Caps", width: 1.6 },
    { id: "a", label: "A" },
    { id: "s", label: "S" },
    { id: "d", label: "D" },
    { id: "f", label: "F" },
    { id: "g", label: "G" },
    { id: "h", label: "H" },
    { id: "j", label: "J" },
    { id: "k", label: "K" },
    { id: "l", label: "L" },
    { id: ";", label: ";" },
    { id: "'", label: "'" },
    { id: "Enter", label: "Enter", width: 2 },
  ],
  [
    { id: "Shift", label: "Shift", width: 2.2 },
    { id: "z", label: "Z" },
    { id: "x", label: "X" },
    { id: "c", label: "C" },
    { id: "v", label: "V" },
    { id: "b", label: "B" },
    { id: "n", label: "N" },
    { id: "m", label: "M" },
    { id: ",", label: "," },
    { id: ".", label: "." },
    { id: "/", label: "/" },
    { id: "ShiftRight", label: "Shift", width: 2.2 },
  ],
  [{ id: "Space", label: "space", width: 8 }],
];

const SHIFT_SYMBOLS: Record<string, string> = {
  "`": "~",
  "1": "!",
  "2": "@",
  "3": "#",
  "4": "$",
  "5": "%",
  "6": "^",
  "7": "&",
  "8": "*",
  "9": "(",
  "0": ")",
  "-": "_",
  "=": "+",
  "[": "{",
  "]": "}",
  "\\": "|",
  ";": ":",
  "'": '"',
  ",": "<",
  ".": ">",
  "/": "?",
};

const LETTER_KEYS = new Set(
  KEY_ROWS.flat()
    .map((k) => k.id)
    .filter((id) => /^[a-z]$/.test(id)),
);

function normalizePhysicalKey(eventKey: string, code?: string): string | null {
  if (code === "ShiftLeft") return "Shift";
  if (code === "ShiftRight") return "ShiftRight";
  if (eventKey === " ") return "Space";
  if (eventKey === "Enter") return "Enter";
  if (eventKey === "Backspace") return "Backspace";
  if (eventKey === "Tab") return "Tab";
  if (eventKey === "CapsLock") return "CapsLock";
  if (eventKey.length === 1) return eventKey.toLowerCase();
  return null;
}

interface Modifiers {
  capsLock: boolean;
  shiftLeft: boolean;
  shiftRight: boolean;
}

function isShiftActive(m: Modifiers) {
  return m.shiftLeft || m.shiftRight;
}

function resolveOutput(keyId: string, mods: Modifiers): string | null {
  if (keyId === "Space") return " ";
  if (LETTER_KEYS.has(keyId)) {
    const upper = mods.capsLock !== isShiftActive(mods);
    return upper ? keyId.toUpperCase() : keyId;
  }
  if (SHIFT_SYMBOLS[keyId] && isShiftActive(mods)) return SHIFT_SYMBOLS[keyId];
  if (keyId.length === 1) return keyId;
  return null;
}

function getKeyLabel(keyDef: KeyDef, mods: Modifiers): string {
  if (LETTER_KEYS.has(keyDef.id)) {
    return keyDef.label;
  }
  if (SHIFT_SYMBOLS[keyDef.id] && isShiftActive(mods)) {
    return SHIFT_SYMBOLS[keyDef.id];
  }
  return keyDef.label;
}

interface Keyboard3DProps {
  onCharacter: (char: string) => void;
  onEnter: () => void;
  onBackspace: () => void;
  disabled?: boolean;
  className?: string;
}

function KeyButton({
  keyDef,
  pressed,
  active,
  label,
  onPointerDown,
  onPointerUp,
}: {
  keyDef: KeyDef;
  pressed: boolean;
  active: boolean;
  label: string;
  onPointerDown: () => void;
  onPointerUp: () => void;
}) {
  return (
    <div className="relative min-w-0" style={{ flex: keyDef.width ?? 1 }}>
      <div
        className="absolute inset-x-0 bottom-0 h-full rounded-md bg-ink/20 sm:rounded-lg"
        style={{ transform: "translateY(3px)" }}
      />
      <motion.button
        type="button"
        tabIndex={-1}
        onPointerDown={(event) => {
          event.preventDefault();
          onPointerDown();
        }}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        onPointerCancel={onPointerUp}
        animate={{
          y: pressed ? 5 : 0,
          boxShadow: pressed
            ? "0 2px 0 #2a2f2c, 0 4px 8px rgba(61,67,64,0.1)"
            : "0 5px 0 #2a2f2c, 0 10px 20px rgba(61,67,64,0.12)",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "relative flex h-9 w-full cursor-pointer select-none items-center justify-center overflow-hidden rounded-md border border-ink/10 bg-surface px-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink sm:h-11 sm:rounded-lg sm:text-xs",
          active && "border-accent/50 bg-accent/25",
        )}
      >
        <span className="truncate px-1">{label}</span>
      </motion.button>
    </div>
  );
}

export function Keyboard3D({
  onCharacter,
  onEnter,
  onBackspace,
  disabled = false,
  className,
}: Keyboard3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const backspaceTimerRef = useRef<number | null>(null);
  const backspaceIntervalRef = useRef<number | null>(null);
  const modsRef = useRef<Modifiers>({
    capsLock: false,
    shiftLeft: false,
    shiftRight: false,
  });

  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [modifiers, setModifiers] = useState<Modifiers>({
    capsLock: false,
    shiftLeft: false,
    shiftRight: false,
  });
  const [flash, setFlash] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const syncMods = useCallback((next: Modifiers) => {
    modsRef.current = next;
    setModifiers(next);
  }, []);

  const pressVisual = useCallback((keyId: string) => {
    setPressedKeys((prev) => new Set(prev).add(keyId));
  }, []);

  const releaseVisual = useCallback((keyId: string) => {
    setPressedKeys((prev) => {
      const next = new Set(prev);
      next.delete(keyId);
      return next;
    });
  }, []);

  const clearBackspaceRepeat = useCallback(() => {
    if (backspaceTimerRef.current) {
      window.clearTimeout(backspaceTimerRef.current);
      backspaceTimerRef.current = null;
    }
    if (backspaceIntervalRef.current) {
      window.clearInterval(backspaceIntervalRef.current);
      backspaceIntervalRef.current = null;
    }
  }, []);

  const startBackspaceRepeat = useCallback(() => {
    clearBackspaceRepeat();
    onBackspace();
    backspaceTimerRef.current = window.setTimeout(() => {
      backspaceIntervalRef.current = window.setInterval(onBackspace, 50);
    }, 350);
  }, [clearBackspaceRepeat, onBackspace]);

  const activateKey = useCallback(
    (keyId: string, fromPointer = false) => {
      if (disabled) return;

      pressVisual(keyId);
      const mods = modsRef.current;

      if (keyId === "CapsLock") {
        const next = { ...mods, capsLock: !mods.capsLock };
        syncMods(next);
        return;
      }

      if (keyId === "Shift" || keyId === "ShiftRight") {
        const next = {
          ...mods,
          shiftLeft: keyId === "Shift" ? true : mods.shiftLeft,
          shiftRight: keyId === "ShiftRight" ? true : mods.shiftRight,
        };
        syncMods(next);
        return;
      }

      if (keyId === "Enter") {
        setFlash(true);
        window.setTimeout(() => setFlash(false), 400);
        onEnter();
        if (fromPointer && isShiftActive(modsRef.current)) {
          syncMods({ ...modsRef.current, shiftLeft: false, shiftRight: false });
        }
        return;
      }

      if (keyId === "Backspace") {
        if (fromPointer) startBackspaceRepeat();
        else onBackspace();
        return;
      }

      if (keyId === "Tab") return;

      const output = resolveOutput(keyId, mods);
      if (output) {
        onCharacter(output);
        if (fromPointer && isShiftActive(modsRef.current)) {
          syncMods({ ...modsRef.current, shiftLeft: false, shiftRight: false });
        }
      }
    },
    [
      disabled,
      onBackspace,
      onCharacter,
      onEnter,
      pressVisual,
      startBackspaceRepeat,
      syncMods,
    ],
  );

  const deactivateKey = useCallback(
    (keyId: string) => {
      releaseVisual(keyId);

      if (keyId === "Backspace") {
        clearBackspaceRepeat();
        return;
      }

      if (keyId === "Shift" || keyId === "ShiftRight") {
        const mods = modsRef.current;
        syncMods({
          ...mods,
          shiftLeft: keyId === "Shift" ? false : mods.shiftLeft,
          shiftRight: keyId === "ShiftRight" ? false : mods.shiftRight,
        });
      }
    },
    [clearBackspaceRepeat, releaseVisual, syncMods],
  );

  useEffect(() => {
    if (disabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const normalized = normalizePhysicalKey(event.key, event.code);
      if (!normalized) return;

      const isBackspace = normalized === "Backspace";
      if (event.repeat && !isBackspace) return;

      if (
        normalized === "Shift" ||
        normalized === "ShiftRight" ||
        normalized === "CapsLock" ||
        normalized === "Enter" ||
        normalized === "Backspace" ||
        normalized === "Space" ||
        normalized === "Tab" ||
        LETTER_KEYS.has(normalized) ||
        normalized.length === 1
      ) {
        event.preventDefault();
      }

      if (isBackspace) {
        pressVisual("Backspace");
        onBackspace();
        return;
      }

      if (normalized === "CapsLock") {
        if (event.repeat) return;
        pressVisual("CapsLock");
        syncMods({
          ...modsRef.current,
          capsLock: !modsRef.current.capsLock,
        });
        return;
      }

      if (normalized === "Shift" || normalized === "ShiftRight") {
        pressVisual(normalized);
        if (normalized === "Shift") pressVisual("Shift");
        syncMods({
          ...modsRef.current,
          shiftLeft: normalized === "Shift" ? true : modsRef.current.shiftLeft,
          shiftRight:
            normalized === "ShiftRight" ? true : modsRef.current.shiftRight,
        });
        return;
      }

      pressVisual(normalized);

      if (normalized === "Enter") {
        setFlash(true);
        window.setTimeout(() => setFlash(false), 400);
        onEnter();
        return;
      }

      if (normalized === "Space") {
        onCharacter(" ");
        return;
      }

      if (normalized === "Tab") return;

      const output = resolveOutput(normalized, modsRef.current);
      if (output) onCharacter(output);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const normalized = normalizePhysicalKey(event.key, event.code);
      if (!normalized) return;

      releaseVisual(normalized);

      if (normalized === "Shift" || normalized === "ShiftRight") {
        syncMods({
          ...modsRef.current,
          shiftLeft:
            normalized === "Shift" ? false : modsRef.current.shiftLeft,
          shiftRight:
            normalized === "ShiftRight" ? false : modsRef.current.shiftRight,
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      clearBackspaceRepeat();
    };
  }, [
    clearBackspaceRepeat,
    disabled,
    onBackspace,
    onCharacter,
    onEnter,
    pressVisual,
    releaseVisual,
    syncMods,
  ]);

  const isKeyActive = (keyId: string) => {
    if (keyId === "CapsLock") return modifiers.capsLock;
    if (keyId === "Shift") return modifiers.shiftLeft;
    if (keyId === "ShiftRight") return modifiers.shiftRight;
    return false;
  };

  return (
    <div className={cn("w-full", className)}>
      <p className="mb-4 text-center text-sm text-ink/50">
        {isFocused
          ? "Listening — click keys or keep typing."
          : "Click any key on the keyboard below, or focus and type."}
      </p>

      <div
        ref={containerRef}
        tabIndex={0}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className={cn(
          "mx-auto max-w-4xl outline-none transition-shadow",
          isFocused
            ? "rounded-2xl ring-2 ring-accent/40 ring-offset-4 ring-offset-background"
            : "focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        )}
      >
        <motion.div
          animate={flash ? { scale: [1, 1.015, 1] } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          style={{ perspective: "1200px" }}
        >
          <div className="origin-bottom scale-[0.88] sm:scale-100">
            <div
              className="rounded-2xl border border-ink/10 bg-surface/80 p-3 shadow-2xl shadow-ink/10 backdrop-blur-sm sm:p-5"
              style={{ transform: "rotateX(10deg)", transformStyle: "preserve-3d" }}
              onPointerDown={() => containerRef.current?.focus()}
            >
              {KEY_ROWS.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className="mb-1.5 flex w-full gap-1 last:mb-0 sm:mb-2 sm:gap-1.5"
                >
                  {row.map((keyDef) => (
                    <KeyButton
                      key={keyDef.id}
                      keyDef={keyDef}
                      pressed={pressedKeys.has(keyDef.id)}
                      active={isKeyActive(keyDef.id)}
                      label={getKeyLabel(keyDef, modifiers)}
                      onPointerDown={() => {
                        containerRef.current?.focus();
                        activateKey(keyDef.id, true);
                      }}
                      onPointerUp={() => deactivateKey(keyDef.id)}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
