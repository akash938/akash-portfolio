import "./globals.css";
import Navbar from "@/components/Navbar";
import Home from "@/components/Home";
import HogueSection from "@/components/HogueSection";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className=" bg-black">
        {/* Navbar */}
        <div className="fixed top-0 left-0 w-full flex justify-center z-10">
          <Navbar />
        </div>
        <Home />
        <HogueSection /> 
        
        {children}
      </body>
    </html>
  );
}
