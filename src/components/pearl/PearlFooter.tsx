"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PearlMonogramSVG } from "@/components/pearl/PearlNavbar";
import { PROFILE } from "@/data/portfolioData";

import flutterLogo from "@/assets/logos/flutter.svg";
import reactLogo from "@/assets/logos/react.svg";
import nextjsLogo from "@/assets/logos/nextjs.svg";
import typescriptLogo from "@/assets/logos/typescript.svg";
import dartLogo from "@/assets/logos/dart.svg";
import tailwindLogo from "@/assets/logos/tailwindcss.svg";
import firebaseLogo from "@/assets/logos/firebase.svg";
import gitLogo from "@/assets/logos/git.svg";
import appleLogo from "@/assets/logos/apple.svg";
import javascriptLogo from "@/assets/logos/javascript.svg";
import cppLogo from "@/assets/logos/c++.svg";
import materialuiLogo from "@/assets/logos/materialui.svg";

const BENTO_ICONS = [
  flutterLogo,
  reactLogo,
  nextjsLogo,
  typescriptLogo,
  dartLogo,
  appleLogo,
  tailwindLogo,
  firebaseLogo,
  gitLogo,
  javascriptLogo,
  cppLogo,
  materialuiLogo,
];

export default function PearlFooter() {
  return (
    <footer className="no-print relative w-full bg-black border-t border-white/10 pt-20 pb-12">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-12">
        {/* Main 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20 border-b border-white/10">
          {/* Left Column: Contact & Socials */}
          <div className="lg:col-span-7 space-y-9">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#d2d2da]">
                <span className="text-[#2997ff]">→</span> Contact
              </span>

              <h2 className="text-[clamp(3rem,7vw,6.2rem)] font-extrabold tracking-[-0.045em] leading-[0.95] text-white">
                Let&apos;s{" "}
                <em className="serif-italic font-normal text-[#dfe3f0]">
                  work together.
                </em>
              </h2>
            </div>

            {/* Expanding-Gap Underlined Email Link */}
            <div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-3 hover:gap-5 border-b border-[#2997ff]/70 pb-2 text-lg sm:text-2xl md:text-3xl font-medium text-white transition-all duration-300"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="h-6 w-6 text-[#2997ff]" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a93]">
                  Phone &amp; Location
                </span>
                <p className="text-base font-medium text-white">{PROFILE.phone}</p>
                <p className="text-sm text-[#8a8a93]">{PROFILE.location}</p>
              </div>

              <div className="space-y-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a93] block">
                  Socials
                </span>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.socials.map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/12 bg-white/[0.04] hover:bg-white hover:text-black px-4 py-1.5 text-xs font-medium text-white transition-all"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4x4 Bento Collage with Center 3D White Pearl Portrait */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md aspect-square grid grid-cols-4 grid-rows-4 gap-2.5 p-3 rounded-[2rem] pearl-surface">
              {/* Row 1: 4 Tech Marks */}
              {BENTO_ICONS.slice(0, 4).map((logo, idx) => (
                <BentoLogoTile key={`r1-${idx}`} logo={logo} />
              ))}

              {/* Row 2 & 3 Left Tile */}
              <BentoLogoTile logo={BENTO_ICONS[4]} />

              {/* Center 2x2 White Pearl Character Portrait */}
              <div className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl border border-white/20 bg-black">
                <Image
                  src="/images/pearl/hero-pearl.jpg"
                  alt="Akash 3D White Pearl Portrait"
                  fill
                  sizes="220px"
                  className="object-cover object-top"
                />
              </div>

              {/* Row 2 Right Tile */}
              <BentoLogoTile logo={BENTO_ICONS[5]} />

              {/* Row 3 Left & Right Tiles */}
              <BentoLogoTile logo={BENTO_ICONS[6]} />
              <BentoLogoTile logo={BENTO_ICONS[7]} />

              {/* Row 4: 4 Tech Marks */}
              {BENTO_ICONS.slice(8, 12).map((logo, idx) => (
                <BentoLogoTile key={`r4-${idx}`} logo={logo} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Signature Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PearlMonogramSVG className="h-9 w-9" />
            <span className="text-sm font-semibold tracking-[-0.02em] text-white">
              {PROFILE.name}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#8a8a93]">
            <span className="text-[#7d94ff]">→</span> {PROFILE.sinceTag}
          </p>
        </div>
      </div>
    </footer>
  );
}

function BentoLogoTile({ logo }: { logo: { src: string; height: number; width: number } }) {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.07] transition-colors">
      <Image
        src={logo}
        alt=""
        width={26}
        height={26}
        className="h-6 w-6 object-contain brightness-0 invert opacity-75"
      />
    </div>
  );
}
