export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  externalUrl?: string;
  coverImage: string;
  summary: string;
  description: string[];
  deliverables: string[];
  stack: string[];
  screens: string[];
  screenAspect?: "portrait" | "landscape";
}

export const PROFILE = {
  name: "Akash Nadukkandy",
  shortName: "AKASH",
  monogram: "A",
  role: "Software & Mobile Engineer",
  tagline: "Software & UI Engineer based in Dubai.",
  sinceTag: "delivering crafted digital products on MacBook",
  email: "akashnadukandy@gmail.com",
  phone: "+971 528909975",
  whatsapp: "https://wa.me/971528909975",
  location: "Dubai, UAE",
  address: "Dubai, United Arab Emirates",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/akashnadukkandy/" },
    { label: "GitHub", href: "https://github.com/akash938" },
    { label: "Instagram", href: "https://www.instagram.com/akx.hxo?igsh=MTYwdHcza3k5ZWE5MA==" },
    { label: "X", href: "https://x.com/akashbr17" },
  ],
};

export const MARQUEE_ROW_ONE = [
  "FLUTTER",
  "NEXT.JS 16",
  "REACT 19",
  "TYPESCRIPT",
  "DART",
  "APPLE HIG",
  "TAILWIND CSS",
  "FIREBASE",
  "FRAMER MOTION",
  "GSAP",
];

export const MARQUEE_ROW_TWO = [
  "BADREREG FASHION",
  "AMRITHA AYURVEDA",
  "ECOSPHERE BIKES",
  "GIFFY SERVICES",
  "KEYGLASS UI",
  "VISUALFORGE",
  "AERONODE",
  "MOBILE COMMERCE",
  "LIQUID GLASS UI",
];

export const STATS_DATA = [
  {
    value: 15,
    suffix: "+",
    label: "Production web & mobile builds shipped",
  },
  {
    value: 12,
    suffix: "+",
    label: "Core languages, frameworks & cloud tools",
  },
  {
    value: 99,
    suffix: "%",
    label: "Focus on 60fps motion & interface clarity",
  },
];

