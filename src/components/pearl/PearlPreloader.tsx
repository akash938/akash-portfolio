"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const LETTERS = ["A", "K", "A", "S", "H"];

export default function PearlPreloader({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      const t = setTimeout(() => {
        setVisible(false);
        window.dispatchEvent(new Event("pearl-preloader-done"));
        onComplete?.();
      }, 50);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1150;
    let raf: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = Math.round((1 - Math.pow(1 - progress, 2.4)) * 100);
      setCount(eased);

      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          window.dispatchEvent(new Event("pearl-preloader-done"));
          onComplete?.();
        }, 160);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion, onComplete]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          id="pearl-preloader"
          key="pearl-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed inset-0 z-[99990] flex flex-col justify-between bg-black px-6 sm:px-12 py-8 select-none overflow-hidden"
        >
          {/* Subtle Ambient Pearl Center Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-[36rem] max-w-full rounded-full blur-3xl opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(125,148,255,0.12) 45%, transparent 72%)",
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-xs tracking-[0.2em] uppercase text-[#8a8a93]">
            <span>Akash Nadukkandy</span>
            <span>Dubai, UAE</span>
          </div>

          {/* Center Animated "AKASH" Wordmark (replaces the MacBook desk image) */}
          <div className="relative z-10 mx-auto flex flex-col items-center justify-center gap-5">
            <div className="flex items-center justify-center overflow-hidden px-4 py-2">
              {LETTERS.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pearl-wordmark inline-block text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-[0.14em] leading-none"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Thin White-Pearl Progress Hairline Synced with Counter */}
            <div className="h-[2px] w-48 sm:w-64 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-white/40 via-white to-[#7d94ff] transition-all duration-75"
                style={{ width: `${count}%` }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="text-xs sm:text-sm tracking-[0.24em] uppercase text-[#8a8a93]"
            >
              Software &amp;{" "}
              <em className="serif-italic normal-case tracking-normal text-base text-white">
                Mobile Engineer
              </em>
            </motion.p>
          </div>

          {/* Bottom-Right Subtle Small Binary Counter (0000000 -> 1100100 = 0 -> 100) */}
          <div className="relative z-10 flex items-end justify-between gap-4">
            <span className="text-xs text-[#6e6e77] tracking-wide">
              Loading portfolio...
            </span>
            <span className="tabular-nums font-mono text-xs sm:text-sm font-medium tracking-[0.18em] text-[#d2d2da]">
              <span className="text-[#7d94ff] mr-1">0b</span>
              {count.toString(2).padStart(7, "0")}
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
