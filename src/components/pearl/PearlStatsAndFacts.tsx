"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Cpu, Globe, Layers, Sparkles, Zap } from "lucide-react";
import { EncryptedText } from "@/components/ui/EncryptedText";

function SpotlightBentoCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const glow = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, rgba(255,255,255,0.14), rgba(125,148,255,0.06) 40%, transparent 75%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-gradient-to-b from-[#131318] to-[#08080b] p-7 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-300 hover:border-white/20 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function PearlStatsAndFacts() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });

  // Interactive ⌘S keycap state (starts at 0 and counts every Command + S)
  const [saves, setSaves] = useState(0);
  const [pressedKey, setPressedKey] = useState<"cmd" | "s" | "both" | null>(null);

  // Interactive Code <-> UI toggle state
  const [viewMode, setViewMode] = useState<"ui" | "code">("ui");

  // Live GST clock for Dubai, UAE
  const [dubaiTime, setDubaiTime] = useState<string>("00:00");

  // Animated count-ups
  const [projectsCount, setProjectsCount] = useState(0);
  const [fpsPct, setFpsPct] = useState(0);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Dubai",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setDubaiTime(formatted);
      } catch {
        setDubaiTime("GST · UTC+4");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const start = performance.now();
    const duration = 1500;
    let raf: number;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setProjectsCount(Math.round(eased * 15));
      setFpsPct(Math.round(eased * 99));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, prefersReducedMotion]);

  const savePageToSystem = async () => {
    const htmlContent = `<!DOCTYPE html>\n${document.documentElement.outerHTML}`;
    const fileName = "Akash_Nadukkandy_Portfolio.html";

    try {
      // Native macOS / OS Save-As dialog in Chromium browsers
      const win = window as Window & {
        showSaveFilePicker?: (options?: {
          suggestedName?: string;
          types?: { description: string; accept: Record<string, string[]> }[];
        }) => Promise<{
          createWritable: () => Promise<{
            write: (data: string) => Promise<void>;
            close: () => Promise<void>;
          }>;
        }>;
      };

      if (typeof win.showSaveFilePicker === "function") {
        const handle = await win.showSaveFilePicker({
          suggestedName: fileName,
          types: [
            {
              description: "Webpage, Single HTML",
              accept: { "text/html": [".html"] },
            },
          ],
        });
        const writable = await handle.createWritable();
        await writable.write(htmlContent);
        await writable.close();
        return;
      }
    } catch {
      // User cancelled native Save-As sheet — still fine, no fallback needed
      return;
    }

    // Fallback download for browsers without showSaveFilePicker (e.g. Safari/Firefox)
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const triggerSaveTap = () => {
    setPressedKey("both");
    setSaves((c) => c + 1);
    setTimeout(() => setPressedKey(null), 220);
    void savePageToSystem();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      // Count every Command + S (or Ctrl + S) AND let the browser run its native OS Save-As dialog
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        if (!e.repeat) {
          setSaves((c) => c + 1);
        }
        setPressedKey("both");
        setTimeout(() => setPressedKey(null), 260);
        return;
      }

      // Visual keycap depression feedback while holding ⌘ or S
      if (e.key === "Meta" || e.key === "Control") {
        setPressedKey("cmd");
      } else if (e.key.toLowerCase() === "s") {
        setPressedKey("s");
      }
    };

    const onKeyUp = () => {
      setPressedKey(null);
    };

    const onBlur = () => {
      // Release visual keycaps when the native macOS Save-As sheet takes focus
      setPressedKey(null);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  const shownProjects = prefersReducedMotion && inView ? 15 : projectsCount;
  const shownPct = prefersReducedMotion && inView ? 99 : fpsPct;
  const ringCircumference = 2 * Math.PI * 56;
  const ringOffset = ringCircumference * (1 - shownPct / 100);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black py-24 md:py-32 overflow-hidden"
    >
      {/* Subtle center ambient pearl glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[32rem] w-[52rem] max-w-full rounded-full blur-3xl opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(125,148,255,0.28) 0%, rgba(255,255,255,0.08) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-12 space-y-12">
        {/* Compact Apple Keynote Eyebrow + Centered Display Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#7d94ff]">
              <Sparkles className="h-3.5 w-3.5" />
              <EncryptedText
                text="Inside the Workflow"
                encryptedClassName="text-[#1d4dff] font-mono"
              />
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.045em] leading-[0.96] text-white">
              <EncryptedText
                text="Crafted down to "
                encryptedClassName="text-[#1d4dff] font-mono"
              />
              <EncryptedText
                text="every detail."
                className="serif-italic font-normal text-[#dfe3f0]"
                encryptedClassName="text-[#1d4dff] font-mono not-italic"
              />
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#8a8a93] max-w-sm">
            <EncryptedText
              text="Interactive telemetry, hardware rituals, and engineering benchmarks behind my builds."
              encryptedClassName="text-[#1d4dff] font-mono"
            />
          </p>
        </div>

        {/* ================= ASYMMETRIC APPLE PRO BENTO STAGE ================= */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
          {/* TILE 1 (7 cols): Interactive Tactile MacBook Keycaps (⌘ + S) */}
          <SpotlightBentoCard className="md:col-span-6 lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs text-[#d2d2da]">
                <Cpu className="h-3.5 w-3.5 text-[#1d4dff]" />
                <EncryptedText
                  text="MacBook Air · Muscle Memory"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </div>
              <span className="tabular-nums text-xs font-medium text-[#8a8a93]">
                Saves triggered:{" "}
                <strong className="text-white">{saves.toLocaleString()}</strong>
              </span>
            </div>

            {/* Tactile 3D Pearl/Obsidian Mechanical Keycaps */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8 py-2">
              <div className="space-y-2 text-center sm:text-left max-w-xs">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white">
                  <EncryptedText
                    text="Press "
                    encryptedClassName="text-[#1d4dff] font-mono"
                  />
                  <span className="text-[#1d4dff]">⌘ + S</span>{" "}
                  <EncryptedText
                    text="to test the reflex."
                    encryptedClassName="text-[#1d4dff] font-mono"
                  />
                </h3>
                <p className="text-sm text-[#8a8a93] leading-relaxed">
                  <EncryptedText
                    text="Even with auto-save enabled — clicking these keys mirrors my real MacBook habit after every clean line of code."
                    encryptedClassName="text-[#1d4dff] font-mono"
                  />
                </p>
              </div>

              <button
                type="button"
                onClick={triggerSaveTap}
                className="flex items-center gap-3 select-none group/keys"
                aria-label="Press Command S shortcut"
              >
                {/* Command Keycap */}
                <span
                  className={`flex h-20 w-24 sm:h-24 sm:w-28 flex-col justify-between rounded-2xl border border-white/25 bg-gradient-to-b from-[#262630] to-[#111116] p-3 text-left text-white shadow-[0_8px_0_#07070a,0_16px_30px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-100 active:translate-y-1.5 ${
                    pressedKey === "cmd" || pressedKey === "both"
                      ? "translate-y-1.5 ring-2 ring-[#7d94ff]"
                      : "group-hover/keys:-translate-y-0.5"
                  }`}
                >
                  <span className="self-end text-lg font-medium text-[#9a9aa6]">
                    ⌘
                  </span>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[#d2d2da]">
                    command
                  </span>
                </span>

                <span className="text-xl font-light text-white/30">+</span>

                {/* White-Pearl "S" Keycap */}
                <span
                  className={`flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-white/60 bg-gradient-to-b from-[#ffffff] via-[#eaedf7] to-[#bfc6dc] text-2xl sm:text-3xl font-bold text-black shadow-[0_8px_0_#7b8299,0_16px_35px_rgba(255,255,255,0.16)] transition-transform duration-100 active:translate-y-1.5 ${
                    pressedKey === "s" || pressedKey === "both"
                      ? "translate-y-1.5 ring-2 ring-[#7d94ff]"
                      : "group-hover/keys:-translate-y-0.5"
                  }`}
                >
                  S
                </span>
              </button>
            </div>
          </SpotlightBentoCard>

          {/* TILE 2 (5 cols): Sculptural Radial Ring Gauge (99% 60fps Craft) */}
          <SpotlightBentoCard className="md:col-span-6 lg:col-span-5 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-3 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#7d94ff]">
                <Zap className="h-3.5 w-3.5" />
                <EncryptedText
                  text="Motion Benchmark"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white">
                <EncryptedText
                  text="Fluid 60–120fps interfaces."
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </h3>
              <p className="text-sm text-[#8a8a93] leading-relaxed max-w-[230px] mx-auto sm:mx-0">
                <EncryptedText
                  text="Zero jank, GPU-composited transforms, and obsessive optical alignment."
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </p>
            </div>

            {/* Radial SVG Precision Gauge */}
            <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140">
                <defs>
                  <linearGradient id="pearlRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="55%" stopColor="#7d94ff" />
                    <stop offset="100%" stopColor="#1d4dff" />
                  </linearGradient>
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="10"
                  fill="none"
                />
                <circle
                  cx="70"
                  cy="70"
                  r="56"
                  stroke="url(#pearlRingGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="tabular-nums text-3xl font-extrabold tracking-[-0.04em] text-white">
                  {shownPct}%
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#8a8a93]">
                  Polish
                </span>
              </div>
            </div>
          </SpotlightBentoCard>

          {/* TILE 3 (4 cols): Oversized Chrome-Pearl Shipped Counter + Platform Chips */}
          <SpotlightBentoCard className="md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a8a93]">
                <EncryptedText text="Shipped Output" revealDelayMs={45} />
              </span>
              <Layers className="h-4 w-4 text-white/60" />
            </div>

            <div>
              <div className="tabular-nums pearl-wordmark text-7xl sm:text-8xl font-extrabold tracking-[-0.06em] leading-none">
                {shownProjects}+
              </div>
              <p className="mt-2 text-sm text-[#9a9aa6]">
                Production mobile &amp; web products engineered end-to-end.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
              {["iOS", "Android", "Next.js Web", "APIs"].map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#e5e5ec]"
                >
                  {p}
                </span>
              ))}
            </div>
          </SpotlightBentoCard>

          {/* TILE 4 (4 cols): Live Dubai Studio Clock & Orbital Radar */}
          <SpotlightBentoCard className="md:col-span-3 lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8a8a93]">
                <Globe className="h-3.5 w-3.5 text-[#7d94ff]" />
                <EncryptedText text="Dubai, UAE" revealDelayMs={55} />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1d4dff]/20 border border-[#7d94ff]/30 px-2.5 py-0.5 text-[10px] font-semibold text-[#9eb0ff]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7d94ff] animate-ping" />
                ONLINE
              </span>
            </div>

            {/* Orbital Rings + Live Clock */}
            <div className="relative py-3">
              <p className="text-xs text-[#8a8a93] mb-1">
                <EncryptedText text="Local Studio Time" revealDelayMs={45} />
              </p>
              <div className="tabular-nums text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                {dubaiTime}
              </div>
              <p className="mt-2 text-xs text-[#8a8a93]">
                Fuelled by espresso &amp; late-night deep work sessions.
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-[#8a8a93] pt-2 border-t border-white/[0.08]">
              <span>25.2048° N, 55.2708° E</span>
              <span className="text-white font-medium">GMT +4:00</span>
            </div>
          </SpotlightBentoCard>

          {/* TILE 5 (4 cols): Interactive Code <-> Live UI Switcher */}
          <SpotlightBentoCard className="md:col-span-6 lg:col-span-4 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8a8a93]">
                <EncryptedText text="12+ Core Stack" revealDelayMs={45} />
              </span>

              {/* Mini Segmented Pill */}
              <div className="inline-flex rounded-full border border-white/12 bg-black/60 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setViewMode("ui")}
                  className={`rounded-full px-3 py-1 font-medium transition-colors ${
                    viewMode === "ui"
                      ? "bg-white text-black"
                      : "text-[#8a8a93] hover:text-white"
                  }`}
                >
                  UI Surface
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("code")}
                  className={`rounded-full px-3 py-1 font-medium transition-colors ${
                    viewMode === "code"
                      ? "bg-white text-black"
                      : "text-[#8a8a93] hover:text-white"
                  }`}
                >
                  Source
                </button>
              </div>
            </div>

            {viewMode === "ui" ? (
              <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    <EncryptedText text="Flutter · React 19 · Next.js" revealDelayMs={32} />
                  </span>
                  <span className="h-2 w-2 rounded-full bg-white" />
                </div>
                <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-white via-[#9eb0ff] to-transparent opacity-80" />
                <div className="h-2 w-3/5 rounded-full bg-white/20" />
                <p className="text-xs text-[#8a8a93] pt-1">
                  <EncryptedText text="Deleting complexity until interfaces feel weightless." revealDelayMs={20} />
                </p>
              </div>
            ) : (
              <pre className="rounded-2xl border border-white/12 bg-[#060609] p-4 font-mono text-[11px] leading-relaxed text-[#c9d1ea] overflow-x-auto">
{`const build = async () => ({
  mobile: "Flutter + Dart",
  web: "Next.js 16 + TS",
  fps: 120,
});`}
              </pre>
            )}

            <p className="text-xs text-[#8a8a93]">
              Toggle between rendered surface and underlying TypeScript.
            </p>
          </SpotlightBentoCard>
        </div>
      </div>
    </section>
  );
}
