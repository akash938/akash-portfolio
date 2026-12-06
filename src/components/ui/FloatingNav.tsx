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
            flex w-full max-w-5xl items-center justify-between
            rounded-full border border-white/15
            bg-[#1d1d1f]/75 px-8 py-3
            backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]
          "
        >
          {/* Nav items */}
          <div className="flex items-center justify-evenly py-1.5 w-full text-center">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => scrollToSection(item.link)}
                className="cursor-hover text-sm text-[#f5f5f7]/85 hover:text-[#2997ff] font-medium tracking-tight transition px-3"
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
