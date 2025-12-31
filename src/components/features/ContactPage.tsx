"use client";

import Image from "next/image";
import Footer from "@/components/features/Footer";

export default function ContactPage() {
  return (
    <>
    <main className="relative min-h-screen bg-white overflow-hidden flex items-center">
      
      {/* Gradient Blob */}
      <div className="absolute -left-40 top-20 w-[420px] h-[420px] bg-gradient-to-br from-green-900 to-green-500 rounded-full blur-3xl opacity-80" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-20">

        {/* LEFT SIDE */}
        <div>
          <h1 className="text-[6rem] leading-tight font-extrabold text-black">
            LET’S<br />GET IN<br />TOUCH
          </h1>

          <p className="mt-6 text-gray-500 text-sm">
            akashnadukkandy918@gmail.com
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full max-w-md">
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your name"
              className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
            />

            <input
              type="email"
              placeholder="Your email"
              className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
            />

            <button
              type="submit"
              className="mt-4 w-full bg-black text-white py-3 rounded-full text-sm hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>
        
      </div>
      
    </main>
    <Footer/>
    </>
  );
}
