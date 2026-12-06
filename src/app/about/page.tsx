"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import PearlAppleResume from "@/components/pearl/PearlAppleResume";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { PROFILE } from "@/data/portfolioData";

const TOOLS_I_USE = [
  "Flutter",
  "React 19",
  "Next.js 16",
  "TypeScript",
  "Dart",
  "Tailwind CSS",
  "Firebase",
  "Framer Motion",
  "GSAP",
  "REST APIs",
  "Figma",
  "Git & GitHub",
  "Vercel",
];

export default function AboutRoute() {
  return (
    <main className="min-h-screen w-full bg-black text-[#f5f5f7] pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-center pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] w-full max-w-sm sm:max-w-md mx-auto overflow-hidden rounded-3xl sm:rounded-[2.25rem] pearl-surface">
              <Image
                src="/images/pearl/hero-pearl.png"
                alt="Akash Nadukkandy 3D White Pearl Portrait"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-contain pt-4"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-sm font-medium text-[#d2d2da]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1d4dff] shadow-[0_0_10px_#1d4dff]" />
                <EncryptedText
                  text={`${PROFILE.role} · Based in ${PROFILE.location}`}
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.045em] leading-[1.02] sm:leading-[0.98] text-white">
                <EncryptedText
                  text="I'm Akash — "
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
                <EncryptedText
                  text="detail-obsessed"
                  className="serif-italic font-normal text-[#dfe3f0]"
                  encryptedClassName="text-[#1d4dff] font-mono not-italic"
                />{" "}
                <EncryptedText
                  text="builder of apps & interfaces."
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </h1>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#a8a8b3] leading-relaxed">
              <p>
                <EncryptedText
                  text="I'm a Software Engineer focused on building scalable, user-centered mobile and web applications that look as sharp as they perform."
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </p>
              <p>
                <EncryptedText
                  text="Specializing in Flutter, React, Next.js, and modern UI/UX craftsmanship, I love taking complex workflows — from automated PDF invoicing systems to 60fps mobile storefronts — and shaping them into clean, calm, intuitive experiences on my MacBook Air."
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {PROFILE.socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/12 bg-white/[0.04] hover:bg-white hover:text-black px-4 py-2 text-xs sm:text-sm font-medium text-white transition-all"
                >
                  {s.label}
                </Link>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a8a93]">
                <EncryptedText
                  text="Tools I Use"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </h2>
              <div className="flex flex-wrap gap-2">
                {TOOLS_I_USE.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-[#111115] px-4 py-1.5 text-xs sm:text-sm text-[#e5e5ec]"
                  >
                    <EncryptedText
                      text={tool}
                      encryptedClassName="text-[#1d4dff] font-mono"
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white pl-6 pr-2 py-2 text-sm font-semibold text-black transition-transform hover:scale-[1.03]"
              >
                <span>Got a project in mind?</span>
                <span className="arrow-circle pulse-ring-blue flex h-8 w-8 items-center justify-center rounded-full bg-[#1d4dff] text-white">
                  <ArrowUpRight className="a1 h-4 w-4" />
                  <ArrowUpRight className="a2 h-4 w-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <PearlAppleResume />
    </main>
  );
}
