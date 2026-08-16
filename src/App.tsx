import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { HowItWorksWorkflow } from './components/HowItWorksWorkflow';
import { ExperienceSection } from './components/ExperienceSection';
import { ResearchSection } from './components/ResearchSection';
import { RecognitionSection } from './components/RecognitionSection';
import { MotherOrgSection } from './components/MotherOrgSection';
import { GlobalVisionSection } from './components/GlobalVisionSection';
import { PartnershipSection } from './components/PartnershipSection';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { DisclaimerBanner } from './components/DisclaimerBanner';
import { Footer } from './components/Footer';
import { PartnerModal } from './components/PartnerModal';
import { AppSimulator } from './components/AppSimulator';
import { X, Sparkles, Smartphone } from 'lucide-react';

export default function App() {
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [partnerDefaultTrack, setPartnerDefaultTrack] = useState<string>('clinicians');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleOpenPartnerModal = (trackId = 'clinicians') => {
    setPartnerDefaultTrack(trackId);
    setIsPartnerModalOpen(true);
  };

  const handleOpenDemoModal = () => {
    // Smooth scroll to the experience section or open dedicated modal
    const expEl = document.getElementById('experience');
    if (expEl) {
      expEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsDemoModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Navigation */}
      <Navbar
        onOpenDemo={handleOpenDemoModal}
        onOpenPartnerModal={() => handleOpenPartnerModal('clinicians')}
      />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection onOpenDemo={handleOpenDemoModal} />

        {/* 2. The Problem Section */}
        <ProblemSection />

        {/* 3. The Solution (5-Stage Journey) */}
        <SolutionSection />

        {/* 4. How eMuN Works (Architecture Pipeline) */}
        <HowItWorksWorkflow />

        {/* 5. The eMuN Experience (Live Simulator & Mockups) */}
        <ExperienceSection />

        {/* 6. Research & Development (Mulago Pilot, MIIC, GGNET) */}
        <ResearchSection />

        {/* 7. Recognition (Afriinnovate $2.5k Award) */}
        <RecognitionSection />

        {/* 8. Mother Organization (Malaika Children Initiative Lineage) */}
        <MotherOrgSection />

        {/* 9. Global Vision ("Born in Uganda. Built for the world.") */}
        <GlobalVisionSection />

        {/* 10. Partnership Section */}
        <PartnershipSection onSelectTrack={(track) => handleOpenPartnerModal(track)} />

        {/* FAQ Section */}
        <FAQSection />

        {/* 11. Final Call To Action */}
        <FinalCTA
          onOpenDemo={handleOpenDemoModal}
          onOpenPartnerModal={() => handleOpenPartnerModal('clinicians')}
        />
      </main>

      {/* Medical & Regulatory Disclaimer Banner */}
      <DisclaimerBanner />

      {/* Footer */}
      <Footer
        onOpenDemo={handleOpenDemoModal}
        onOpenPartnerModal={() => handleOpenPartnerModal('clinicians')}
      />

      {/* Interactive Partner Inquiry Modal */}
      <PartnerModal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
        defaultTrack={partnerDefaultTrack}
      />

      {/* Dedicated App Simulator Modal (Optional Overlay) */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative max-w-lg w-full">
            <button
              onClick={() => setIsDemoModalOpen(false)}
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white bg-slate-800/80 rounded-full"
              aria-label="Close demo"
            >
              <X className="w-6 h-6" />
            </button>
            <AppSimulator />
          </div>
        </div>
      )}
    </div>
  );
}
