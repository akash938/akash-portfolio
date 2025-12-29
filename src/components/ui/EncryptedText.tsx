"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

type EncryptedTextProps = {
  text: string;
  className?: string;
  revealDelayMs?: number;
  flipDelayMs?: number;
  charset?: string;
  encryptedClassName?: string;
  revealedClassName?: string;
};

const DEFAULT_CHARSET =
  "100000011011111001011010010011011101100010111111101101010010000010111010001010010101101101010010";

const randomChar = (charset: string) =>
  charset[Math.floor(Math.random() * charset.length)];

export const EncryptedText: React.FC<EncryptedTextProps> = ({
  text,
  className,
  revealDelayMs = 50,
  flipDelayMs = 40,
  charset = DEFAULT_CHARSET,
  encryptedClassName,
  revealedClassName,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true });

  const [revealCount, setRevealCount] = useState(0);

  const scrambleRef = useRef<string[]>([]);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef(0);
  const lastFlipRef = useRef(0);

  useEffect(() => {
    if (!isInView || !text) return;

    scrambleRef.current = text
      .split("")
      .map((c) => (c === " " ? " " : randomChar(charset)));

    startTimeRef.current = performance.now();
    lastFlipRef.current = startTimeRef.current;
    setRevealCount(0);

    const animate = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const reveal = Math.min(text.length, Math.floor(elapsed / revealDelayMs));

      setRevealCount(reveal);

      if (reveal < text.length) {
        if (now - lastFlipRef.current >= flipDelayMs) {
          scrambleRef.current = scrambleRef.current.map((c, i) =>
            i < reveal || text[i] === " " ? text[i] : randomChar(charset)
          );
          lastFlipRef.current = now;
        }

        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView, text, revealDelayMs, flipDelayMs, charset]);

  if (!text) return null;

  return (
    <motion.span ref={ref} className={cn(className)} aria-label={text}>
      {text.split("").map((char, i) => {
        const revealed = i < revealCount;
        const scrambled = scrambleRef.current[i] ?? char;
        const display = revealed ? char : scrambled;

        return (
          <span
            key={i}
            className={cn(revealed ? revealedClassName : encryptedClassName)}
          >
            {display}
          </span>
        );
      })}
    </motion.span>
  );
};
