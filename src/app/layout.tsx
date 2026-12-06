import type { Metadata } from "next";
import "./globals.css";
import PearlCursor from "@/components/pearl/PearlCursor";
import PearlNavbar from "@/components/pearl/PearlNavbar";
import PearlFooter from "@/components/pearl/PearlFooter";

export const metadata: Metadata = {
  title: "Akash Nadukkandy — Software & Mobile Engineer",
  description:
    "Software & Mobile Engineer crafting high-contrast web platforms, Flutter apps, and Apple-grade interfaces.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:ital,wght@0,300..800;1,300..800&display=swap"
        />
      </head>
      <body className="bg-black text-[#f5f5f7] antialiased selection:bg-[#1d4dff] selection:text-white">
        <PearlCursor />
        <PearlNavbar />
        {children}
        <PearlFooter />
      </body>
    </html>
  );
}
