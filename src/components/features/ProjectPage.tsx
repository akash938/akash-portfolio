"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NoiseButtonSection from "@/components/NoiseButton";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "01",
    slug: "visualforge",
    title: "VisualForge",
    subtitle: "Amritha",
    image: "/images/projectAmruthaAyurvedhaCover.png",
  },
  {
    id: "02",
    slug: "ecosphere",
    title: "EcoSphere",
    subtitle: "Bike Shop",
    image: "/images/BikeShopCover.png",
  },
  {
    id: "03",
    slug: "aeronode",
    title: "AeroNode",
    subtitle: "Giffy",
    image: "/images/GiffyCover.png",
  },
];

export default function ProjectPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;

        //SELECT INDIVIDUAL ELEMENTS
        const innerCard = card.querySelector(".project-card-inner");
        const idNumber = card.querySelector(".id-reveal");
        const subtitle = card.querySelector(".subtitle-reveal");
        const title = card.querySelector(".title-reveal");
        const btn = card.querySelector(".btn-reveal");

        // ID Number Slides in from the left with a fade
        gsap.fromTo(
          idNumber,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Big Subtitle (Amritha, etc): Dramatic slide up and scale
        gsap.fromTo(
          subtitle,
          { y: 120, opacity: 0, scale: 0.9 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.5,
            delay: 0.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: card,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Project Title (VisualForge) fade up
        gsap.fromTo(
          title,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: 0.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Explore Button Scale in from zero
        gsap.fromTo(
          btn,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            delay: 0.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: card,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // EXIT AND STACKING ANIMATION
        if (i < projects.length - 1) {
          gsap.to(innerCard, {
            scrollTrigger: {
              trigger: card,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
            filter: "brightness(0.2) blur(4px)",
            scale: 0.85,
            y: -40,
            transformOrigin: "top center",
            ease: "none",
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-black w-full relative">
      <div className=" mt-14 relative z-20">
        <h1 className="cursor-hover text-gray-300 text-[64px] md:text-[96px] font-extrabold tracking-tight text-center">
          PROJECTS
        </h1>
      </div>
      {projects.map((project, i) => (
        <div
          key={project.id}
          ref={(el) => {
            cardsRef.current[i] = el;
          }}
          className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
          style={{ zIndex: i + 1 }}
        >
          <div className="project-card-inner relative w-[94%] h-[85vh] md:w-[90%] md:h-[80vh] flex flex-col bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] md:rounded-[2.5rem] shadow-[0_-30px_100px_rgba(0,0,0,1)] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
              <Image
                src={project.image}
                alt={project.subtitle}
                fill
                className="object-cover opacity-50"
                priority={i === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_90%)]" />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 h-full p-8 md:p-20 flex flex-col justify-between">
              <div className="flex justify-between items-start w-full">
                <div className="flex items-center gap-4 md:gap-6">
                  {/* ID Reveal */}
                  <span className="id-reveal text-7xl md:text-8xl font-extrabold text-white/20 tracking-tighter block">
                    {project.id}
                  </span>
                  <div className="h-[1px] w-12 md:w-24 bg-white/20" />
                  <span className="text-neutral-500 uppercase tracking-[0.4em] text-[10px] md:text-xs font-black">
                    Project Future
                  </span>
                </div>

                <div className="btn-reveal cursor-hover  hidden md:block">
                  <Link href={`/projects/${project.slug}`} className='cursor-hover'>
                    <NoiseButtonSection
                      text="EXPLORE"
                      
                    />
                  </Link>
                </div>
              </div>

              <div>
                {/* Subtitle Reveal */}
                <h2 className="subtitle-reveal cursor-hover text-6xl md:text-[10rem] font-bold text-gray-300 tracking-tighter leading-[0.8] mb-6 block">
                  {project.subtitle}
                </h2>

                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Title Reveal */}
                  <p className="title-reveal text-neutral-400 text-lg md:text-2xl uppercase tracking-[0.2em] font-light">
                    {project.title}
                  </p>

                  <div className="md:hidden mt-4">
                    <Link href={`/projects/${project.slug}`}>
                      <span className="px-6 py-3 border border-white/20 rounded-full text-xs uppercase tracking-widest text-white">
                        Explore Project
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className="h-[20vh] bg-black" />
    </section>
  );
}
