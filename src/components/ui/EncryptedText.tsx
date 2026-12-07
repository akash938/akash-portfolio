"use client";

import React, { useEffect, useRef } from "react";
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

// Single shared IntersectionObserver across the entire app (zero per-component observer overhead on mobile)
type TriggerCallback = () => void;
const observerCallbacks = new WeakMap<Element, TriggerCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              observerCallbacks.delete(entry.target);
              sharedObserver?.unobserve(entry.target);
              cb();
            }
          }
        }
      },
      {
        // Only trigger once the text is genuinely 16% inside the visible viewport — never before reaching the screen
        rootMargin: "0px 0px -16% 0px",
        threshold: 0.1,
      }
    );
  }
  return sharedObserver;
}

const buildWave = (
  text: string,
  start: number,
  end: number,
  charset: string
) => {
  let out = "";
  for (let i = start; i < end; i++) {
    const ch = text[i];
    if (ch === " " || ch === "\n" || ch === "\t") {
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
  revealDelayMs = 28,
  flipDelayMs = 46,
  charset = DEFAULT_CHARSET,
  encryptedClassName = "text-[#1d4dff]",
  revealedClassName,
}) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const revealedRef = useRef<HTMLSpanElement | null>(null);
  const encryptedRef = useRef<HTMLSpanElement | null>(null);
  const placeholderRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    const revEl = revealedRef.current;
    const encEl = encryptedRef.current;
    const phEl = placeholderRef.current;
    if (!el || !revEl || !encEl || !phEl || !text) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      revEl.textContent = text;
      encEl.textContent = "";
      phEl.textContent = "";
      return;
    }

    let rafId = 0;
    let cancelled = false;
    let started = false;

    const runWave = () => {
      if (cancelled || started) return;
      started = true;

      const isMobile = window.innerWidth < 768;
      // Smooth, readable duration so you always see the #1d4dff binary wave decode on screen
      const totalDurationMs = Math.max(
        760,
        Math.min(1120, text.length * revealDelayMs)
      );
      const waveWidth = isMobile
        ? Math.min(text.length, 6)
        : Math.min(text.length, 10);
      const stepFlipMs = isMobile ? Math.max(flipDelayMs, 52) : flipDelayMs;

      const startTime = performance.now();
      let lastUpdate = 0;

      const tick = (now: number) => {
        if (cancelled) return;

        const progress = Math.min(1, (now - startTime) / totalDurationMs);
        if (progress >= 1) {
          revEl.textContent = text;
          encEl.textContent = "";
          phEl.textContent = "";
          return;
        }

        // Throttle DOM writes on mobile & desktop to ~20-25fps for silky zero-jank scrolling
        if (now - lastUpdate >= stepFlipMs) {
          lastUpdate = now;
          // Smooth ease-out-cubic progression
          const eased = 1 - Math.pow(1 - progress, 2.2);
          const reveal = Math.floor(eased * text.length);
          const waveEnd = Math.min(text.length, reveal + waveWidth);

          revEl.textContent = text.slice(0, reveal);
          encEl.textContent = buildWave(text, reveal, waveEnd, charset);
          phEl.textContent = text.slice(waveEnd);
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    const scheduleStart = () => {
      if (document.getElementById("pearl-preloader")) {
        window.addEventListener("pearl-preloader-done", runWave, {
          once: true,
        });
      } else {
        runWave();
      }
    };

    const observer = getSharedObserver();
    if (observer) {
      observerCallbacks.set(el, scheduleStart);
      observer.observe(el);
    } else {
      scheduleStart();
    }

    return () => {
      cancelled = true;
      window.removeEventListener("pearl-preloader-done", runWave);
      if (observer && el) {
        observerCallbacks.delete(el);
        observer.unobserve(el);
      }
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [text, revealDelayMs, flipDelayMs, charset]);

  if (!text) return null;

  const smoothEncryptedClass = cn(
    "text-[#1d4dff] tabular-nums",
    encryptedClassName?.replace(/\bfont-mono\b/g, "").trim()
  );

  return (
    <span ref={containerRef} className={cn(className)} aria-label={text}>
      <span ref={revealedRef} className={cn(revealedClassName)} />
      <span
        ref={encryptedRef}
        aria-hidden="true"
        className={smoothEncryptedClass}
      />
      <span
        ref={placeholderRef}
        aria-hidden="true"
        className="opacity-0 select-none pointer-events-none"
      >
        {text}
      </span>
    </span>
  );
};
