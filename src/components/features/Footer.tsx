"use client";

import Image from "next/image";
import Link from "next/link";

import x from "@/assets/images/matrix_x.png";
import heart from "@/assets/images/matrix_heart.png";
import eye from "@/assets/images/matrix_eye.png";
import cube from "@/assets/images/matrix_cubes.png";

export default function Footer() {
  return (
    <main className="w-full bg-white flex justify-center">
      <div
        className="
          w-full
          bg-black
          rounded-tl-3xl rounded-tr-3xl
          px-6 sm:px-10 lg:px-16
          py-10
          relative
          overflow-hidden
          border border-white/10
          shadow-[0_-15px_40px_rgba(0,0,0,0.8)]
        "
      >
        {/* TOP CONTENT */}
        <div className="flex flex-col lg:flex-row justify-between gap-10">
          
          {/* LEFT TITLE */}
          <h2 className="text-4xl cursor-hover sm:text-5xl lg:text-6xl font-bold leading-tight text-outline-white">
            AKASH <br /> BR17
          </h2>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col sm:flex-row gap-10">
            
            {/* SOCIAL */}
            <div className="text-sm text-gray-300 space-y-2">
              <h1 className="mb-4 text-white font-semibold text-xl">
                SOCIAL
              </h1>
              <Link
                href="https://www.linkedin.com/in/akashnadukkandy/"
                className="block text-white hover:text-green-500"
              >
                LinkedIn
              </Link>
              <Link
                href="https://www.instagram.com/akx.hxo?igsh=MTYwdHcza3k5ZWE5MA=="
                className="block text-white hover:text-green-500"
              >
                Instagram
              </Link>
              <Link
                href="https://x.com/akashbr17"
                className="block text-white hover:text-green-500"
              >
                X
              </Link>
            </div>

            {/* CONTACT */}
            <div className="text-sm text-gray-300 space-y-2">
              <h1 className="mb-4 text-white font-semibold text-xl">
                CONTACT
              </h1>
              <p>akashnadukkandy918@gmail.com</p>
              <p>+91 8848785490</p>
              <p>
                Chonamkandy, Kottamparamba <br />
                Mundikkalthazham, Calicut 673008 <br />
                Kerala, India
              </p>
            </div>
          </div>
        </div>

        {/* ICONS */}
        <div className="flex flex-wrap items-center gap-6 mt-10">
          {[x, heart, cube, eye, x,].map((icon, i) => (
            <Image
              key={i}
              src={icon}
              alt=""
              className="w-16 sm:w-20 lg:w-24 opacity-80 hover:opacity-100 transition"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
