"use client";

// import InfinityCards from "@/components/InfinityMovingSkills";
import CometCardStories from "@/components/CometCardStories";

export default function HogueSection() {
  return (
    <section className="w-full bg-black py-16 md:py-24">
      
      {/* FULL WIDTH Infinite Moving Cards */}
      <div className="w-screen overflow-hidden">
        {/* <InfinityCards /> */}
      </div>

      {/* Constrained content */}
      <div className="max-w-7xl mx-auto flex flex-col gap-16 mt-16">
        <CometCardStories />
      </div>

    </section>
  );
}
