"use client";

import InfinityCards from "@/components/InfinityMovingSkills";
import CometCardStories from "@/components/CometCardStories";

export default function HogueSection() {
  return (
    <section className="w-full bg-black py-16 md:py-24">
      <div className="max-w-7xl mx-auto  flex flex-col gap-16">

        {/* Infinite moving cards */}
        <div className="w-full">
          <InfinityCards />
        </div>

        {/* Comet cards */}
        <div className="w-full">
          <CometCardStories />
        </div>

      </div>
    </section>
  );
}
