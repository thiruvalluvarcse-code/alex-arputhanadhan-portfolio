import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LoadingScreen } from './components/LoadingScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { PublicationsSection } from './components/PublicationsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { FdpSection } from './components/FdpSection';
import { InterestsSection } from './components/InterestsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#02040a] text-slate-100 selection:bg-sky-500/30 selection:text-sky-200">
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
        <CustomCursor />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <ProjectsSection />
          <ExperienceSection />
          <PublicationsSection />
          <AchievementsSection />
          <FdpSection />
          <InterestsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
