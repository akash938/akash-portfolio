"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";

export default function HoverMaskHeading() {
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      className="relative inline-block cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* MASKED TEXT */}
      <motion.div
        className="absolute inset-0"
        style={{
          clipPath: hovered
            ? `circle(150px at ${mouse.x}px ${mouse.y}px)`
            : `circle(0px at ${mouse.x}px ${mouse.y}px)`,
        }}
        animate={{
          clipPath: hovered
            ? `circle(150px at ${mouse.x}px ${mouse.y}px)`
            : `circle(0px at ${mouse.x}px ${mouse.y}px)`,
        }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] font-extrabold text-gray-300 leading-none text-center">
          HI, I’M <span className="text-gray-300">AKASH</span>
        </h1>
      </motion.div>

      {/* OUTLINE TEXT (VISIBLE ALWAYS) */}
      <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] font-extrabold text-gray-700/20 leading-none text-center">
        HI, I’M <span className="text-gray-700/20">AKASH</span>
      </h1>
    </div>
  );
}
