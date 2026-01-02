"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Footer from "@/components/features/Footer";
import NoiseButtonSection from "@/components/NoiseButton";

export default function ContactPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <>
      <main className="relative min-h-screen bg-white overflow-hidden flex items-center">
        {/* Gradient Blob */}
        <div
          className="
          absolute 
          -left-40 top-20 
          w-[280px] h-[280px] 
          sm:w-[350px] sm:h-[350px]
          lg:w-[420px] lg:h-[420px]
          bg-gradient-to-br from-green-900 to-green-500 
          rounded-full blur-3xl opacity-80
        "
        />

        {/* Content */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="
            relative z-10 
            max-w-6xl 
            mx-auto 
            px-6 sm:px-10
            grid grid-cols-1 md:grid-cols-2 
            items-center 
            gap-14 lg:gap-20
          "
        >
          {/* LEFT */}
          <div>
            <h1
              className="
            cursor-hover
              text-[3.5rem]
              sm:text-[4.5rem]
              lg:text-[6rem]
              leading-tight 
              font-extrabold 
              text-black
            "
            >
              LET’S
              <br />
              GET IN
              <br />
              TOUCH
            </h1>

            <p className="mt-6 text-gray-500 text-sm sm:text-base">
              akashnadukkandy918@gmail.com
            </p>
          </div>

          {/* RIGHT */}
          <div className="w-full max-w-md">
            <form className="space-y-6">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
              />

              <div className="flex flex-col sm:flex-row gap-6">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
                />
              </div>

              <input
                type="text"
                placeholder="Your Message"
                className="w-full  border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
              />

              <motion.div
                className="mt-10 cursor-hover"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
              >
                <NoiseButtonSection text="SEND MESSAGE" />
              </motion.div>
            </form>
          </div>
        </motion.div>
      </main>

      <Footer />
    </>
  );
}
