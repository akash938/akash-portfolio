"use client";

import Image from "next/image";
import { motion,easeInOut } from "framer-motion";

import x from "@/assets/images/matrix_x.png";
import heart from "@/assets/images/matrix_heart.png";
import eye from "@/assets/images/matrix_eye.png";
import cube from "@/assets/images/matrix_cubes.png";
import Link from "next/link";
import NoiseButtonSection from "@/components/NoiseButton";
import { EncryptedText } from "@/components/ui/EncryptedText";

const floatAnimation = {
  animate: { y: [0, -15, 0] },
  transition: {
    duration: 6,
    ease: easeInOut,
    repeat: Infinity,
  },
};


export default function AboutPage() {
  return (
    <main className="relative min-h-screen w-full bg-black overflow-hidden flex items-center justify-center">

      {/* Floating Images (Apple Titanium Finish) */}
      <motion.div className="absolute top-2 left-2 sm:top-4 sm:left-4" {...floatAnimation}>
        <Image src={x} alt="" className="w-16 sm:w-24 md:w-32 lg:w-40 grayscale contrast-110 brightness-105 opacity-85" />
      </motion.div>

      <motion.div
        className="absolute top-2 right-2 sm:top-4 sm:right-4"
        {...floatAnimation}
        transition={{ ...floatAnimation.transition, delay: 0.4 }}
      >
        <Image src={cube} alt="" className="w-16 sm:w-24 md:w-32 lg:w-40 grayscale contrast-110 brightness-105 opacity-85" />
      </motion.div>

      <motion.div
        className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4"
        {...floatAnimation}
        transition={{ ...floatAnimation.transition, delay: 0.8 }}
      >
        <Image src={heart} alt="" className="w-16 sm:w-24 md:w-32 lg:w-40 grayscale contrast-110 brightness-105 opacity-85" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-2 sm:bottom-24 sm:right-4"
        {...floatAnimation}
        transition={{ ...floatAnimation.transition, delay: 1.2 }}
      >
        <Image src={eye} alt="" className="w-16 sm:w-24 md:w-32 lg:w-40 grayscale contrast-110 brightness-105 opacity-85" />
      </motion.div>

      {/* Content */}
      <motion.section
        className="relative z-10 w-full max-w-3xl px-4 sm:px-6 lg:px-8 text-center mx-auto"
      >
        <motion.h1
          className="cursor-hover text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          ABOUT ME
        </motion.h1>

        <motion.div
          className="mt-6 sm:mt-8 text-sm sm:text-base md:text-lg leading-relaxed text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <EncryptedText
            text="I am a Software Engineer with hands-on experience in building scalable, user-focused applications using modern technologies."
            className="text-base sm:text-lg md:text-xl text-gray-300 tracking-widest matrix-text mb-3 block"
            encryptedClassName="matrix-text-scramble"
            revealedClassName="matrix-text"
            revealDelayMs={10}
            flipDelayMs={20}
          />

          <EncryptedText
            text="I specialize in Flutter, Web Development, and UI/UX, with a strong focus on writing clean, maintainable code and delivering high-quality digital experiences."
            className="text-base sm:text-lg md:text-xl text-gray-300 tracking-widest matrix-text mb-3 block"
            encryptedClassName="matrix-text-scramble"
            revealedClassName="matrix-text"
            revealDelayMs={8}
            flipDelayMs={18}
          />

          <EncryptedText
            text="I enjoy working in collaborative environments, solving real-world problems, and contributing to products that create meaningful business value."
            className="text-base sm:text-lg md:text-xl text-gray-300 tracking-widest matrix-text mb-3 block"
            encryptedClassName="matrix-text-scramble"
            revealedClassName="matrix-text"
            revealDelayMs={6}
            flipDelayMs={16}
          />
        </motion.div>

        <motion.div
          className="mt-6 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
        >
          {["Flutter", "React", "Firebase", "REST APIs", "UI/UX Design","Next"].map(
            (skill) => (
              <span
                key={skill}
                className="px-4 py-1.5 rounded-full matrix-text cursor-hover bg-[#1d1d1f] border border-white/10 text-[#2997ff] text-xs sm:text-sm md:text-base"
              >
                {skill}
              </span>
            )
          )}
        </motion.div>

        <motion.div
          className="mt-10 cursor-hover"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
        >
           <Link
                href="#contact"
                className="flex justify-center cursor-hover md:justify-start"
              >
                <NoiseButtonSection text="CONTACT ME" />
              </Link>
        </motion.div>
      </motion.section>
    </main>
  );
}
