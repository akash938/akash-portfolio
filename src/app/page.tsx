import "./globals.css";
import FloatingNavbar from "@/components/FloatingNavbar";
import Home from "@/components/features/Home";
import HogueSection from "@/components/features/HogueSection";
import AboutPage from "@/components/features/AboutPage";
import ServicesPage from "@/components/features/ServicesPage";
import ContactPage from "@/components/features/ContactPage";
import CustomCursor from "@/components/ui/CustomCursor";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className=" bg-black">
        {/* Navbar */}
         <CustomCursor />
        <div className="fixed top-0 left-0 w-full flex justify-center z-10">
          <FloatingNavbar />
        </div>
        <Home />
        <HogueSection /> 
        <AboutPage />
        <ServicesPage />
        <ContactPage/>
        
        {children}
      </body>
    </html>
  );
}
