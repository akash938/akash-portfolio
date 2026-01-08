import { InfiniteMovingCards } from "@/components/ui/InfiniteMovingCards";
import DartIcon from "@/assets/logos/dart.svg";
import C from "@/assets/logos/c++.svg";
import Java from "@/assets/logos/java.svg";
import Javascript from "@/assets/logos/javascript.svg";
import Typescript from "@/assets/logos/typescript.svg";
import Git from "@/assets/logos/git.svg";
import React from "@/assets/logos/react.svg";
import Flutter from "@/assets/logos/flutter.svg";
import Nextjs from "@/assets/logos/nextjs.svg";
import Firebase from "@/assets/logos/firebase.svg";
import Materialui from "@/assets/logos/materialui.svg";
import Tailwindcss from "@/assets/logos/tailwindcss.svg";

const cards = [
  { quote: "This UI looks clean and smooth.", icon: DartIcon, name: "Dart", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: Typescript, name: "Typescript", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: Git, name: "Git", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: React, name: "React", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: Flutter, name: "Flutter", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: Nextjs, name: "Nextjs", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: Materialui, name: "Materialui", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: Tailwindcss, name: "Tailwindcss", title: "Frontend Developer" },
  { quote: "This UI looks clean and smooth.", icon: Firebase, name: "Firebase", title: "Frontend Developer" },
  { quote: "GSAP animations feel premium.", icon: C, name: "C", title: "UI Designer" },
  { quote: "Next.js App Router is powerful.", icon: Java, name: "Java", title: "Full Stack Developer" },
  { quote: "Infinite scrolling done right.", icon: Javascript, name: "Javascript", title: "Frontend Developer" },
];

export default function InfinityCards() {
  return (
    <main className="relative w-full h-[125px] overflow-hidden flex items-center justify-center">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/glitch.mp4" type="video/mp4" />
      </video>

      {/* Optional dark overlay */}
      <div className="absolute inset-0 z-[1] bg-black/40" />

      {/* Content */}
      <div className="relative z-[2] w-full flex items-center justify-center">
        <InfiniteMovingCards
          items={cards}
          direction="left"
          speed="normal"
          pauseOnHover
        />
      </div>
    </main>
  );
}
