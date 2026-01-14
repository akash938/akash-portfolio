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
  link: string; // section id
  icon?: React.ReactNode;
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

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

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
            rounded-2xl border border-black/10
            bg-green-500/5 px-8 py-3
            backdrop-blur-md shadow-lg
          "
        >
          {/* Nav items */}
          <div className="grid grid-flow-col py-2 auto-cols-max gap-x-4 md:gap-x-20 lg:gap-x-40 xl:gap-x-56 w-full text-center justify-center">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => scrollToSection(item.link)}
                className="text-sm text-green-500 hover:text-green-700 matrix-text transition px-2"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
