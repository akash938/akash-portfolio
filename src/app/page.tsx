import "./globals.css";
import FloatingNavbar from "@/components/FloatingNavbar"; // Verify if this is in 'ui' or 'features'
import Home from "@/components/Features/Home"; 
// import HogueSection from "@/components/Features/HogueSection";
import AboutPage from "@/components/Features/AboutPage";
import ServicesPage from "@/components/Features/ServicesPage";
import ContactPage from "@/components/Features/ContactPage";
import ProjectPage from "@/components/Features/ProjectPage";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/Features/Navbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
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
        <ProjectPage />
      </section>

      <section id="contact">
        <ContactPage />
      </section>

      {children}
    </>
  );
}
