"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NoiseButtonSection from "@/components/NoiseButton";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: "01", slug: "visualforge", title: "VisualForge", subtitle: "Amritha", image: "/images/projectAmruthaAyurvedhaCover.png" },
  { id: "02", slug: "ecosphere", title: "EcoSphere", subtitle: "Bike Shop", image: "/images/BikeShopCover.png" },
  { id: "03", slug: "aeronode", title: "AeroNode", subtitle: "Giffy", image: "/images/GiffyCover.png" },
];

export default function ProjectPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return;

        const header = card.querySelector(".project-header");
        const title = card.querySelector(".project-title");
        const imageContainer = card.querySelector(".image-container");
        const image = card.querySelector(".project-image");

        
        // This timeline handles the card shrinking/darkening as the NEXT card slides over it.
        if (i < projects.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: card,
              start: "top top", // Starts shrinking when it's fully sticky at the top
              end: "bottom top", // Ends when the next card has fully covered it
              scrub: true,
            },
            // animate the inner container so the sticky wrapper stays pinned
            scale: 0.9,
            filter: "brightness(0.2)",
            opacity: 0.5,
            y: -20,
            borderRadius: "6rem",
            ease: "none",
          });
        }

      
        // This timeline handles how elements inside the card behave when it first appears.
        const entranceTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top bottom", 
            end: "top top",
            scrub: true,
          }
        });

        switch (i) {
          case 0:
            // First card zoom out on entry
            entranceTl.fromTo(image, { scale: 1.4 }, { scale: 1, ease: "none" });
            break;
          case 1:
            // Project 2 and Slide title and image parallax
            entranceTl.fromTo(title, { x: 150, opacity: 0 }, { x: 0, opacity: 1 }, 0);
            entranceTl.fromTo(image, { scale: 1.2, xPercent: 15 }, { scale: 1, xPercent: 0 }, 0);
            break;
          case 2:
            // Project 3 and Blur reveal and subtle lift
            entranceTl.fromTo(title, { filter: "blur(15px)", y: 50 }, { filter: "blur(0px)", y: 0 }, 0);
            break;
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-black w-full relative">
      {projects.map((project, i) => (
        <div
          key={project.id}
          ref={(el) => (cardsRef.current[i] = el)}
          className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden"
          style={{ zIndex: i + 1 }}
        >
          {/* Card Content Wrapper */}
          <div className="project-card-inner relative w-[95%] h-[90%] md:w-[92%] md:h-[85%] flex flex-col bg-[#050505] border border-white/10 rounded-[2.5rem] shadow-[0_-20px_60px_rgba(0,0,0,0.8)] overflow-hidden will-change-transform">
            
            {/* Project Header */}
            <div className="project-header p-8 md:p-16 flex justify-between items-start relative z-20">
              <div className="max-w-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-5xl md:text-7xl font-bold text-white tracking-tighter">
                    {project.id}
                  </span>
                  <div className="h-[1px] w-16 bg-white/20" />
                  <span className="text-neutral-500 uppercase tracking-[0.3em] text-[10px] md:text-xs">
                    Featured Project
                  </span>
                </div>

                <h2 className="project-title cursor-hover text-5xl md:text-8xl font-bold text-white tracking-tight leading-[0.9] mb-4">
                  {project.subtitle}
                </h2>
                <p className="text-neutral-400 text-lg uppercase tracking-widest font-medium">
                  {project.title}
                </p>
              </div>

              <div className="pt-4 cursor-hover">
                <Link href={`/projects/${project.slug}`}>
                  <NoiseButtonSection text="EXPLORE" />
                </Link>
              </div>
            </div>

            {/* Image Section */}
            <div className="relative flex-1 px-6 pb-6 md:px-16 md:pb-16">
              <div className="image-container relative w-full h-full rounded-[2rem] overflow-hidden bg-neutral-900 will-change-transform">
                <Image
                  src={project.image}
                  alt={project.subtitle}
                  fill
                  className="project-image object-cover"
                  priority={i === 0}
                  sizes="95vw"
                />
                {/* Overlay for better text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}