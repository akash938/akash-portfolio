"use client";

type NoiseButtonProps={
  text:string
}

export default function NoiseButtonSection({text}:NoiseButtonProps) {
  return (
    <section className="relative w-full h-auto flex items-center justify-center">
      {/* Content on top */}
      <div className="relative z-10">
        <button className="relative inline-flex items-center px-8 py-3 rounded-full font-medium text-white group">
          {/* Apple Sapphire Gradient border */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#0071e3] to-[#2997ff] blur opacity-75 group-hover:opacity-100 transition duration-300"></span>

          {/* Space-Black overlay inside the gradient */}
          <span className="absolute inset-0 bg-[#161617] border border-white/15 group-hover:border-[#2997ff]/60 rounded-full transition-colors"></span>

          {/* Button content */}
          <span className="relative flex items-center gap-2 hover:cursor-pointer matrix-text">
           {text}
            <span className="transition-transform transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
