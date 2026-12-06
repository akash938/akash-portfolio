"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { ALL_APP_SCREENS } from "@/data/portfolioData";

export default function PearlScreenCylinderStage() {
  const prefersReducedMotion = useReducedMotion();
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const draggingRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let raf: number;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = now - last;
      last = now;
      if (!draggingRef.current) {
        setAngle((prev) => (prev + dt * 0.011) % 360);
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion]);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    setDragging(true);
    dragStartX.current = e.clientX;
    dragStartAngle.current = angle;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    const delta = e.clientX - dragStartX.current;
    setAngle(dragStartAngle.current + delta * 0.28);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
    setDragging(false);
  };

  const total = ALL_APP_SCREENS.length;
  const radius = 500;

  return (
    <section className="relative w-full bg-black py-24 md:py-32 overflow-hidden">
      {/* Header */}
      <div className="mx-auto max-w-3xl px-6 text-center space-y-4">
        <h2 className="text-[clamp(2.8rem,6.8vw,6.2rem)] font-extrabold tracking-[-0.045em] leading-[0.95] text-white">
          Interface <em className="serif-italic font-normal text-[#dfe3f0]">Stage.</em>
        </h2>
        <p className="text-sm sm:text-base text-[#8a8a93] max-w-lg mx-auto">
          Drag horizontally to orbit real mobile screens engineered across
          wellness, urban mobility, and subscription apps.
        </p>
      </div>

      {/* Desktop 3D Perspective Cylinder Carousel */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`hidden md:flex relative mx-auto my-14 h-[430px] w-full items-center justify-center select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1500px" }}
      >
        <div
          className="relative h-[320px] w-[195px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {ALL_APP_SCREENS.map((screen, idx) => {
            const itemDeg = (idx * 360) / total + angle;
            const rad = (itemDeg * Math.PI) / 180;
            const x = Math.sin(rad) * radius;
            const z = Math.cos(rad) * radius - radius * 0.35;
            const normalizedDepth = (Math.cos(rad) + 1) / 2; // 0 back -> 1 front
            const opacity = 0.22 + normalizedDepth * 0.78;
            const scale = 0.78 + normalizedDepth * 0.22;

            return (
              <div
                key={`${screen.src}-${idx}`}
                style={{
                  transform: `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(
                    1
                  )}px) rotateY(${(itemDeg * 0.55).toFixed(1)}deg) scale(${scale.toFixed(
                    3
                  )})`,
                  zIndex: Math.round(normalizedDepth * 100),
                  opacity,
                }}
                className="absolute inset-0 rounded-[1.5rem] border border-white/20 bg-[#0d0d11] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
              >
                <Image
                  src={screen.src}
                  alt={screen.label}
                  fill
                  sizes="220px"
                  draggable={false}
                  className="object-cover pointer-events-none"
                />
                {/* Glossy Glass Edge Highlight */}
                <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-white/25 bg-gradient-to-tr from-black/45 via-transparent to-white/12" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Horizontal Touch Swipe Strip */}
      <div className="md:hidden mt-10 flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory">
        {ALL_APP_SCREENS.slice(0, 8).map((screen, idx) => (
          <div
            key={idx}
            className="snap-center shrink-0 relative w-52 aspect-[9/19] rounded-[1.5rem] border border-white/15 overflow-hidden bg-[#0d0d11]"
          >
            <Image
              src={screen.src}
              alt={screen.label}
              fill
              sizes="210px"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 flex justify-center">
        <Link
          href="/contact"
          className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-black pl-6 pr-2 py-2 text-sm font-medium text-white transition-all duration-300"
        >
          <span>Build your product</span>
          <span className="arrow-circle pulse-ring-pearl flex h-8 w-8 items-center justify-center rounded-full bg-[#1d4dff] text-white">
            <ArrowUpRight className="a1 h-4 w-4" />
            <ArrowUpRight className="a2 h-4 w-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
