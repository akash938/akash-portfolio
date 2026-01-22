"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { gsap } from "gsap";
import Navbar from "@/components/features/Navbar";
import NoiseButtonSection from "@/components/NoiseButton";
import { EncryptedText } from "@/components/ui/EncryptedText";

export default function Home() {
  const headerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const updateMask = (e: MouseEvent) => {
      if (!headerRef.current) return;

      const rect = headerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      gsap.to(headerRef.current, {
        "--mask-x": `${x}%`,
        "--mask-y": `${y}%`,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", updateMask);
    return () => window.removeEventListener("mousemove", updateMask);
  }, []);

  return (
    <>
      <main className="min-h-screen w-full bg-black text-white px-6">
        <div className="w-full max-w-7xl mx-auto">
          {/* Heading */}
          <div className="flex justify-center pt-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1
                className="cursor-hover text-[clamp(3rem,12vw,14rem)] font-extrabold leading-none text-gray-300 
                px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 whitespace-nowrap"
              >
                HI, I’M <span className="mix-blend-difference">AKASH</span>
              </h1>
            </motion.div>
          </div>

          {/* 3 Column Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16 md:mt-24 lg:mt-36 px-4 md:px-12 w-full items-center justify-items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left"
            >
              <EncryptedText
                text="FRONTEND DEVELOPER"
                className="text-xl cursor-hover text-gray-300 tracking-widest matrix-text mb-3 block"
                encryptedClassName="matrix-text-scramble"
                revealedClassName="matrix-text"
                revealDelayMs={30}
                flipDelayMs={25}
              />

              <EncryptedText
                text="An app developer passionate about building immersive and interactive experiences for the web and mobile."
                className="text-xl text-gray-300 matrix-text max-w-md mx-auto md:mx-0 block"
                encryptedClassName="matrix-text-scramble"
                revealedClassName="matrix-text"
                revealDelayMs={15}
                flipDelayMs={20}
              />
            </motion.div>

            {/* Center Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center items-center"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="w-48 h-48 sm:w-64 sm:h-64 md:w-full md:h-full max-w-[400px]"
              >
                <Image
                  src="/white_face.png"
                  alt="Avatar"
                  width={400}
                  height={400}
                  className="rounded-full w-full h-full object-cover"
                  priority
                />
              </motion.div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="#contact"
                className="flex justify-center cursor-hover md:mt-0 bg-red"
              >
                <NoiseButtonSection text="CONTACT ME" />
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}
