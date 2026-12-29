import Navbar from "../components/Navbar.jsx";
import HeroSection from "../components/HeroSection.jsx";
import ResearchSection from "../components/ResearchSection.jsx";
import AboutSection from "../components/AboutSection.jsx";
import ExperienceSection from "../components/ExperienceSection.jsx";
import ProjectsSection from "../components/ProjectsSection.jsx";
import TrainingSection from "../components/TrainingSection.jsx";
import AchievementsSection from "../components/AchievementsSection.jsx";
import SkillsSection from "../components/SkillsSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ResearchSection />
        <ExperienceSection />
        <ProjectsSection />
        <TrainingSection />
        <AchievementsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
