import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ScrollWheel } from './components/ScrollWheel';
import { MechanicalCursor } from './components/MechanicalCursor';
import { HeroSection } from './components/HeroSection';
import { GearSeparator } from './components/GearSeparator';
import { AboutSection } from './components/AboutSection';
import { ArsenalSection } from './components/ArsenalSection';
import { MachineShowcase } from './components/MachineShowcase';
import { MilestonesSection } from './components/MilestonesSection';
import { MindsetSection } from './components/MindsetSection';
import { ContactSection } from './components/ContactSection';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="garage-atmosphere relative min-h-screen bg-[#060807] text-[#E8EFEB]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#00C853] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#080A09]"
        >
          SKIP TO CONTENT
        </a>

        <MechanicalCursor />
        <Navbar />
        <ScrollWheel />

        <main id="main-content">
          <HeroSection />
          <GearSeparator />
          <AboutSection />
          <GearSeparator />
          <ArsenalSection />
          <GearSeparator />
          <MachineShowcase />
          <GearSeparator />
          <MilestonesSection />
          <GearSeparator />
          <MindsetSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}

export default App;
