"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { PROFILE, TESTIMONIALS } from "@/data/portfolioData";

const REEL_CARDS = [
  {
    id: "r1",
    type: "video" as const,
    src: "/videos/Coding.mp4",
    title: "Live Build Flow",
    tag: "MacBook Studio",
  },
  {
    id: "r2",
    type: "image" as const,
    src: "/images/pearl/hero-pearl.jpg",
    title: "White Pearl 01/01",
    tag: "3D Collector Avatar",
  },
  {
    id: "r3",
    type: "image" as const,
    src: "/images/amritha/amritha1.jpeg",
    title: "Amritha App UI",
    tag: "Flutter + PDF Engine",
  },
  {
    id: "r4",
    type: "image" as const,
    src: "/images/bikeshop/bike1.jpeg",
    title: "EcoSphere Store",
    tag: "60fps Mobile UX",
  },
];

export default function PearlTestimonialsAndReels() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <section className="relative w-full bg-black py-20 sm:py-24 md:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-12 space-y-14">
          <div className="text-center space-y-3">
            <h2 className="text-[clamp(2.6rem,6.5vw,5.8rem)] font-extrabold tracking-[-0.045em] leading-[0.95] text-white">
              <EncryptedText
                text="Trusted by "
                encryptedClassName="text-[#1d4dff] font-mono"
              />
              <EncryptedText
                text="Collaborators."
                className="serif-italic font-normal text-[#dfe3f0]"
                encryptedClassName="text-[#1d4dff] font-mono not-italic"
              />
            </h2>
            <p className="text-sm sm:text-base text-[#8a8a93]">
              <EncryptedText
                text="Notes from clinic operators, designers, and engineering peers."
                encryptedClassName="text-[#1d4dff] font-mono"
              />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {TESTIMONIALS.map((item, idx) => {
              let colSpan = "lg:col-span-2";
              if (idx === 3) colSpan = "lg:col-start-2 lg:col-span-2";
              if (idx === 4) colSpan = "lg:col-start-4 lg:col-span-2";

              return (
                <motion.div
                  key={item.name}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.06 }}
                  className={`${colSpan} pearl-surface relative overflow-hidden rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-8`}
                >
                  <span
                    aria-hidden="true"
                    className="serif-italic pointer-events-none absolute -top-6 right-5 text-[8rem] leading-none text-white/[0.05] select-none"
                  >
                    &ldquo;
                  </span>

                  <div className="space-y-4 relative z-10">
                    <div className="flex gap-1 text-[#1d4dff] text-sm tracking-widest">
                      ★★★★★
                    </div>
                    <p className="text-sm sm:text-base text-[#d2d2da] leading-relaxed">
                      &ldquo;
                      <EncryptedText
                        text={item.quote}
                        encryptedClassName="text-[#1d4dff] font-mono"
                      />
                      &rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5 relative z-10">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-white via-[#cfd6ea] to-[#68759c] text-xs font-bold text-black">
                      {item.name
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        <EncryptedText
                          text={item.name}
                          encryptedClassName="text-[#1d4dff] font-mono"
                        />
                      </p>
                      <p className="text-xs text-[#8a8a93]">
                        <EncryptedText
                          text={item.role}
                          encryptedClassName="text-[#1d4dff] font-mono"
                        />
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative w-full bg-black py-20 md:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-12 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7d94ff] block mb-2">
                →{" "}
                <EncryptedText
                  text="Motion & Craft"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-white">
                <EncryptedText
                  text="Builds "
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
                <EncryptedText
                  text="in motion."
                  className="serif-italic font-normal"
                  encryptedClassName="text-[#1d4dff] font-mono not-italic"
                />
              </h2>
            </div>

            <Link
              href={PROFILE.socials[2].href}
              target="_blank"
              rel="noopener noreferrer"
              className="group self-start sm:self-auto inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-black px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all"
            >
              <span>Follow @akx.hxo</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {REEL_CARDS.map((reel) => (
              <div
                key={reel.id}
                className="group relative aspect-[9/16] overflow-hidden rounded-2xl sm:rounded-[1.75rem] border border-white/12 bg-[#0b0b0f] transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(29,77,255,0.22)]"
              >
                {reel.type === "video" ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  >
                    <source src={reel.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={reel.src}
                    alt={reel.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7d94ff] block">
                    <EncryptedText
                      text={reel.tag}
                      encryptedClassName="text-[#1d4dff] font-mono"
                    />
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    <EncryptedText
                      text={reel.title}
                      encryptedClassName="text-[#1d4dff] font-mono"
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
