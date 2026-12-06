"use client";

import React, { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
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

const DEFAULT_CHARSET = "01011001010011010110100101100101";

const buildScrambledTail = (
  text: string,
  fromIndex: number,
  maxScrambleWindow: number,
  charset: string
) => {
  const end = Math.min(text.length, fromIndex + maxScrambleWindow);
  let out = "";
  for (let i = fromIndex; i < end; i++) {
    const ch = text[i];
    if (ch === " " || ch === "\n") {
      out += ch;
    } else {
      out += charset[(Math.random() * charset.length) | 0];
    }
  }
  return out;
};

export const EncryptedText: React.FC<EncryptedTextProps> = ({
  text,
  className,
  revealDelayMs = 24,
  flipDelayMs = 36,
  charset = DEFAULT_CHARSET,
  encryptedClassName = "text-[#1d4dff]",
  revealedClassName,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const revealedRef = useRef<HTMLSpanElement | null>(null);
  const encryptedRef = useRef<HTMLSpanElement | null>(null);
  const hasPlayedRef = useRef(false);

  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!text || !isInView || hasPlayedRef.current) return;

    const revEl = revealedRef.current;
    const encEl = encryptedRef.current;
    if (!revEl || !encEl) return;

    if (prefersReducedMotion) {
      revEl.style.opacity = "1";
      revEl.textContent = text;
      encEl.textContent = "";
      hasPlayedRef.current = true;
      return;
    }

    let rafId = 0;
    let cancelled = false;

    const startAnimation = () => {
      if (cancelled || hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      revEl.style.opacity = "1";

      // Fast, silky duration (520ms–820ms) with smooth ease-out progression
      const totalDurationMs = Math.max(
        520,
        Math.min(820, text.length * revealDelayMs)
      );
      // Only scramble a crisp leading wave (up to 14 chars) so long paragraphs never reflow or stutter
      const waveWindow = text.length <= 24 ? text.length : 14;
      const startTime = performance.now();
      let lastFlip = 0;
      let lastReveal = -1;

      const tick = (now: number) => {
        if (cancelled) return;
        const t = Math.min(1, (now - startTime) / totalDurationMs);
        // Smooth ease-out-quad curve
        const eased = 1 - (1 - t) * (1 - t);
        const reveal = Math.floor(eased * text.length);

        if (reveal >= text.length) {
          revEl.textContent = text;
          encEl.textContent = "";
          return;
        }

        const shouldFlip = now - lastFlip >= flipDelayMs;
        if (reveal !== lastReveal || shouldFlip) {
          revEl.textContent = text.slice(0, reveal);
          encEl.textContent = buildScrambledTail(
            text,
            reveal,
            waveWindow,
            charset
          );
          lastReveal = reveal;
          if (shouldFlip) lastFlip = now;
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    // If initial preloader is still covering the screen, wait for its single event (zero polling!)
    if (document.getElementById("pearl-preloader")) {
      const onPreloaderDone = () => startAnimation();
      window.addEventListener("pearl-preloader-done", onPreloaderDone, {
        once: true,
      });
      return () => {
        cancelled = true;
        window.removeEventListener("pearl-preloader-done", onPreloaderDone);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    startAnimation();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isInView, text, revealDelayMs, flipDelayMs, charset, prefersReducedMotion]);

  if (!text) return null;

  // Strip font-mono from caller overrides so glyph widths stay matched and never cause line-wrap jitter
  const smoothEncryptedClass = cn(
    "text-[#1d4dff] tabular-nums",
    encryptedClassName?.replace(/\bfont-mono\b/g, "").trim()
  );

  return (
    <span ref={containerRef} className={cn(className)} aria-label={text}>
      <span
        ref={revealedRef}
        className={cn(revealedClassName)}
        style={{ opacity: prefersReducedMotion ? 1 : 0 }}
      >
        {text}
      </span>
      <span
        ref={encryptedRef}
        aria-hidden="true"
        className={smoothEncryptedClass}
      />
    </span>
  );
};
