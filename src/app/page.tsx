import "./globals.css";
import FloatingNavbar from "@/components/FloatingNavbar";
import Home from "@/components/features/Home";
import HogueSection from "@/components/features/HogueSection";
import AboutPage from "@/components/features/AboutPage";
import ServicesPage from "@/components/features/ServicesPage";
import ContactPage from "@/components/features/ContactPage";
import ProjectStack from "@/components/features/ProjectPage";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/features/Navbar";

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
        <div className="top-0 left-0 w-full z-[9999] flex justify-center">
          <Navbar />
        </div>
        <div className="fixed top-0 left-0 w-full flex justify-center z-10">
          <FloatingNavbar />
        </div>
        <section id="home">
          <Home />
        </section>

        {/* <HogueSection /> */}
        <section id="about">
          <AboutPage />
        </section>

        <section id="services">
          <ServicesPage />
        </section>

        <section id="projects">
          <ProjectStack />
        </section>

        <section id="contact">
          <ContactPage />
        </section>
        
        {children}
      </body>
    </html>
  );
}
