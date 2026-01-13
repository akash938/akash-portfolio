// "use client";

// import { cn } from "@/lib/utils";
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import type { ComponentType } from "react";

// type CardItem = {
//   quote: string;
//   name: string;
//   title: string;
//   icon: ComponentType<{ className?: string }>;
// };

// export const InfiniteMovingCards = ({
//   items,
//   direction = "left",
//   speed = "fast",
//   pauseOnHover = true,
//   className,
// }: {
//   items: CardItem[];
//   direction?: "left" | "right";
//   speed?: "fast" | "normal" | "slow";
//   pauseOnHover?: boolean;
//   className?: string;
// }) => {
//   const scrollerRef = useRef<HTMLUListElement>(null);
//   const tl = useRef<gsap.core.Tween | null>(null);

//   useEffect(() => {
//     if (!scrollerRef.current) return;

//     const duration = speed === "fast" ? 20 : speed === "normal" ? 40 : 80;
//     const totalWidth = scrollerRef.current.scrollWidth / 2;

//     tl.current = gsap.to(scrollerRef.current, {
//       x: direction === "left" ? -totalWidth : totalWidth,
//       duration,
//       ease: "none",
//       repeat: -1,
//     });

//     return () => {
//       tl.current?.kill();
//       tl.current = null;
//     };
//   }, [direction, speed, items]);

//   return (
//     <div className={cn("relative z-20 max-w-7xl overflow-hidden", className)}>
//       <ul
//         ref={scrollerRef}
//         className="flex w-max flex-nowrap py-4"
//         onMouseEnter={() => pauseOnHover && tl.current?.pause()}
//         onMouseLeave={() => pauseOnHover && tl.current?.resume()}
//       >
//         {[...items, ...items].map((item, idx) => {
//           const Icon = item.icon;

//           return (
//             <li
//               key={idx}
//               className="w-[200px] shrink-0 rounded-2xl py-6 flex justify-center"
//             >
//               <Icon className="h-16 w-16 text-gray-300" />
//             </li>
//           );
//         })}
//       </ul>
//     </div>
//   );
// };
