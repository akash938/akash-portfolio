"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const projectDetails = {
  "visualforge": {
    title: "VisualForge",
    subtitle: "Amritha Ayurveda",
    coverImage: "/images/projectAmruthaAyurvedhaCover.png",
    description: "Amritha is a holistic wellness platform designed to bridge traditional Ayurvedic practices with modern digital convenience. We focused on a serene UI to mirror the brand's calm philosophy.",
    screens: ["/images/amritha/amritha1.jpeg", "/images/amritha/amritha2.jpeg", "/images/amritha/amritha3.jpeg", "/images/amritha/amritha4.jpeg", "/images/amritha/amritha5.jpeg"]
  },
  "ecosphere": {
    title: "EcoSphere",
    subtitle: "Bike Shop",
    coverImage: "/images/BikeShopCover.png",
    description: "A high-performance e-commerce experience for urban cyclists. EcoSphere emphasizes sustainability through a fast, minimalist, and eco-conscious interface.",
    screens: ["/images/bikeshop/bike1.jpeg", "/images/bikeshop/bike2.jpeg", "/images/bikeshop/bike3.jpeg", "/images/bikeshop/bike4.jpeg", "/images/bikeshop/bike5.jpeg"]
  },
  "aeronode": {
    title: "AeroNode",
    subtitle: "Giffy",
    coverImage: "/images/GiffyCover.png",
    description: "Aeronode simplifies complex data visualization. Giffy provides a playful yet professional approach to sharing micro-interactions across teams.",
    screens: ["/images/g1.png", "/images/g2.png", "/images/g3.png", "/images/g4.png", "/images/g5.png"]
  }
};

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projectDetails[slug as keyof typeof projectDetails];
  const containerRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const ctx = gsap.context(() => {
      //initial load and animate Hero and Title
      const tl = gsap.timeline();
      
      tl.from(".hero-img", {
        scale: 1.2,
        duration: 1.5,
        ease: "power4.out"
      })
      .from(".main-title", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=1") // Starts slightly before image finishes
      .from(".sub-info", {
        x: -20,
        opacity: 0,
        duration: 0.8
      }, "-=0.5");

      //  Scroll Triggered
      gsap.from(".screen-card", {
        scrollTrigger: {
          trigger: ".screen-grid",
          start: "top 80%", // Starts when the top of the grid hits 80% of viewport
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15, // Delay between each phone
        ease: "power3.out",
      });

      // Description reveal
      gsap.from(".desc-text", {
        scrollTrigger: {
          trigger: ".desc-section",
          start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
      });

      // Subtitle effect while scrolling
      gsap.to(".hero-img", {
        scrollTrigger: {
          trigger: ".hero-container",
          start: "top top",
          end: "bottom top",
          scrub: true
        },
        yPercent: 20,
        ease: "none"
      });

    }, containerRef);

    return () => ctx.revert();
  }, [project]);

  if (!project) return <div className="h-screen bg-black text-white flex items-center justify-center font-bold">Project not found.</div>;

  return (
    <main ref={containerRef} className="bg-black min-h-screen text-white flex flex-col overflow-x-hidden">
      
      {/* Cover Image */}
      <section className="hero-container w-full h-[60vh] relative overflow-hidden">
        <div className="hero-img relative w-full h-full">
          <Image 
            src={project.coverImage} 
            alt={project.title} 
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60" />
        </div>
      </section>

      {/*  Subtitle */}
      <section className="px-8 md:px-20 py-12 md:py-20">
        <h1 className="main-title text-6xl md:text-[9rem] font-bold text-gray-300 cursor-hover tracking-tighter leading-none">
          {project.subtitle}
        </h1>
        <div className="sub-info flex items-center gap-4 mt-7">
          <div className="h-[1px] w-12 bg-neutral-700" />
          <p className="text-xl md:text-2xl text-neutral-500 uppercase tracking-[0.3em]">
            {project.title}
          </p>
        </div>
      </section>

      {/* Five Screen*/}
      <section className="screen-grid px-8 md:px-20 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
          {project.screens.map((src, index) => (
            <div 
              key={index} 
              className="screen-card relative aspect-[9/19] rounded-[2rem] overflow-hidden border border-white/10 bg-neutral-900"
              style={{ transition: 'transform 0.5s ease' }}
            >
              <Image 
                src={src} 
                alt={`Screen ${index + 1}`} 
                fill 
                className="object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Description */}
      <section className="desc-section px-8 md:px-20 py-24 md:py-32 max-w-6xl">
        <h3 className="text-neutral-600 uppercase tracking-widest text-xs font-bold mb-8 italic">
          — The Challenge
        </h3>
        <p className="desc-text text-2xl md:text-5xl font-light leading-snug text-neutral-200">
          {project.description}
        </p>
      </section>

      {/* Footer Section */}
      <footer className="p-20 flex justify-center border-t border-white/5">
        <Link href="projects" className="text-neutral-500 hover:text-white transition-colors uppercase tracking-widest text-[10px] group">
          <span className="inline-block transition-transform group-hover:-translate-x-2 mr-2">←</span> 
          Back to all projects
        </Link>
      </footer>
    </main>
  );
}