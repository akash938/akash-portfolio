"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function PearlCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 520, damping: 34, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 520, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const sync = () => {
      setEnabled(mq.matches);
      document.documentElement.classList.toggle("has-pearl-cursor", mq.matches);
    };
    sync();

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        "a, button, [role='button'], input, textarea, .cursor-hover"
      );
      setHovered(!!interactive);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    mq.addEventListener("change", sync);

    return () => {
      document.documentElement.classList.remove("has-pearl-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      mq.removeEventListener("change", sync);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[99999] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        width: 18,
        height: 18,
      }}
      animate={{
        scale: hovered ? 2.6 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 22,
      }}
    />
  );
}
