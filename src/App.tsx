import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AcademySection } from './components/AcademySection';
import { AmbientControls } from './components/AmbientControls';
import { ChakraLoader } from './components/ChakraLoader';
import { ChakraSkillsSection } from './components/ChakraSkillsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SectionDivider } from './components/SectionDivider';
import { ShinobiJourneySection } from './components/ShinobiJourneySection';

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090C] text-[#F4F1EA]">
        {!introDone && <ChakraLoader onComplete={handleLoaderComplete} />}

        <Navbar />

        <main>
          <HeroSection />
          <SectionDivider kanji="忍" />
          <ShinobiJourneySection />
          <SectionDivider kanji="火" />
          <ChakraSkillsSection />
          <SectionDivider kanji="巻" />
          <ExperienceSection />
          <SectionDivider kanji="務" />
          <ProjectsSection />
          <SectionDivider kanji="校" />
          <AcademySection />
          <SectionDivider kanji="縁" />
          <ContactSection />
        </main>

        <Footer />
        <AmbientControls />
      </div>
    </MotionConfig>
  );
}
