"use client";
import { CometCard } from "@/components/ui/CometCard";
import { motion } from "framer-motion";

const cometStories = [
  {
    title: "#Story 1",
    description: "A futuristic interactive card with comet energy",
    image: "images/butterflies.jpeg",
    hoveredImage: "images/download2.jpeg",
    
  },
  {
    title: "#Story 2",
    description: "Smooth 3D hover animations with cosmic glow",
    image: "images/butterflies.jpeg",
    hoveredImage: "images/download2.jpeg",
    
  },
  {
    title: "#Story 3",
    description: "Reusable UI components for modern web apps",
    image: "images/butterflies.jpeg",
    hoveredImage: "images/download2.jpeg",
    
  },
  {
    title: "#Story 4",
    description: "Magnetic hover and depth-based interactions",
    image: "images/butterflies.jpeg",
    hoveredImage: "images/download2.jpeg",
    
  },
];

export default function CometCardStories() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mx-auto w-fit">
      {cometStories.map((story, index) => (
        <CometCard key={index} width={280} height={380}>
          <div className="flex flex-col h-full justify-between">
            {/* Main Image */}
            <div className="relative h-80 w-full overflow-hidden rounded-xl">
              {/* Default image */}
              {/* <motion.img
                src={story.image}
                alt="default"
                className="absolute bg-black inset-0 h-full w-full object-cover"
                initial={{ opacity: 1, scale: 1 }}
                whileHover={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              /> */}

              {/* Hover image */}
              <motion.img
                src={story.hoveredImage}
                alt="hover"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.05 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
              
            </div>

            {/* Text Section */}
            <div className="mt-4 flex flex-col gap-1">
              <span className="text-lg font-semibold text-white matrix-text">
                {story.title}
              </span>
              
            </div>
          </div>
        </CometCard>
      ))}
    </div>
  );
}
