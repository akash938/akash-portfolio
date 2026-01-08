"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  // Sizes
  const DOT_SIZE = 4;
  const RING_DIAMETER = 96; 
  const RING_RADIUS = RING_DIAMETER / 2;
  const SECOND_RING_SCALE = 1.8;

  useEffect(() => {
  // Follow the mouse position
  const move = (e: MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY });
  };

  //Watch the whole window for hovers
  const handleOver = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    // Check if the item hovered has the class
    if (target.closest(".cursor-hover")) {
      setHover(true);
    } else {
      setHover(false);
    }
  };

  // Listen globally
  window.addEventListener("mousemove", move);
  window.addEventListener("mouseover", handleOver);

  return () => {
    window.removeEventListener("mousemove", move);
    window.removeEventListener("mouseover", handleOver);
  };
}, []); 
  return (
    <>
      {/* DOT */}
      <motion.div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        animate={{
          x: pos.x - DOT_SIZE,
          y: pos.y - DOT_SIZE,
          opacity: hover ? 0 : 1,
          scale: hover ? 50 : 1, 
        }}
        transition={{
          scale: { type: "spring", stiffness: 400, damping: 25 },
          opacity: { duration: 0.15 },
          x: { type: "spring", stiffness: 600, damping: 30 },
          y: { type: "spring", stiffness: 600, damping: 30 },
        }}
      >
        <motion.div
          animate={{
            scale: hover ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="w-2 h-2 bg-green-500 rounded-full"
        />
      </motion.div>
      {/* MAIN RING */}
      <motion.div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        animate={{
          x: pos.x - RING_RADIUS,
          y: pos.y - RING_RADIUS,
          scale: hover ? 1.3 : 1,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      >
        <div className="w-24 h-24 border border-green-500 rounded-full opacity-80 shadow-[0_0_25px_rgba(34,197,94,0.6)]" />
      </motion.div>

      {/* FIRST RING BLACK MASK */}
      <AnimatePresence>
        {hover && (
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9997] mix-blend-multiply"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              x: pos.x - RING_RADIUS,
              y: pos.y - RING_RADIUS,
              opacity: 1,
              scale: 1.3,
            }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
          >
            {/* WHITE makes text BLACK, GREEN makes text WHITE */}
            <div className="w-24 h-24 rounded-full bg-green-500" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECOND RING */}
      <AnimatePresence>
        {hover && (
          <motion.div
            className="fixed top-0 left-0 pointer-events-none z-[9996]"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{
              x: pos.x - RING_RADIUS,
              y: pos.y - RING_RADIUS,
              scale: SECOND_RING_SCALE,
              opacity: 0.4,
            }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-24 h-24 border border-green-500 rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
