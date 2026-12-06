"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CASE_STUDIES, MARQUEE_ROW_TWO } from "@/data/portfolioData";

export default function PearlProjectsShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const rowOne = CASE_STUDIES.slice(0, 3);
  const rowTwo = CASE_STUDIES.slice(3, 6);

  return (
    <>
      <section id="projects" className="relative w-full bg-black py-24 md:py-32">
        {/* Centered Giant Editorial Header */}
        <div className="mx-auto max-w-4xl px-6 text-center space-y-6">
          <motion.h2
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="text-[clamp(3.4rem,8.8vw,8.5rem)] font-extrabold tracking-[-0.05em] leading-[0.92] text-white"
          >
            Selected <em className="serif-italic font-normal text-[#dfe3f0]">Works.</em>
          </motion.h2>

          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#8a8a93] leading-relaxed">
            A curated collection of mobile applications, Liquid Glass interfaces,
            and full-stack platforms engineered from concept to production.
          </p>

          <div className="pt-2">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-3 rounded-full bg-white pl-6 pr-2 py-2 text-sm font-semibold text-black transition-transform duration-300 hover:scale-[1.03]"
            >
              <span>
                View <em className="serif-italic text-base font-normal">portfolio</em>
              </span>
              <span className="arrow-circle pulse-ring-blue flex h-8 w-8 items-center justify-center rounded-full bg-[#1d4dff] text-white">
                <ArrowUpRight className="a1 h-4 w-4" />
                <ArrowUpRight className="a2 h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Single-Row Grayscale Product Marquee */}
        <div className="marquee-wrap edge-fade-mask my-14 overflow-hidden py-2 select-none">
          <div className="flex w-max marquee-left gap-10">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map(
              (brand, i) => (
                <span
                  key={i}
                  className="text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-white/35"
                >
                  {brand}
                </span>
              )
            )}
          </div>
        </div>

        {/* 3-Column Sticky-Stacking Case Study Grid (Row 2 glides over Row 1 on desktop) */}
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 space-y-8 md:space-y-10">
          {/* Row 1 — Sticky Base Layer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:sticky md:top-24 z-10">
            {rowOne.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Row 2 — Slides smoothly over Row 1 */}
          <div className="relative z-20 grid grid-cols-1 md:grid-cols-3 gap-6 bg-black pt-2 rounded-t-[2rem] shadow-[0_-30px_70px_#000000]">
            {rowTwo.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= FULL-BLEED 3D WHITE PEARL STUDIO DESK PHOTO STAGE ================= */}
      <section className="relative w-full bg-black py-12 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85 }}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#09090c]"
          >
            <Image
              src="/images/pearl/desk-pearl.jpg"
              alt="3D White Pearl Akash coding on MacBook at studio desk"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />

            <div className="absolute bottom-5 left-6 right-6 sm:bottom-8 sm:left-10 sm:right-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#7d94ff] block mb-1">
                  → Studio Desk · MacBook Air
                </span>
                <p className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-white">
                  Where late-night ideas become{" "}
                  <em className="serif-italic font-normal">production code.</em>
                </p>
              </div>

              <span className="pearl-pill rounded-full px-4 py-1.5 text-xs font-medium text-[#e5e5ec]">
                3D White Pearl Collector Series · 01/01
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof CASE_STUDIES)[number];
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-[1.75rem] pearl-surface overflow-hidden transition-all duration-500 hover:border-white/25"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#08080a]">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />

        {/* Top Year Badge */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="rounded-full bg-black/60 backdrop-blur-md border border-white/12 px-3 py-1 text-[11px] font-medium text-[#d2d2da]">
            {project.id} · {project.year}
          </span>
        </div>

        {/* Bottom Title & Sliding Diagonal Arrow */}
        <div className="absolute bottom-5 left-5 right-5">
          <p className="text-xs font-medium text-[#9a9aa4] mb-1">
            {project.category}
          </p>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
              {project.title}
            </h3>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/15 text-white transition-all duration-300 group-hover:bg-[#1d4dff] group-hover:border-[#7d94ff] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
