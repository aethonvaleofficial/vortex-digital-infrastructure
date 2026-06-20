import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import EntryGateway from './components/EntryGateway';
import BootSequence from './components/BootSequence';
import CosmicBackground from './components/CosmicBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemCards from './components/ProblemCards';
import ServiceOverview from './components/ServiceOverview';
import ProcessPipeline from './components/ProcessPipeline';
import Pricing from './components/Pricing';
import MissionLog from './components/MissionLog';
import WhyVortex from './components/WhyVortex';
import FAQ from './components/FAQ';
import TransmissionConsole from './components/TransmissionConsole';
import VortexFooter from './components/VortexFooter';

type AppStage = 'entry' | 'booting' | 'site';

export default function App() {
  const [stage, setStage] = useState<AppStage>('entry');
  const [selectedService, setSelectedService] = useState('');
  const [serviceBrief, setServiceBrief] = useState('');

  const handleServiceSelect = useCallback((serviceId: string, brief: string) => {
    setSelectedService(serviceId);
    setServiceBrief(brief);
  }, []);

  const handleEntered = useCallback(() => {
    setStage('booting');
  }, []);

  const handleBootComplete = useCallback(() => {
    setStage('site');
  }, []);

  const scrollToForm = () => {
    document.getElementById('project-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#hero"
        style={{
          position: 'absolute',
          top: -40,
          left: 0,
          background: '#00E5FF',
          color: '#050509',
          padding: '8px 16px',
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          fontWeight: 600,
          zIndex: 10000,
          transition: 'top 0.2s ease',
          textDecoration: 'none',
        }}
        onFocus={(e) => { e.currentTarget.style.top = '0'; }}
        onBlur={(e) => { e.currentTarget.style.top = '-40px'; }}
      >
        Skip to main content
      </a>

      {/* Entry Gateway */}
      <AnimatePresence>
        {stage === 'entry' && (
          <EntryGateway onEnter={handleEntered} />
        )}
      </AnimatePresence>

      {/* Boot Sequence */}
      <AnimatePresence>
        {stage === 'booting' && (
          <BootSequence onComplete={handleBootComplete} />
        )}
      </AnimatePresence>

      {/* Main Site */}
      {stage === 'site' && (
        <main id="hero" style={{ background: '#050509', minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}>
          {/* Global cosmic background - behind everything */}
          <CosmicBackground />

          {/* Content layer */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Navbar />

            {/* 1. Hero / VORTEX Command Center */}
            <Hero
              onScrollToServices={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              onScrollToForm={scrollToForm}
            />

            {/* 2. Pain Points / Problem Cards */}
            <ProblemCards />

            {/* 3. Service Overview Cards (with workspace modals) */}
            <ServiceOverview onSelectService={handleServiceSelect} />

            {/* 4. Process / How It Works */}
            <ProcessPipeline />

            {/* 6. Pricing */}
            <Pricing onSelectService={handleServiceSelect} />

            {/* 7. Portfolio / Mission Log */}
            <MissionLog />

            {/* 8. About / Why VORTEX */}
            <WhyVortex />

            {/* 9. FAQ */}
            <FAQ />

            {/* 10. Contact / Project Intake */}
            <TransmissionConsole
              preSelectedService={selectedService}
              preFilledBrief={serviceBrief}
            />

            {/* 11. Footer */}
            <VortexFooter />
          </div>
        </main>
      )}
    </>
  );
}
