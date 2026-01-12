"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EncryptedText } from "@/components/ui/EncryptedText";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      gsap.utils.toArray(".service-item").forEach((item: any) => {
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: 80,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true, 
            },
          }
        );
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      gsap.utils.toArray(".service-divider").forEach((line: any) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left",
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-[#f7f7f7] text-black px-8 md:px-20 py-10"
    >
      {/* Title */}
      <div className="mb-20">
        <h1 className="cursor-hover text-[64px] md:text-[96px] font-extrabold tracking-tight text-center">
          SERVICES
        </h1>
      </div>

      <section className="space-y-14 max-w-5xl mx-auto mb-5">
        <Service
          number="01"
          title="Website Development"
          description="Design and development of responsive websites focused on performance, accessibility, and modern UI."
        />
        <Divider />

        <Service
          number="02"
          title="Web Application Development"
          description="Custom web applications including dashboards, portals, and scalable business platforms."
        />
        <Divider />

        <Service
          number="03"
          title="Mobile App Development"
          description="Cross-platform and native mobile applications for Android and iOS."
        />
        <Divider />

        <Service
          number="04"
          title="UI / UX Implementation"
          description="Pixel-perfect conversion of designs into clean, usable, and intuitive interfaces."
        />
        <Divider />

        <Service
          number="05"
          title="Backend & API Development"
          description="Secure backend systems, APIs, databases, and authentication services."
        />
        <Divider />

        <Service
          number="06"
          title="Maintenance & Support"
          description="Ongoing updates, bug fixes, performance improvements, and feature enhancements."
        />
        <Divider />

        <Service
          number="07"
          title="Deployment & Hosting"
          description="Production deployment, server setup, cloud hosting, and app store publishing."
        />
      </section>
    </main>
  );
}

function Service({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="grid grid-cols-[60px_1fr] gap-10 items-start service-item opacity-0">
      <span className="text-7xl font-extrabold text-black">
        {number}
      </span>

      <div>
        <h3 className="text-2xl font-semibold mb-3">{title}</h3>

        <EncryptedText
          text={description}
          className="text-xl text-gray-600 tracking-widest matrix-text mb-3 block"
          encryptedClassName="matrix-text-scramble"
          revealedClassName="matrix-text"
          revealDelayMs={6}
          flipDelayMs={16}
        />
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="h-[1px] w-full bg-gray-300 scale-x-0 service-divider" />
  );
}
