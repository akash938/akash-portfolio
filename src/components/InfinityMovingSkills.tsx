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
  {
    quote: "This UI looks clean and smooth.",
    icon: DartIcon,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: Typescript,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: Git,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: React,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: Flutter,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: Nextjs,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: Materialui,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: Tailwindcss,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "This UI looks clean and smooth.",
    icon: Firebase,
    name: "Akash",
    title: "Frontend Developer",
  },
  {
    quote: "GSAP animations feel premium.",
    icon: C,
    name: "Akash",
    title: "UI Designer",
  },
  {
    quote: "Next.js App Router is powerful.",
    icon: Java,
    name: "Akash",
    title: "Full Stack Developer",
  },
  {
    quote: "Infinite scrolling done right.",
    icon: Javascript,
    name: "akash",
    title: "Frontend Developer ",
  },
];

export default function InfinityCards() {
  return (
    <main className="min-h-screen bg-black flex items-start justify-start p-10 mt-10">
      <InfiniteMovingCards
        items={cards}
        direction="left"
        speed="normal"
        pauseOnHover
      />
    </main>
  );
}