export const FUN_FACTS = [
  {
    tag: "01 / HARDWARE",
    title: "Built on a MacBook Air",
    detail: "Every Flutter iOS/Android build and Next.js deployment crafted from one sleek setup.",
  },
  {
    tag: "02 / REFLEX",
    title: "Cmd + S pressed compulsively",
    detail: "Even with IDE auto-save enabled — five taps in a row is pure developer peace.",
  },
  {
    tag: "03 / RITUAL",
    title: "Espresso + late-night flow",
    detail: "Deepest architecture breakthroughs happen after 11 PM with headphones on.",
  },
  {
    tag: "04 / OUTPUT",
    title: "Lines of code: ∞ & counting",
    detail: "Obsessed with deleting complexity until interfaces feel weightless and instant.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "01",
    slug: "visualforge",
    title: "Amritha Ayurveda",
    category: "Flutter App · Booking & PDF Engine",
    year: "2025",
    client: "Amritha Wellness Clinic",
    coverImage: "/images/amritha/cover.png",
    summary:
      "End-to-end wellness appointment system with automated PDF invoice synthesis and clinic operations.",
    description: [
      "Amritha is a comprehensive appointment-management application built for wellness centers and Ayurvedic clinics offering curated therapies, full-body treatments, and specialist consultations. Customers can browse treatments, choose preferred dates and time slots, and manage bookings effortlessly.",
      "On the administrative side, the platform streamlines customer records, treatment pricing, and payment workflows — eliminating manual coordination errors across clinic staff.",
      "Once an appointment is confirmed, Amritha automatically generates a clean, print-ready PDF invoice and receipt containing customer details, therapy breakdown, schedule, and payment summary.",
    ],
    deliverables: ["Mobile Architecture", "UI / UX Design", "PDF Invoice Engine", "Admin Workflow"],
    stack: ["Flutter", "Dart", "Firebase", "PDF Synthesis", "REST API"],
    screens: [
      "/images/amritha/amritha1.jpeg",
      "/images/amritha/amritha2.jpeg",
      "/images/amritha/amritha3.jpeg",
      "/images/amritha/amritha4.jpeg",
      "/images/amritha/amritha5.jpeg",
    ],
  },
  {
    id: "02",
    slug: "ecosphere",
    title: "EcoSphere Bikes",
    category: "Mobile Commerce · UI / UX & Flutter",
    year: "2025",
    client: "EcoSphere Urban Mobility",
    coverImage: "/images/bikeshop/cover.png",
    summary:
      "High-performance mobile bike storefront engineered from Figma into fluid 60fps Flutter interfaces.",
    description: [
      "EcoSphere is a modern bike commerce mobile application designed to deliver a tactile, high-contrast shopping experience for urban cyclists.",
      "Translated a multi-screen Figma design system into a production-ready Flutter codebase with modular architecture, interactive geometry/spec breakdowns, and smooth cart transitions.",
      "Optimized image caching, gesture navigation, and component reusability so browsing high-resolution bikes feels effortless on both iOS and Android.",
    ],
    deliverables: ["Figma to Flutter", "Design System", "E-Commerce Cart", "Motion Polish"],
    stack: ["Flutter", "Dart", "Clean Architecture", "Custom Animations"],
    screens: [
      "/images/bikeshop/bike1.jpeg",
      "/images/bikeshop/bike2.jpeg",
      "/images/bikeshop/bike3.jpeg",
      "/images/bikeshop/bike4.jpeg",
      "/images/bikeshop/bike5.jpeg",
    ],
  },
  {
    id: "03",
    slug: "aeronode",
    title: "Giffy Services",
    category: "On-Demand App · Subscriptions & Cart",
    year: "2025",
    client: "Giffy Home & Office Care",
    coverImage: "/images/giffy/cover.png",
    summary:
      "Instant and recurring subscription booking platform for home and office care services.",
    description: [
      "Giffy simplifies booking everyday home and workspace cleaning services through an approachable, ultra-clean mobile flow.",
      "Users can bundle multiple room services into a single cart, select one-time slots, or subscribe to automated monthly and annual care plans without repetitive manual re-booking.",
      "Designed to balance playful warmth with enterprise-grade reliability across scheduling, status tracking, and plan management.",
    ],
    deliverables: ["Subscription Flows", "Multi-Service Cart", "Mobile UI / UX", "State Management"],
    stack: ["Flutter", "Dart", "Firebase", "Subscription Logic"],
    screens: [
      "/images/giffy/giffy1.png",
      "/images/giffy/giffy2.png",
      "/images/giffy/giffy3.png",
      "/images/giffy/giffy4.png",
      "/images/giffy/giffy5.png",
      "/images/giffy/giffy6.png",
    ],
  },
  {
    id: "04",
    slug: "badrereg",
    title: "BADREREG",
    category: "UI / UX Design · Avant-Garde Fashion Commerce",
    year: "2026",
    client: "BADREREG × MONOLITH · Collection 001/SS24",
    coverImage: "/images/badrereg/cover.png",
    summary:
      "Brutalist luxury fast-fashion mobile commerce UI/UX exploring monochrome editorial typography, archival catalogs, and encrypted checkout flows.",
    description: [
      "BADREREG is a high-contrast mobile UI/UX concept for an avant-garde streetwear and luxury fashion house, built around a brutalist editorial grid and architectural monochrome photography.",
      "The experience opens with a distraction-free landing destination ('Architect of Chaos') that hides global navigation chrome to immerse visitors directly in the Collection 001/SS24 campaign before transitioning into the 'Form Follows Friction' scroll-reveal lookbook.",
      "Every commerce touchpoint — from the Essential Objects archive and Permanent Collection favorites to the structured 3-step Checkout Protocol (Shipping, Archival/Priority Logistics, Encrypted Payment) — was crafted with Swiss typographic discipline and tactile micro-hierarchy.",
    ],
    deliverables: [
      "UI / UX Design",
      "Editorial Art Direction",
      "Design System",
      "Mobile Commerce Flow",
    ],
    stack: ["Figma", "UI / UX", "Design Systems", "Editorial Grid", "Prototyping"],
    screens: [
      "/images/badrereg/landing.jpg",
      "/images/badrereg/editorial.jpg",
      "/images/badrereg/catalog.png",
      "/images/badrereg/favorites.png",
      "/images/badrereg/checkout.png",
    ],
  },
  {
    id: "05",
    slug: "keyglass",
    title: "KeyGlass",
    category: "Web App · Universal Keyboard & Hardware Diagnostics",
    year: "2026",
    client: "KeyGlass Pro · keyglass.vercel.app",
    externalUrl: "https://keyglass.vercel.app/",
    coverImage: "/images/keyglass/cover.png",
    summary:
      "100% client-side keyboard, mouse, and touchpad diagnostics web app with live NKRO rollover, <55ms switch chatter detection, and verified hardware certificates.",
    description: [
      "KeyGlass is a precision browser-based hardware tester built with Apple-inspired optical glass surfaces, letting users inspect 100% Full, 80% TKL, 75% Laptop, and 60% Mini keyboards with zero keylogging.",
      "Includes a dedicated Touchpad & 5-Button Mouse Tester (LMB, RMB, MMB, M4/M5 side switches, scroll, pinch, and polling rate) plus a KeyGlass Pro Diagnostics Lab that pinpoints phantom double-clicks (<55ms chatter) and exports SHA-256 PDF + QR warranty proof.",
      "Engineered on Next.js with instant key-lock capture, macOS/Windows legend switching, and universal device compatibility across laptop, custom mechanical, gaming, and Bluetooth peripherals.",
    ],
    deliverables: [
      "UI / UX & Liquid Glass System",
      "Real-Time Input Diagnostics",
      "Pro Lab & Pricing Flows",
      "Vercel Deployment",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    screenAspect: "landscape",
    screens: [
      "/images/keyglass/keyglass.jpg",
      "/images/keyglass/touchpad.jpg",
      "/images/keyglass/diagnostics.png",
      "/images/keyglass/compatibility.jpg",
      "/images/keyglass/plans.png",
    ],
  },
  {
    id: "06",
    slug: "pulse-api-suite",
    title: "SyncCore Portal",
    category: "Full-Stack Web · Dashboards & APIs",
    year: "2025",
    client: "Enterprise Operations",
    coverImage: "/images/pearl/hero-pearl.jpg",
    summary:
      "Real-time analytics portal, role-based authentication, and cloud API orchestration.",
    description: [
      "Full-stack operations dashboard combining clean tabular telemetry, role-gated workflows, and resilient REST/Firebase backend integrations.",
      "Designed for zero-clutter readability so operators can act on live business metrics immediately.",
    ],
    deliverables: ["Dashboard UX", "API Architecture", "Authentication", "Cloud Hosting"],
    stack: ["Next.js", "Node.js", "Firebase", "REST APIs", "Vercel"],
    screens: [
      "/images/amritha/amritha3.jpeg",
      "/images/giffy/giffy2.png",
      "/images/bikeshop/bike3.jpeg",
    ],
  },
];

export const ALL_APP_SCREENS = [
  { src: "/images/badrereg/landing.jpg", label: "BADREREG · Landing" },
  { src: "/images/keyglass/keyglass.jpg", label: "KeyGlass · Keyboard Tester" },
  { src: "/images/amritha/amritha1.jpeg", label: "Amritha · Home" },
  { src: "/images/bikeshop/bike1.jpeg", label: "EcoSphere · Store" },
  { src: "/images/keyglass/diagnostics.png", label: "KeyGlass · Pro Lab" },
  { src: "/images/badrereg/editorial.jpg", label: "BADREREG · Editorial" },
  { src: "/images/giffy/giffy1.png", label: "Giffy · Onboarding" },
  { src: "/images/keyglass/touchpad.jpg", label: "KeyGlass · Mouse & Pad" },
  { src: "/images/amritha/amritha2.jpeg", label: "Amritha · Booking" },
  { src: "/images/badrereg/catalog.png", label: "BADREREG · Archive" },
  { src: "/images/keyglass/compatibility.jpg", label: "KeyGlass · Devices" },
  { src: "/images/bikeshop/bike2.jpeg", label: "EcoSphere · Specs" },
  { src: "/images/giffy/giffy2.png", label: "Giffy · Services" },
  { src: "/images/keyglass/plans.png", label: "KeyGlass · Pro Plans" },
  { src: "/images/badrereg/favorites.png", label: "BADREREG · Favorites" },
  { src: "/images/amritha/amritha3.jpeg", label: "Amritha · Therapies" },
  { src: "/images/bikeshop/bike3.jpeg", label: "EcoSphere · Detail" },
  { src: "/images/badrereg/checkout.png", label: "BADREREG · Checkout" },
  { src: "/images/giffy/giffy3.png", label: "Giffy · Plans" },
];

export const TESTIMONIALS = [
  {
    name: "Amritha Clinic Team",
    role: "Operations · Amritha Ayurveda",
    quote:
      "Akash turned our entire appointment and invoicing workflow into a calm, effortless app. Automatic PDF receipts alone saved hours every single week.",
  },
  {
    name: "Product Design Lead",
    role: "UI / UX Collaborator · EcoSphere",
    quote:
      "Rarely do you see a developer match Figma spacing, typography, and micro-motion down to the last pixel. Every screen feels native and immediate.",
  },
  {
    name: "Operations Founder",
    role: "Service Platform · Giffy",
    quote:
      "From recurring subscription logic to multi-service cart flows, Akash delivered clean architecture that feels effortless for everyday customers.",
  },
  {
    name: "Frontend Engineering Peer",
    role: "Web & Motion Architecture",
    quote:
      "Combines strong systems thinking in TypeScript and Next.js with a visual designer's eye for lighting, contrast, and 60fps polish.",
  },
  {
    name: "Mobile Product Mentor",
    role: "Cross-Platform Engineering",
    quote:
      "Dependable, detail-obsessed, and fast. Akash bridges mobile Flutter craft and modern Apple-grade web interfaces seamlessly.",
  },
];

export const RESUME_EXPERIENCE = [
  {
    period: "2024 — PRESENT",
    role: "Software Engineer — Flutter, Web & UI/UX",
    company: "Independent & Product Engineering · Dubai, UAE",
    bullets: [
      "Architect, design, and deploy cross-platform iOS/Android applications in Flutter and high-performance web apps in Next.js 16 & React 19.",
      "Implement human-centered interfaces with fluid 60fps GSAP/Framer Motion choreography, responsive grids, and accessible component systems.",
      "Build secure RESTful backends, Firebase cloud workflows, automated PDF document pipelines, and zero-downtime Vercel deployments.",
    ],
  },
  {
    period: "FEATURED BUILD",
    role: "Lead Mobile Engineer — Amritha Ayurveda (VisualForge)",
    company: "Healthcare & Wellness Appointment Platform",
    bullets: [
      "Delivered end-to-end patient slot booking, clinic admin management, and instant formatted PDF invoice/receipt generation.",
    ],
  },
  {
    period: "FEATURED BUILD",
    role: "Mobile UI Engineer — EcoSphere & Giffy Platforms",
    company: "Mobile E-Commerce & Subscription Applications",
    bullets: [
      "Translated multi-screen Figma systems into production Flutter apps featuring custom spec sheets, multi-service carts, and recurring plans.",
    ],
  },
];

export const RESUME_SPECS = [
  {
    label: "Languages",
    values: ["Dart", "TypeScript", "JavaScript (ES6+)", "C++", "Java", "HTML5 / CSS3"],
  },
  {
    label: "Frameworks",
    values: ["Flutter", "React 19", "Next.js (App Router)", "Tailwind CSS", "Material UI"],
  },
  {
    label: "Motion & 3D Feel",
    values: ["Framer Motion", "GSAP & ScrollTrigger", "3D CSS Transforms", "Apple HIG"],
  },
  {
    label: "Cloud & Tooling",
    values: ["Firebase", "REST APIs", "Git & GitHub", "Vercel CI/CD", "Figma"],
  },
];
