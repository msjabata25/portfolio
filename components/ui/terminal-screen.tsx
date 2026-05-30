"use client";

import { motion } from "framer-motion";
import { siteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

export type TerminalPhase = "email" | "message";

export type TerminalStatus =
  | "idle"
  | "typing"
  | "sending"
  | "sent"
  | "error";

export type TerminalPrompt = {
  label: string;
  phase: TerminalPhase;
};

interface TerminalScreenProps {
  lines: string[];
  currentInput: string;
  caretIndex: number;
  status: TerminalStatus;
  prompt: TerminalPrompt;
  errorMessage?: string;
  className?: string;
}

const sentSequence = [
  "> uplink established...",
  "> encrypting payload...",
  "> TRANSMISSION SENT",
];

const sendingSequence = [
  "> establishing uplink...",
  "> routing to inbox...",
];

const sentContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.6 },
  },
};

const sentLineVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 24 },
  },
};

export function TerminalScreen({
  lines,
  currentInput,
  caretIndex,
  status,
  prompt,
  errorMessage,
  className,
}: TerminalScreenProps) {
  const beforeCaret = currentInput.slice(0, caretIndex);
  const afterCaret = currentInput.slice(caretIndex);
  const showInputLine = status !== "sent" && status !== "sending";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl bg-ink shadow-2xl shadow-ink/20",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-background/10 px-4 py-3">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-highlight" />
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="h-3 w-3 rounded-full bg-surface" />
        </div>
        <span className="ml-2 font-mono text-xs text-background/50">
          {siteContent.contact.terminalTitle}
        </span>
      </div>

      <div className="min-h-[180px] px-5 py-4 font-mono text-sm leading-relaxed text-background/90">
        {lines.map((line, index) => (
          <div
            key={`${line}-${index}`}
            className={cn(
              line.startsWith("> error:")
                ? "text-highlight"
                : "text-background/70",
            )}
          >
            {line}
          </div>
        ))}

        {showInputLine ? (
          <div className="mt-1 whitespace-pre-wrap break-words">
            <span className="text-accent">{prompt.label}</span>
            <span>{beforeCaret}</span>
            <span className="terminal-cursor" aria-hidden="true" />
            <span>{afterCaret}</span>
          </div>
        ) : null}

        {status === "error" && errorMessage ? (
          <div className="mt-2 text-highlight">{`> error: ${errorMessage}`}</div>
        ) : null}

        {status === "sending" ? (
          <motion.div
            key="sending-sequence"
            className="mt-2"
            variants={sentContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {sendingSequence.map((line) => (
              <motion.div
                key={line}
                variants={sentLineVariants}
                className="text-background/70"
              >
                {line}
              </motion.div>
            ))}
          </motion.div>
        ) : null}

        {status === "sent" ? (
          <motion.div
            key="sent-sequence"
            className="mt-2"
            variants={sentContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {sentSequence.map((line, index) => (
              <motion.div
                key={line}
                variants={sentLineVariants}
                className={cn(
                  index === sentSequence.length - 1
                    ? "font-semibold text-accent"
                    : "text-background/70",
                )}
              >
                {line}
              </motion.div>
            ))}
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
