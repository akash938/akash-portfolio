"use client";

import { FloatingNav } from "@/components/ui/FloatingNav";

export default function FloatingNavbar() {
  const navItems = [
    { name: "Home", link: "home" },
    { name: "About", link: "about" },
    { name: "Resume", link: "resume" },
    { name: "Projects", link: "projects" },
    { name: "Contact", link: "contact" },
  ];

  return <FloatingNav navItems={navItems} />;
}
