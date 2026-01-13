// import { InfiniteMovingCards } from "@/components/ui/InfiniteMovingCards";


// const cards = [
//   { quote: "This UI looks clean and smooth.", icon: "/logos/dart.svg", name: "Dart", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/typescript.svg", name: "Typescript", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/git.svg", name: "Git", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/react.svg", name: "React", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/flutter.svg", name: "Flutter", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/nextjs.svg", name: "Nextjs", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/materialui.svg", name: "Materialui", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/tailwindcss.svg", name: "Tailwindcss", title: "Frontend Developer" },
//   { quote: "This UI looks clean and smooth.", icon: "/logos/firebase.svg", name: "Firebase", title: "Frontend Developer" },
//   { quote: "GSAP animations feel premium.", icon: "/logos/cpp.svg", name: "C++", title: "UI Designer" },
//   { quote: "Next.js App Router is powerful.", icon: "/logos/java.svg", name: "Java", title: "Full Stack Developer" },
//   { quote: "Infinite scrolling done right.", icon: "/logos/javascript.svg", name: "Javascript", title: "Frontend Developer" },
// ];


// export default function InfinityCards() {
//   return (
//     <main className="relative w-full h-[125px] overflow-hidden flex items-center justify-center">
//       {/* Background Video */}
//       <video
//         autoPlay
//         muted
//         loop
//         playsInline
//         className="absolute inset-0 w-full h-full object-cover"
//       >
//         <source src="/videos/glitch.mp4" type="video/mp4" />
//       </video>

//       {/* Optional dark overlay */}
//       <div className="absolute inset-0 z-[1] bg-black/40" />

//       {/* Content */}
//       <div className="relative z-[2] w-full flex items-center justify-center">
//         <InfiniteMovingCards
//           items={cards}
//           direction="left"
//           speed="normal"
//           pauseOnHover
//         />
//       </div>
//     </main>
//   );
// }
