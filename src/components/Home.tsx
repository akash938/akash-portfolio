"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import NoiseButtonSection from "@/components/NoiseButton";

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
    <main className="min-h-max w-full bg-black text-white px-6">
      <div className="w-full max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex justify-center mt-20">
          <h1
            ref={headerRef}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem]
            font-extrabold leading-none text-center text-gray-300 relative overflow-hidden  hover:cursor-pointer"
            style={{
              "--mask-x": "40%",
              "--mask-y": "50%",
              WebkitMaskImage:
                "radial-gradient(circle at var(--mask-x) var(--mask-y), rgba(255,255,255,1) 30%, rgba(255,255,255,0) 80%)",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskSize: "cover",
              maskImage:
                "radial-gradient(circle at var(--mask-x) var(--mask-y), rgba(255,255,255,1) 30%, rgba(255,255,255,0) 80%)",
              maskRepeat: "no-repeat",
              maskSize: "cover",
            }}
          >
            HI, I’M <span className="text-gray-300 hover:cursor-pointer">AKASH</span>
          </h1>
        </div>
        {/* <h1
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[10rem]
        font-extrabold leading-none text-center text-gray-300"
          >
            HI, I’M <span className=" text-gray-300">AKASH</span>
          </h1> */}

        {/* 3 Section Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left md:ml-20 " 
          >
            <p className="text-xl tracking-widest text-gray-400 mb-3  hover:cursor-pointer">
              FRONTEND DEVELOPER
            </p>
            <p className="text-xl text-gray-400 max-w-md mx-auto md:mx-0  hover:cursor-pointer">
              An app developer passionate about building immersive and
              interactive experiences for the web and mobile.
            </p>
          </motion.div>

          {/* Center Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.09, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              className="flex justify-center"
            >
              <div className="w-full h-full rounded-full flex items-center justify-start">
                <Image
                  src="/he.png"
                  alt="Avatar"
                  width={650}
                  height={650}
                  className="rounded-full"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Actions */}
          <div className="flex justify-center md:justify-start ">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center md:text-left ml-20 "
            >
              <NoiseButtonSection />
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
