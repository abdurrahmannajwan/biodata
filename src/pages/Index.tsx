import ForestBackground from "@/components/ForestBackground";
import FallingLeaves from "@/components/FallingLeaves";
import AmbientParticles from "@/components/AmbientParticles";
import InteractiveBamboo from "@/components/InteractiveBamboo";
import BambooCurtain from "@/components/BambooCurtain";
import AmbientSound from "@/components/AmbientSound";
import NeuralRoots from "@/components/NeuralRoots";
import MouseLeaves from "@/components/MouseLeaves";
import CinematicScroll from "@/components/CinematicScroll";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import { Leaf } from "lucide-react";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ForestBackground />
      <NeuralRoots />
      <FallingLeaves />
      <AmbientParticles />
      <MouseLeaves />
      <CinematicScroll />
      <InteractiveBamboo />
      <BambooCurtain />
      <AmbientSound />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <footer className="relative z-10 border-t border-border py-8 text-center">
        <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
          <Leaf className="w-4 h-4 text-emerald" />
          <span>© 2026 Abdurrahman. Built with passion for AI & Nature.</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
