"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export function PearlMonogramSVG({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="18" cy="18" r="16" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="6" fill="white" />
    </svg>
  );
}

export default function PearlNavbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 120 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Work", href: pathname === "/" ? "#projects" : "/projects" },
    { label: "Resume", href: pathname === "/" ? "#resume" : "/#resume" },
    { label: "About", href: "/about" },
  ];

  return (
    <header
      className={`no-print fixed top-5 left-0 right-0 z-[9000] flex flex-col items-center px-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden && !mobileOpen ? "-translate-y-28" : "translate-y-0"
      }`}
    >
      {/* Compact Apple Dynamic-Island / Liquid-Glass Floating Pill Dock */}
      <nav
        onMouseLeave={() => setHoveredIdx(null)}
        className="flex items-center justify-between md:justify-center gap-2 sm:gap-3 w-full max-w-md md:w-auto md:max-w-none rounded-full border border-white/15 bg-[#121216]/75 p-1.5 pl-4 md:pl-2 backdrop-blur-2xl shadow-[0_14px_44px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.18)]"
      >
        {/* Minimal Pearl Status Brand Chip */}
        <Link
          href="/"
          aria-label="Akash Home"
          className="flex items-center gap-2 rounded-full md:bg-white/[0.06] md:border md:border-white/10 md:px-3.5 md:py-1.5 transition-colors hover:bg-white/[0.12]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-[-0.02em] text-white">
            Akash
          </span>
        </Link>

        {/* Desktop Sliding-Pill Links */}
        <div className="hidden md:flex items-center gap-0.5 px-1">
          {navLinks.map((item, idx) => {
            const active =
              (item.href === "/" && pathname === "/") ||
              (item.href !== "/" &&
                !item.href.startsWith("#") &&
                pathname.startsWith(item.href));

            const showPill = hoveredIdx === idx || (hoveredIdx === null && active);

            return (
              <Link
                key={item.label}
                href={item.href}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={`relative rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium tracking-[-0.01em] transition-colors ${
                  active || hoveredIdx === idx ? "text-white" : "text-[#9a9aa4]"
                }`}
              >
                {showPill ? (
                  <motion.span
                    layoutId="pearlNavHoverPill"
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/[0.11]"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Crisp White-Pearl Pill CTA */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#e9ecf5] px-4 py-1.5 text-xs sm:text-sm font-semibold text-black transition-all"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Floating Glass Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mt-2.5 w-full max-w-md rounded-3xl border border-white/15 bg-[#111115]/95 backdrop-blur-2xl p-4 flex flex-col gap-1.5 md:hidden shadow-2xl"
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-4 py-2.5 text-sm font-medium text-[#f5f5f7] hover:bg-white/[0.08] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
