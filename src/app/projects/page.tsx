"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { CASE_STUDIES } from "@/data/portfolioData";

export default function ProjectsIndexPage() {
  return (
    <main className="min-h-screen w-full bg-black text-[#f5f5f7] pt-32 pb-24">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-12 space-y-16">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7d94ff] block">
            → Selected Case Studies
          </span>
          <h1 className="text-[clamp(3rem,7.5vw,6.8rem)] font-extrabold tracking-[-0.045em] leading-[0.94] text-white">
            All <em className="serif-italic font-normal text-[#dfe3f0]">Projects.</em>
          </h1>
          <p className="text-base sm:text-lg text-[#8a8a93]">
            Mobile applications, Liquid Glass web experiments, and production
            systems crafted with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CASE_STUDIES.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: idx * 0.06 }}
            >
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
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="rounded-full bg-black/60 backdrop-blur-md border border-white/12 px-3 py-1 text-[11px] font-medium text-[#d2d2da]">
                      {project.id} · {project.year}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 space-y-2">
                    <p className="text-xs font-medium text-[#9a9aa4]">
                      {project.category}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-2xl font-semibold tracking-[-0.02em] text-white">
                        {project.title}
                      </h2>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 border border-white/15 text-white transition-all group-hover:bg-[#1d4dff]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
