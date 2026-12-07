"use client";

import React from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { CASE_STUDIES } from "@/data/portfolioData";

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const project = CASE_STUDIES.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 px-6">
        <p className="text-2xl font-semibold">Case study not found.</p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2 text-sm text-[#d2d2da] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-black text-[#f5f5f7] pt-24 sm:pt-28 pb-20 sm:pb-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-14">
        <div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#8a8a93] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>All projects</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#7d94ff]">
            <EncryptedText
              text={`Case Study ${project.id} · ${project.year} · ${project.client}`}
              encryptedClassName="text-[#1d4dff] font-mono"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-[clamp(2.6rem,7.2vw,6.5rem)] font-extrabold tracking-[-0.045em] leading-[0.94] text-white">
              <EncryptedText
                text={project.title}
                encryptedClassName="text-[#1d4dff] font-mono"
              />
            </h1>

            {project.externalUrl ? (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group self-start md:self-auto inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:scale-[1.03] transition-transform"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-4 w-4 text-[#1d4dff]" />
              </a>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {project.deliverables.map((d) => (
              <span
                key={d}
                className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-medium text-white"
              >
                <EncryptedText text={d} encryptedClassName="text-[#1d4dff] font-mono" />
              </span>
            ))}
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-white/10 bg-[#101014] px-4 py-1.5 text-xs text-[#9a9aa4]"
              >
                <EncryptedText text={s} encryptedClassName="text-[#1d4dff] font-mono" />
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl sm:rounded-[2rem] border border-white/12 bg-[#0c0c10]"
        >
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-6 border-y border-white/10">
          <div className="md:col-span-4 text-sm font-medium text-[#8a8a93]">
            <span className="text-[#1d4dff]">→</span>{" "}
            <EncryptedText
              text="Architecture & Story"
              encryptedClassName="text-[#1d4dff] font-mono"
            />
          </div>
          <div className="md:col-span-8 space-y-5 text-base sm:text-lg text-[#cfcfd6] leading-relaxed">
            {project.description.map((para, i) => (
              <p key={i}>
                <EncryptedText
                  text={para}
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </p>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8a8a93]">
            <EncryptedText
              text={`Interface Screens (${project.screens.length})`}
              encryptedClassName="text-[#1d4dff] font-mono"
            />
          </h2>
          <div
            className={
              project.screenAspect === "landscape"
                ? "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
                : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5"
            }
          >
            {project.screens.map((src, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                className={
                  project.screenAspect === "landscape"
                    ? "relative aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-[1.75rem] border border-white/12 bg-[#0c0c10]"
                    : "relative aspect-[9/19] overflow-hidden rounded-2xl sm:rounded-[1.75rem] border border-white/12 bg-[#0c0c10]"
                }
              >
                <Image
                  src={src}
                  alt={`${project.title} screen ${idx + 1}`}
                  fill
                  sizes={
                    project.screenAspect === "landscape"
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 50vw, 20vw"
                  }
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
