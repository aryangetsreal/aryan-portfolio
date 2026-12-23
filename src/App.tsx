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
        {/* Skip link for keyboard accessibility */}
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

          <GearSeparator
            fromSector="BAY // 00"
            toSector="BAY // 01"
            label="RIDER TELEMETRY"
          />

          <AboutSection />

          <GearSeparator
            fromSector="BAY // 01"
            toSector="BAY // 02"
            label="WORKSHOP ARSENAL"
          />

          <ArsenalSection />

          <GearSeparator
            fromSector="BAY // 02"
            toSector="BAY // 03"
            label="NINJA H2R DISASSEMBLY"
          />

          <MachineShowcase />

          <GearSeparator
            fromSector="BAY // 03"
            toSector="BAY // 04"
            label="TRACK SECTORS"
          />

          <MilestonesSection />

          <GearSeparator
            fromSector="BAY // 04"
            toSector="BAY // 05"
            label="ENGINEERING ETHOS"
          />

          <MindsetSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}

export default App;
