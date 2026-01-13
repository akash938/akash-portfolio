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
          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="cursor-hover text-6xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem] font-extrabold leading-none text-gray-300">
                HI, I’M{" "}
                <span className="text-gray-300 mix-blend-difference">
                  AKASH
                  {/* <sup className="text-[0.7em] ml-0.5 font-sans">™</sup> */}
                </span>
              </h1>
            </motion.div>
          </div>

          {/* 3 Column Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24 ">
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
              className="flex justify-center"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/white_face.png"
                  alt="Avatar"
                  width={900}
                  height={900}
                  className="rounded-full"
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
                className="flex justify-center cursor-hover md:justify-start"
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
