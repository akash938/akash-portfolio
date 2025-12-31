"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";

type NavItem = {
  name: string;
  link: string;
  icon?: JSX.Element;
};

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: NavItem[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const prev = scrollYProgress.getPrevious() || 0;
      const direction = current - prev;

      if (scrollYProgress.get() < 0.05) {
        setVisible(false);
      } else {
        setVisible(direction < 0);
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
  initial={{ opacity: 0, y: -100 }}
  animate={{
    opacity: visible ? 1 : 0,
    y: visible ? 0 : -100,
  }}
  transition={{ duration: 0.25 }}
  className={cn(
    "fixed top-6 left-0 right-0 z-[9999]",
    "flex justify-center",
    className
  )}
>
  <div
    className="
      flex w-full max-w-7xl items-center justify-between
      rounded-2xl border border-white/10
      bg-green-900/15 px-8 py-3
      backdrop-blur-md shadow-lg
    "
  >
    {/* Nav items */}
    <div className="grid grid-cols-4 p-3 w-full text-center">
  {navItems.map((item, idx) => (
    <a
      key={idx}
      href={item.link}
      className="text-sm text-green-500 hover:text-green-700 matrix-text transition"
    >
      {item.name}
    </a>
  ))}
</div>


    
  </div>
</motion.div>
    </AnimatePresence>
  );
};
