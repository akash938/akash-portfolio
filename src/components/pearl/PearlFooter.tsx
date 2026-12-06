"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PearlMonogramSVG } from "@/components/pearl/PearlNavbar";
import { EncryptedText } from "@/components/ui/EncryptedText";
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
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20 border-b border-white/10">
          <div className="lg:col-span-7 space-y-9">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[#d2d2da]">
                <span className="text-[#1d4dff]">→</span>{" "}
                <EncryptedText
                  text="Contact"
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
              </span>

              <h2 className="text-[clamp(2.6rem,7vw,6.2rem)] font-extrabold tracking-[-0.045em] leading-[0.95] text-white">
                <EncryptedText
                  text="Let's "
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
                <EncryptedText
                  text="work together."
                  className="serif-italic font-normal text-[#dfe3f0]"
                  encryptedClassName="text-[#1d4dff] font-mono not-italic"
                />
              </h2>
            </div>

            <div>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-2.5 sm:gap-3 hover:gap-5 border-b border-[#1d4dff]/80 pb-2 text-base sm:text-2xl md:text-3xl font-medium text-white break-all sm:break-normal transition-all duration-300"
              >
                <EncryptedText
                  text={PROFILE.email}
                  encryptedClassName="text-[#1d4dff] font-mono"
                />
                <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 text-[#1d4dff]" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a8a93]">
                  Phone &amp; Location
                </span>
                <p className="text-base font-medium text-white">
                  <EncryptedText
                    text={PROFILE.phone}
                    encryptedClassName="text-[#1d4dff] font-mono"
                  />
                </p>
                <p className="text-sm text-[#8a8a93]">
                  <EncryptedText
                    text={PROFILE.location}
                    encryptedClassName="text-[#1d4dff] font-mono"
                  />
                </p>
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

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md aspect-square grid grid-cols-4 grid-rows-4 gap-2.5 p-3 rounded-[2rem] pearl-surface">
              {BENTO_ICONS.slice(0, 4).map((logo, idx) => (
                <BentoLogoTile key={`r1-${idx}`} logo={logo} />
              ))}

              <BentoLogoTile logo={BENTO_ICONS[4]} />

              <div className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl border border-white/20 bg-[#09090d]">
                <Image
                  src="/images/pearl/hero-pearl.png"
                  alt="Akash 3D White Pearl Portrait"
                  fill
                  sizes="220px"
                  className="object-contain object-top pt-2"
                />
              </div>

              <BentoLogoTile logo={BENTO_ICONS[5]} />
              <BentoLogoTile logo={BENTO_ICONS[6]} />
              <BentoLogoTile logo={BENTO_ICONS[7]} />

              {BENTO_ICONS.slice(8, 12).map((logo, idx) => (
                <BentoLogoTile key={`r4-${idx}`} logo={logo} />
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PearlMonogramSVG className="h-9 w-9" />
            <span className="text-sm font-semibold tracking-[-0.02em] text-white">
              <EncryptedText
                text={PROFILE.name}
                encryptedClassName="text-[#1d4dff] font-mono"
              />
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#8a8a93]">
            <span className="text-[#1d4dff]">→</span>{" "}
            <EncryptedText
              text={PROFILE.sinceTag}
              encryptedClassName="text-[#1d4dff] font-mono"
            />
          </p>
        </div>
      </div>
    </footer>
  );
}

function BentoLogoTile({
  logo,
}: {
  logo: { src: string; height: number; width: number };
}) {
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
