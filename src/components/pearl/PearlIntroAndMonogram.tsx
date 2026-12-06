"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from "@/data/portfolioData";

export default function PearlIntroAndMonogram() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full bg-black py-20 sm:py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left Eyebrow */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-4 flex items-center gap-2.5 text-sm font-medium text-[#d2d2da]"
          >
            <span className="text-[#1d4dff] text-base">→</span>
            <span>
              <EncryptedText
                text="Just an "
                encryptedClassName="text-[#1d4dff] font-mono"
              />
              <EncryptedText
                text="Intro"
                className="serif-italic text-lg text-white"
                encryptedClassName="text-[#1d4dff] font-mono not-italic"
              />
            </span>
          </motion.div>

          {/* Right Editorial Statement */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="md:col-span-8"
          >
            <p className="text-2xl sm:text-4xl md:text-[2.75rem] font-light leading-[1.22] tracking-[-0.03em] text-[#cfcfd6]">
              <EncryptedText
                text="Software engineer based in Dubai, helping founders and teams level up their products with "
                encryptedClassName="text-[#1d4dff] font-mono"
              />
              <EncryptedText
                text="immersive mobile & web experiences"
                className="serif-italic text-white"
                encryptedClassName="text-[#1d4dff] font-mono not-italic"
              />
              <EncryptedText
                text=", human-centered interfaces, and "
                encryptedClassName="text-[#1d4dff] font-mono"
              />
              <EncryptedText
                text="clean, scalable architecture."
                className="serif-italic text-white"
                encryptedClassName="text-[#1d4dff] font-mono not-italic"
              />
            </p>
          </motion.div>
        </div>
      </div>

      {/* Opposing Dual-Row Infinite Marquee */}
      <div className="marquee-wrap edge-fade-mask mt-16 sm:mt-20 space-y-4 overflow-hidden py-2 select-none">
        <div className="flex w-max marquee-left gap-5">
          {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map(
            (item, idx) => (
              <div
                key={`m1-${idx}`}
                className="flex items-center gap-5 px-6 py-3 rounded-2xl border border-white/[0.07] bg-[#0a0a0d]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                <span className="text-sm sm:text-base font-semibold tracking-[0.18em] text-[#d8d8e0]">
                  {item}
                </span>
              </div>
            )
          )}
        </div>

        <div className="flex w-max marquee-right gap-5">
          {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map(
            (item, idx) => (
              <div
                key={`m2-${idx}`}
                className="flex items-center gap-5 px-6 py-3 rounded-2xl border border-white/[0.05] bg-white/[0.02]"
              >
                <span className="text-[#1d4dff] text-xs">✦</span>
                <span className="text-sm sm:text-base font-medium tracking-[0.16em] text-[#8a8a95]">
                  {item}
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
