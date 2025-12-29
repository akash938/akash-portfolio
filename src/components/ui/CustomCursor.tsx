"use client";

import { motion } from "framer-motion";

type Props = {
  x: number;
  y: number;
  visible: boolean;
};

export default function CustomCursor({ x, y, visible }: Props) {
  return (
    <motion.div
      className="
        fixed top-0 left-0 pointer-events-none
        z-[9999] mix-blend-difference
      "
      animate={{
        x: x - 40,
        y: y - 40,
        scale: visible ? 1 : 0,
        opacity: visible ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      <div className="w-20 h-20 rounded-full border border-white flex items-center justify-center text-xs uppercase tracking-widest text-white">
        VIEW
      </div>
    </motion.div>
  );
}
