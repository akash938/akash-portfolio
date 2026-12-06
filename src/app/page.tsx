"use client";

import React, { useState } from "react";
import PearlPreloader from "@/components/pearl/PearlPreloader";
import PearlHeroStage from "@/components/pearl/PearlHeroStage";
import PearlIntroAndMonogram from "@/components/pearl/PearlIntroAndMonogram";
import PearlStatsAndFacts from "@/components/pearl/PearlStatsAndFacts";
import PearlProjectsShowcase from "@/components/pearl/PearlProjectsShowcase";
import PearlScreenCylinderStage from "@/components/pearl/PearlScreenCylinderStage";
import PearlAppleResume from "@/components/pearl/PearlAppleResume";
import PearlTestimonialsAndReels from "@/components/pearl/PearlTestimonialsAndReels";

export default function HomePage() {
  const [ready, setReady] = useState(false);

  return (
    <main className="min-h-screen w-full bg-black text-[#f5f5f7]">
      <PearlPreloader onComplete={() => setReady(true)} />
      <PearlHeroStage ready={ready} />
      <PearlIntroAndMonogram />
      <PearlStatsAndFacts />
      <PearlProjectsShowcase />
      <PearlScreenCylinderStage />
      <PearlAppleResume />
      <PearlTestimonialsAndReels />
    </main>
  );
}
