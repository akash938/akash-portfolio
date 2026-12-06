"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, FileText, Printer, X } from "lucide-react";
import appleLogo from "@/assets/logos/apple.svg";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { PROFILE, RESUME_EXPERIENCE, RESUME_SPECS } from "@/data/portfolioData";

export default function PearlAppleResume() {
  const [copied, setCopied] = useState(false);
  const [openPdfPreview, setOpenPdfPreview] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const triggerPrint = () => {
    setOpenPdfPreview(true);
    setTimeout(() => window.print(), 280);
  };

  return (
    <section id="resume" className="relative w-full bg-black py-24 md:py-32 border-t border-white/10">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-12 space-y-14">
        {/* Editorial + Apple Standard Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-xs text-[#d2d2da]">
              <Image
                src={appleLogo}
                alt=""
                width={13}
                height={13}
                className="h-3.5 w-3.5 brightness-0 invert"
              />
              <EncryptedText
                text="Apple-Standard Curriculum Vitae"
                encryptedClassName="text-[#1d4dff] font-mono"
              />
            </div>

            <h2 className="text-[clamp(2.8rem,6.5vw,5.6rem)] font-extrabold tracking-[-0.045em] leading-[0.96] text-white">
              <EncryptedText
                text="Resume & "
                encryptedClassName="text-[#1d4dff] font-mono"
              />
              <EncryptedText
                text="Specs."
                className="serif-italic font-normal text-[#dfe3f0]"
                encryptedClassName="text-[#1d4dff] font-mono not-italic"
              />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOpenPdfPreview(true)}
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#e8ebf5] px-5 py-2.5 text-sm font-semibold text-black transition-colors"
            >
              <FileText className="h-4 w-4 text-[#1d4dff]" />
              Preview &amp; Download PDF
            </button>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-5 py-2.5 text-sm font-medium text-white transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#7d94ff]" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#8a8a93]" />
                  {PROFILE.email}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Two-Column Apple Pro Resume Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Experience & Selected Builds */}
          <div className="lg:col-span-7 space-y-5">
            {RESUME_EXPERIENCE.map((exp) => (
              <div
                key={exp.role}
                className="pearl-surface rounded-3xl p-7 sm:p-8 space-y-4 transition-colors hover:border-white/20"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7d94ff]">
                    <EncryptedText
                      text={exp.period}
                      encryptedClassName="text-[#1d4dff] font-mono"
                    />
                  </span>
                  <span className="text-xs text-[#8a8a93]">
                    <EncryptedText
                      text={exp.company}
                      encryptedClassName="text-[#1d4dff] font-mono"
                    />
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-white">
                  <EncryptedText
                    text={exp.role}
                    encryptedClassName="text-[#1d4dff] font-mono"
                  />
                </h3>

                <ul className="space-y-2.5 text-sm text-[#c7c7d1] leading-relaxed">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                      <EncryptedText
                        text={b}
                        encryptedClassName="text-[#1d4dff] font-mono"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: MacBook-Style Technical Specifications */}
          <div className="lg:col-span-5 pearl-surface rounded-3xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="pb-5 border-b border-white/10">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">
                  Technical Specifications
                </h3>
                <p className="text-xs text-[#8a8a93] mt-1">
                  {PROFILE.name} · {PROFILE.location}
                </p>
              </div>

              <div className="divide-y divide-white/10">
                {RESUME_SPECS.map((spec) => (
                  <div key={spec.label} className="py-5 space-y-2.5">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8a8a93]">
                      <EncryptedText text={spec.label} revealDelayMs={45} />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {spec.values.map((v) => (
                        <span
                          key={v}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-[#f5f5f7]"
                        >
                          <EncryptedText text={v} revealDelayMs={45} />
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-[#8a8a93]">
              <span>Format: Apple Minimalist Standard</span>
              <button
                type="button"
                onClick={triggerPrint}
                className="text-white hover:text-[#7d94ff] font-medium underline underline-offset-4 transition-colors"
              >
                Print A4 Sheet →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Clean White-Sheet Printable Apple Resume Modal */}
      <AnimatePresence>
        {openPdfPreview ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99995] flex items-start justify-center overflow-y-auto bg-black/85 backdrop-blur-xl p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 16 }}
              className="relative my-6 w-full max-w-4xl overflow-hidden rounded-3xl bg-white text-[#1d1d1f] shadow-2xl"
            >
              <div className="no-print flex items-center justify-between border-b border-gray-200 bg-[#f5f5f7] px-6 py-4">
                <span className="text-xs sm:text-sm font-semibold text-[#1d1d1f]">
                  Akash_Nadukkandy_Resume.pdf — Apple Standard Single-Page CV
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={triggerPrint}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={() => setOpenPdfPreview(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-[#1d1d1f]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div id="apple-resume-printable" className="p-8 sm:p-12 space-y-7">
                <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-6">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight text-[#1d1d1f]">
                      {PROFILE.name}
                    </h1>
                    <p className="text-base font-medium text-[#0071e3] mt-0.5">
                      Software Engineer — Flutter, Next.js, React &amp; UI/UX
                    </p>
                  </div>
                  <div className="text-xs text-[#515154] space-y-0.5 sm:text-right">
                    <p>{PROFILE.location}</p>
                    <p>
                      {PROFILE.email} · {PROFILE.phone}
                    </p>
                    <p>linkedin.com/in/akashnadukkandy · github.com/akash938</p>
                  </div>
                </header>

                <section>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868b] mb-2">
                    Executive Summary
                  </h2>
                  <p className="text-sm leading-relaxed text-[#1d1d1f]">
                    Product-focused Software Engineer experienced in designing and
                    building cross-platform mobile applications and modern web
                    interfaces. Specialized in Flutter, React 19, Next.js, and
                    human-centered UI/UX with clean architecture and 60fps
                    responsiveness.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868b]">
                    Experience &amp; Selected Engineering
                  </h2>
                  {RESUME_EXPERIENCE.map((item) => (
                    <div key={item.role} className="space-y-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#1d1d1f]">
                          {item.role}
                        </h3>
                        <span className="text-xs font-medium text-[#86868b]">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs text-[#515154]">{item.company}</p>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-[#1d1d1f] leading-relaxed">
                        {item.bullets.map((b, idx) => (
                          <li key={idx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                <section className="border-t border-gray-200 pt-5">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868b] mb-3">
                    Technical Specifications
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {RESUME_SPECS.map((s) => (
                      <div key={s.label}>
                        <span className="font-semibold text-[#1d1d1f]">
                          {s.label}:{" "}
                        </span>
                        <span className="text-[#515154]">
                          {s.values.join(" · ")}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
