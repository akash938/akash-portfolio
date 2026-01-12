"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EncryptedText } from "@/components/ui/EncryptedText";

gsap.registerPlugin(ScrollTrigger);
const projectDetails = {
  visualforge: {
    title: "VisualForge",
    subtitle: "Amritha Ayurveda",
    coverImage: "/images/projectAmruthaAyurvedhaCover.png",
    description: `Amritha is a comprehensive appointment-management application built for wellness centers and massage clinics offering services such as head massage, full-body massage, and various Ayurvedic therapies. The app provides a smooth and intuitive booking experience, allowing users to browse available treatments, select preferred dates and time slots, and securely register or log in to manage their appointments.
On the administrative side, the application efficiently handles customer records, treatment details, pricing, and payment methods, reducing manual effort and operational errors. Each appointment is automatically tracked and organized within the system, ensuring clarity for both staff and clients.
A key feature of the app is its automatic PDF generation. Once an appointment is confirmed, the app instantly creates a professionally formatted PDF invoice or receipt containing customer information, treatment details, date, time, and payment summary. This ensures accurate documentation, easy sharing, and a seamless end-to-end workflow.
Designed with a calm and elegant user interface inspired by holistic wellness principles, Amritha bridges traditional Ayurvedic practices with modern digital convenience, delivering an efficient, reliable, and premium experience for both users and service providers.`,
    screens: [
      "/images/amritha/amritha1.jpeg",
      "/images/amritha/amritha2.jpeg",
      "/images/amritha/amritha3.jpeg",
      "/images/amritha/amritha4.jpeg",
      "/images/amritha/amritha5.jpeg",
    ],
  },
  ecosphere: {
    title: "EcoSphere",
    subtitle: "Bike Shop",
    coverImage: "/images/BikeShopCover.png",
    description:
      "EcoSphere is a modern bike shop mobile application designed to deliver a high-performance e-commerce experience for urban cyclists. The app focuses on clean visuals, smooth interactions, and an eco-conscious design language inspired by real-world product platforms.This project was built as a personal self-learning initiative to deepen my Flutter expertise. I translated a complete Figma design into a production-ready mobile app, ensuring pixel-perfect UI, scalable architecture, and maintainable code.The application features intuitive product browsing, detailed bike pages, specifications, and a seamless shopping flow — all wrapped in a fast, minimalist interface optimized for mobile devices.",
    screens: [
      "/images/bikeshop/bike1.jpeg",
      "/images/bikeshop/bike2.jpeg",
      "/images/bikeshop/bike3.jpeg",
      "/images/bikeshop/bike4.jpeg",
      "/images/bikeshop/bike5.jpeg",
    ],
  },
  aeronode: {
    title: "AeroNode",
    subtitle: "Giffy",
    coverImage: "/images/GiffyCover.png",
    description: `Giffy is a service-booking application designed to simplify home and office cleaning services such as room cleaning, sweeping, mopping, dusting, and wiping. The app allows users to browse available services, select instant or scheduled bookings, and choose flexible subscription plans including monthly and yearly options based on their needs.\n\n
    Users can easily customize their service requirements, add multiple services to a cart, and manage bookings through a smooth and intuitive interface. The platform supports recurring service scheduling, making it ideal for users who require regular cleaning without repeated manual bookings.\n\n
    With a friendly and playful user interface combined with a professional service flow, Giffy delivers a reliable, convenient, and time-saving experience, bridging everyday cleaning needs with modern digital convenience.\n\n
    `,
    screens: [
      "/images/giffy/giffy1.png",
      "/images/giffy/giffy2.png",
      "/images/giffy/giffy3.png",
      "/images/giffy/giffy4.png",
      "/images/giffy/giffy6.png",
    ],
  },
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
        ease: "power4.out",
      })
        .from(
          ".main-title",
          {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          },
          "-=1"
        ) // Starts slightly before image finishes
        .from(
          ".sub-info",
          {
            x: -20,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5"
        );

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
        ease: "power2.out",
      });

      // Subtitle effect while scrolling
      gsap.to(".hero-img", {
        scrollTrigger: {
          trigger: ".hero-container",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        yPercent: 20,
        ease: "none",
      });
    }, containerRef);

    return () => ctx.revert();
  }, [project]);

  if (!project)
    return (
      <div className="h-screen bg-black text-white flex items-center justify-center font-bold">
        Project not found.
      </div>
    );

  return (
    <main
      ref={containerRef}
      className="bg-black min-h-screen text-white flex flex-col overflow-x-hidden"
    >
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
      <section className="px-8 md:px-20 py-8 md:py-15">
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
      <section className="screen-grid px-8 md:px-20 py-5">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
          {project.screens.map((src, index) => (
            <div
              key={index}
              className="screen-card relative aspect-[9/19] rounded-[2rem] overflow-hidden border border-white/10 bg-neutral-900"
              style={{ transition: "transform 0.5s ease" }}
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
      <section className="desc-section px-8 md:px-20 py-24 md:py-32 max-w-8xl text-start space-y-6">
        {project.description.split("\n\n").map((para, index) => (
          <EncryptedText
            key={index}
            text={para}
            className="cursor-hover text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed"
            encryptedClassName="matrix-text-scramble"
            revealedClassName="matrix-text"
            revealDelayMs={10}
            flipDelayMs={20}
          />
        ))}
      </section>

      {/* Footer Section */}
      <footer className="px-6 py-12 sm:px-10 md:px-16 lg:px-20 flex justify-center border-t border-white/5">
        <Link
          href="/"
          className="
      group
      flex items-center
      text-gray-400 hover:text-white
      transition-colors
      uppercase tracking-widest
      text-sm sm:text-base md:text-xl lg:text-2xl py-7 cursor-hover
    "
        >
          <span className="inline-block transition-transform group-hover:-translate-x-2 mr-2">
            ←
          </span>
          Back to all projects
        </Link>
      </footer>
    </main>
  );
}
