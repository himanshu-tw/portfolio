import { Navigation } from "./components/navigation";
import { HeroSection } from "./components/hero-section";
import { SkillsSection } from "./components/skills-section";
import { ProjectsSection } from "./components/projects-section";
import { ContactSection } from "./components/contact-section";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main id="home">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  );
}