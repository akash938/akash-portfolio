"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import x from "@/assets/images/matrix_x.png";
import heart from "@/assets/images/matrix_heart.png";
import eye from "@/assets/images/matrix_eye.png";
import cube from "@/assets/images/matrix_cubes.png";

export default function Footer() {
  return (
    <main className="w-full bg-white flex justify-center ">
  <div
    className="
      w-full
      bg-black
      rounded-tl-3xl rounded-tr-3xl
      px-10 py-8
      relative
      overflow-hidden
      border border-white/10
      shadow-[0_-15px_40px_rgba(0,0,0,0.8)]
    "
  >
    {/* TOP CONTENT */}
    <div className="flex justify-between items-start">
      <h2 className="text-6xl font-bold leading-tight text-outline-white">
        AKASH <br /> BR17
      </h2>

     <div className="flex justify-between items-start">
        {/* social */}
        <div className="text-sm text-gray-300 space-y-1">
        <h1 className='mb-5 text-white font-semibold text-2xl'>SOCIAL</h1>
        <h1><Link href='https://www.linkedin.com/in/akashnadukkandy/' className="text-white font-semibold hover:text-white/70">LinkedIn</Link></h1>
        <h1><Link href='https://www.linkedin.com/in/akashnadukkandy/' className="text-white font-semibold hover:text-white/70">Instagram</Link></h1>
        <h1><Link href='https://x.com/akashbr17' className="text-white font-semibold hover:text-white/70">X</Link></h1>
      </div>
      contact
         <div className="text-sm text-gray-300 space-y-1">
        <p className="text-white mb-5 font-semibold text-2xl">CONTACT</p>
        <p> akashnadukkandy918@gmail.com</p>
        <p>+91 8848785490</p>
        <p>Chonamkandy, Kottamparamba<br/>
Mundikkalthazham, Calicut 673008 <br/>
Kerala, India</p>
      </div>
    </div>
     </div>


    {/* Icons */}
    <div className="flex items-center gap-6 flex-wrap">
      <Image src={x} alt="" className="w-25" />
      <Image src={heart} alt="" className="w-25" />
      <Image src={cube} alt="" className="w-25" />
      <Image src={eye} alt="" className="w-25" />
      <Image src={x} alt="" className="w-25" />
      <Image src={heart} alt="" className="w-25" />
    </div>
  </div>
</main>

  );
}
