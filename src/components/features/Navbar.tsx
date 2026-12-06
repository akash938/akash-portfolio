"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const navItem = {
  rest: { y: 0 },
  hover: { y: -3 },
};

const sections = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Resume", id: "resume" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setOpen(false);
  };

  return (
    <nav className="w-full bg-black flex items-center justify-evenly py-5 px-10 relative">
      
      {/* DESKTOP */}
      <div className="hidden md:flex w-3/4 justify-between text-[1rem] font-medium">
        {sections.map((item) => (
          <motion.div
            key={item.id}
            variants={navItem}
            initial="rest"
            whileHover="hover"
            className="relative cursor-pointer"
            onClick={() => scrollToSection(item.id)}
          >
            <span className="text-[#f5f5f7]/85 hover:text-[#2997ff] text-sm font-medium tracking-tight transition-colors">
              {item.label}
            </span>

            <motion.span
              className="absolute left-0 -bottom-1 h-[2px] w-full bg-white"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
              style={{ originX: 0 }}
            />
          </motion.div>
        ))}
      </div>

      {/* HAMBURGER */}
      <button
        className="md:hidden absolute right-0 p-4 text-white text-2xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black flex flex-col items-center gap-6 py-8 md:hidden z-50"
          >
            {sections.map((item) => (
              <span
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-lg text-[#f5f5f7] hover:text-[#2997ff] cursor-pointer transition-colors"
              >
                {item.label}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
