"use client";

import { NoiseBackground } from "@/components/ui/noise-background";

export default function NoiseButtonSection() {
  return (
    <section className="relative w-full h-64 flex items-center justify-center">
      {/* Content on top */}
      <div className="relative z-10">
        <button className="relative inline-flex items-center px-8 py-3 rounded-full font-medium text-white group">
          {/* Gradient border */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 blur opacity-75 group-hover:opacity-100 transition duration-300"></span>

          {/* Black overlay inside the gradient */}
          <span className="absolute inset-0 bg-black rounded-full"></span>

          {/* Button content */}
          <span className="relative flex items-center gap-2 hover:cursor-pointer">
            CONTACT ME
            <span className="transition-transform transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
