"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { EncryptedText } from "@/components/ui/EncryptedText";
import { ALL_APP_SCREENS } from "@/data/portfolioData";

export default function PearlScreenCylinderStage() {
  const prefersReducedMotion = useReducedMotion();
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [radius, setRadius] = useState(480);
  const dragStartX = useRef(0);
  const dragStartAngle = useRef(0);
  const draggingRef = useRef(false);

  useEffect(() => {
    const updateRadius = () => {
      setRadius(window.innerWidth < 1280 ? 390 : 490);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius, { passive: true });
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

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

  return (
    <section className="relative w-full bg-black py-20 sm:py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 text-center space-y-4">
        <h2 className="text-[clamp(2.5rem,6.8vw,6.2rem)] font-extrabold tracking-[-0.045em] leading-[0.95] text-white">
          <EncryptedText
            text="Interface "
            encryptedClassName="text-[#1d4dff] font-mono"
          />
          <EncryptedText
            text="Stage."
            className="serif-italic font-normal text-[#dfe3f0]"
            encryptedClassName="text-[#1d4dff] font-mono not-italic"
          />
        </h2>
        <p className="text-sm sm:text-base text-[#8a8a93] max-w-lg mx-auto">
          <EncryptedText
            text="Swipe or drag horizontally to orbit real mobile screens engineered across wellness, urban mobility, and subscription apps."
            encryptedClassName="text-[#1d4dff] font-mono"
          />
        </p>
      </div>

      {/* Laptop & Desktop 3D Cylinder */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`hidden lg:flex relative mx-auto my-14 h-[410px] xl:h-[440px] w-full items-center justify-center select-none touch-pan-y ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ perspective: "1500px" }}
      >
        <div
          className="relative h-[300px] w-[182px] xl:h-[325px] xl:w-[196px]"
          style={{ transformStyle: "preserve-3d" }}
        >
          {ALL_APP_SCREENS.map((screen, idx) => {
            const itemDeg = (idx * 360) / total + angle;
            const rad = (itemDeg * Math.PI) / 180;
            const x = Math.sin(rad) * radius;
            const z = Math.cos(rad) * radius - radius * 0.35;
            const normalizedDepth = (Math.cos(rad) + 1) / 2;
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
                  className="object-cover object-top pointer-events-none"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-white/25 bg-gradient-to-tr from-black/45 via-transparent to-white/12" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Touch Swipe Strip */}
      <div className="lg:hidden mt-10 flex gap-4 sm:gap-5 overflow-x-auto px-5 sm:px-10 pb-4 snap-x snap-mandatory">
        {ALL_APP_SCREENS.map((screen, idx) => (
          <div
            key={idx}
            className="snap-center shrink-0 relative w-48 sm:w-56 aspect-[9/19] rounded-[1.5rem] border border-white/15 overflow-hidden bg-[#0d0d11]"
          >
            <Image
              src={screen.src}
              alt={screen.label}
              fill
              sizes="(max-width: 640px) 192px, 224px"
              className="object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3">
              <span className="text-[11px] font-medium text-white/90">
                <EncryptedText
                  text={screen.label}
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center px-5">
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
