"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import flutterLogo from "@/assets/logos/flutter.svg";
import nextjsLogo from "@/assets/logos/nextjs.svg";
import typescriptLogo from "@/assets/logos/typescript.svg";
import appleLogo from "@/assets/logos/apple.svg";
import { PROFILE } from "@/data/portfolioData";

export default function PearlHeroStage({ ready = true }: { ready?: boolean }) {
  const stageRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const springX = useSpring(mx, { stiffness: 90, damping: 22 });
  const springY = useSpring(my, { stiffness: 90, damping: 22 });

  // 3D depth parallax layers
  const charX = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const charY = useTransform(springY, [-0.5, 0.5], [-10, 10]);
  const charRotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const charRotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);

  const wordX = useTransform(springX, [-0.5, 0.5], [22, -22]);
  const tileLeftX = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const tileRightX = useTransform(springX, [-0.5, 0.5], [28, -28]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!stageRef.current || prefersReducedMotion) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  // Always reveal hero elements even before/without preloader callback
  const show = ready || true;

  return (
    <section
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative min-h-[95vh] w-full overflow-hidden bg-black pt-24 pb-10 flex flex-col justify-between select-none"
    >
      {/* Diagonal Volumetric Corner Light Streaks */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 1.1 }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -bottom-32 -left-24 h-[38rem] w-[42rem] rotate-[-28deg] blur-3xl mix-blend-screen opacity-55"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(29,77,255,0.45) 0%, rgba(255,255,255,0.14) 38%, transparent 72%)",
          }}
        />
        <div
          className="absolute -bottom-32 -right-24 h-[38rem] w-[42rem] rotate-[28deg] blur-3xl mix-blend-screen opacity-55"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(125,148,255,0.42) 0%, rgba(29,77,255,0.22) 42%, transparent 72%)",
          }}
        />
        <div
          className="absolute top-14 left-1/2 -translate-x-1/2 h-[26rem] w-[52rem] max-w-full rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.28) 0%, transparent 68%)",
          }}
        />
      </motion.div>

      {/* Main 3D Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-4 sm:px-8">
        {/* Giant Full-Width Chrome-Pearl Display Name Layered Behind Transparent 3D Cutout */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: wordX }}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute top-[9%] sm:top-[10%] md:top-[8%] z-10 w-full text-center px-2"
        >
          <h1 className="pearl-wordmark text-[clamp(4.4rem,21vw,19.5rem)] font-extrabold italic tracking-[0.02em] leading-[0.84] uppercase whitespace-nowrap">
            {PROFILE.shortName}
          </h1>
        </motion.div>

        {/* Transparent Cutout 3D White Pearl Character Object (Zero Background Box!) */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: charX,
                  y: charY,
                  rotateX: charRotateX,
                  rotateY: charRotateY,
                  transformPerspective: 1100,
                }
          }
          initial={{ opacity: 0, y: 44, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mt-14 sm:mt-20 md:mt-24 h-[430px] sm:h-[520px] md:h-[590px] lg:h-[640px] aspect-[470/1079]"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                  }
            }
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative h-full w-full"
          >
            <Image
              src="/images/pearl/hero-pearl.png"
              alt="3D White Pearl NFT sculpture of Akash holding a MacBook"
              fill
              priority
              sizes="(max-width: 768px) 260px, 340px"
              className="object-contain select-none drop-shadow-[0_28px_48px_rgba(0,0,0,0.92)]"
            />

            {/* Subtle Living Glow on the MacBook Crystal Emblem */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.25, 0.7, 0.25], scale: [0.9, 1.2, 0.9] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full blur-xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(125,148,255,0.38) 50%, transparent 75%)",
              }}
            />

            {/* Subtle Ground Contact Shadow Under Sneakers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 h-7 w-48 rounded-full blur-xl bg-black/90"
            />
          </motion.div>
        </motion.div>

        {/* Floating 3D Pearl-Glass Tech Tiles */}
        {/* Left Upper — Flutter */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: tileLeftX }}
          initial={{ opacity: 0, scale: 0.7, rotate: -14 }}
          animate={{ opacity: 1, scale: 1, rotate: -10 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:flex absolute left-[7%] lg:left-[15%] top-[38%] z-30"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-16 w-16 lg:h-20 lg:w-20 items-center justify-center rounded-[1.35rem] border border-white/25 bg-gradient-to-br from-[#2b5cff]/40 via-[#161822]/90 to-[#090a0f] backdrop-blur-xl shadow-[0_25px_50px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.45)]"
          >
            <Image
              src={flutterLogo}
              alt="Flutter"
              width={36}
              height={36}
              className="h-8 w-8 lg:h-9 lg:w-9 brightness-0 invert drop-shadow-[0_4px_12px_rgba(255,255,255,0.5)]"
            />
          </motion.div>
        </motion.div>

        {/* Right Upper — White Pearl Apple Tile */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: tileRightX }}
          initial={{ opacity: 0, scale: 0.7, rotate: 14 }}
          animate={{ opacity: 1, scale: 1, rotate: 11 }}
          transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:flex absolute right-[8%] lg:right-[16%] top-[34%] z-30"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 11, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-16 w-16 lg:h-20 lg:w-20 items-center justify-center rounded-[1.35rem] border border-white/50 bg-gradient-to-br from-[#ffffff] via-[#e6eaf5] to-[#b8c1d8] shadow-[0_25px_55px_rgba(0,0,0,0.85),0_0_30px_rgba(255,255,255,0.2)]"
          >
            <Image
              src={appleLogo}
              alt="Apple Platform"
              width={36}
              height={36}
              className="h-8 w-8 lg:h-9 lg:w-9 opacity-90"
            />
          </motion.div>
        </motion.div>

        {/* Left Lower — TypeScript */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: tileRightX }}
          initial={{ opacity: 0, scale: 0.7, rotate: 8 }}
          animate={{ opacity: 1, scale: 1, rotate: 7 }}
          transition={{ duration: 0.85, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex absolute left-[12%] lg:left-[20%] bottom-[20%] z-30"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, 9, 0] }}
            transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#232634] to-[#0d0e14] shadow-[0_20px_45px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.3)]"
          >
            <Image
              src={typescriptLogo}
              alt="TypeScript"
              width={30}
              height={30}
              className="h-7 w-7 brightness-0 invert"
            />
          </motion.div>
        </motion.div>

        {/* Right Lower — Next.js */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: tileLeftX }}
          initial={{ opacity: 0, scale: 0.7, rotate: -9 }}
          animate={{ opacity: 1, scale: 1, rotate: -8 }}
          transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="hidden sm:flex absolute right-[10%] lg:right-[19%] bottom-[18%] z-30"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-15 w-15 lg:h-18 lg:w-18 p-3.5 items-center justify-center rounded-[1.25rem] border border-[#7d94ff]/40 bg-gradient-to-br from-[#1d4dff] to-[#0b1f78] shadow-[0_24px_50px_rgba(29,77,255,0.4),inset_0_1px_1px_rgba(255,255,255,0.45)]"
          >
            <Image
              src={nextjsLogo}
              alt="Next.js"
              width={34}
              height={34}
              className="h-7 w-7 lg:h-8 lg:w-8 brightness-0 invert"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Stage Micro-Copy Bar */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1360px] flex-col sm:flex-row items-center justify-between gap-3 px-6 sm:px-12 pt-4 text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-[#8a8a93]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#2997ff] shadow-[0_0_10px_#2997ff]" />
          <span>{PROFILE.name} · Available for builds</span>
        </div>

        <p className="text-[#7d94ff] font-medium tracking-[-0.01em]">
          → {PROFILE.sinceTag}
        </p>

        <p className="text-[#d2d2da] font-normal tracking-[-0.01em]">
          {PROFILE.tagline}
        </p>
      </div>
    </section>
  );
}
