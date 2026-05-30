"use client";

import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Keyboard3D } from "@/components/ui/keyboard-3d";
import {
  TerminalScreen,
  type TerminalPhase,
  type TerminalStatus,
} from "@/components/ui/terminal-screen";
import { GradualTextReveal } from "@/components/ui/gradual-text-reveal";
import { isValidEmail } from "@/lib/contact";
import { siteContent } from "@/lib/content";

interface InputState {
  message: string;
  caretIndex: number;
}

export function ContactSection() {
  const [phase, setPhase] = useState<TerminalPhase>("email");
  const [senderEmail, setSenderEmail] = useState("");
  const [input, setInput] = useState<InputState>({ message: "", caretIndex: 0 });
  const [terminalLines, setTerminalLines] = useState<string[]>([
    siteContent.contact.welcomeLine,
  ]);
  const [status, setStatus] = useState<TerminalStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const prompt = useMemo(
    () =>
      phase === "email"
        ? siteContent.contact.prompts.email
        : siteContent.contact.prompts.message,
    [phase],
  );

  const handleCharacter = useCallback(
    (char: string) => {
      if (status === "sent" || status === "sending") return;
      setStatus("typing");
      setErrorMessage(undefined);
      setInput(({ message, caretIndex }) => ({
        message: message.slice(0, caretIndex) + char + message.slice(caretIndex),
        caretIndex: caretIndex + 1,
      }));
    },
    [status],
  );

  const handleBackspace = useCallback(() => {
    if (status === "sent" || status === "sending") return;
    setInput(({ message, caretIndex }) => {
      if (caretIndex === 0) return { message, caretIndex };
      const nextMessage =
        message.slice(0, caretIndex - 1) + message.slice(caretIndex);
      const nextCaret = caretIndex - 1;
      setStatus(nextCaret === 0 && nextMessage.length === 0 ? "idle" : "typing");
      return { message: nextMessage, caretIndex: nextCaret };
    });
  }, [status]);

  const resetSession = useCallback(() => {
    setPhase("email");
    setSenderEmail("");
    setInput({ message: "", caretIndex: 0 });
    setTerminalLines([siteContent.contact.welcomeLine]);
    setErrorMessage(undefined);
    setStatus("idle");
  }, []);

  const submitMessage = useCallback(
    async (email: string, message: string) => {
      setStatus("sending");
      setErrorMessage(undefined);

      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, message }),
        });

        const data = (await response.json()) as { error?: string };

        if (!response.ok) {
          setStatus("error");
          setErrorMessage(data.error ?? "Transmission failed.");
          setPhase("message");
          setInput({ message, caretIndex: message.length });
          return;
        }

        setTerminalLines((prev) => [...prev, `> message: ${message}`]);
        setInput({ message: "", caretIndex: 0 });
        setStatus("sent");

        window.setTimeout(resetSession, 4200);
      } catch {
        setStatus("error");
        setErrorMessage("Network error. Check your connection and try again.");
        setPhase("message");
        setInput({ message, caretIndex: message.length });
      }
    },
    [resetSession],
  );

  const handleEnter = useCallback(() => {
    if (status === "sent" || status === "sending") return;

    const trimmed = input.message.trim();
    if (!trimmed) return;

    if (phase === "email") {
      if (!isValidEmail(trimmed)) {
        setStatus("error");
        setErrorMessage("Invalid email format. Example: you@domain.com");
        return;
      }

      setSenderEmail(trimmed);
      setTerminalLines((prev) => [
        ...prev,
        `> email: ${trimmed}`,
        siteContent.contact.messageIntroLine,
      ]);
      setInput({ message: "", caretIndex: 0 });
      setPhase("message");
      setStatus("idle");
      setErrorMessage(undefined);
      return;
    }

    void submitMessage(senderEmail, trimmed);
  }, [input.message, phase, senderEmail, status, submitMessage]);

  const keyboardDisabled = status === "sent" || status === "sending";

  return (
    <section id="contact" className="relative px-6 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 hardware-grid opacity-30" />

      <div className="relative mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <GradualTextReveal
            text={siteContent.contact.headline}
            className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mx-auto mt-4 max-w-lg text-ink/65"
          >
            {siteContent.contact.instruction}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 28 }}
          className="space-y-8"
        >
          <TerminalScreen
            lines={terminalLines}
            currentInput={input.message}
            caretIndex={input.caretIndex}
            status={status}
            prompt={prompt}
            errorMessage={errorMessage}
          />
          <Keyboard3D
            onCharacter={handleCharacter}
            onEnter={handleEnter}
            onBackspace={handleBackspace}
            disabled={keyboardDisabled}
          />
        </motion.div>
      </div>
    </section>
  );
}
