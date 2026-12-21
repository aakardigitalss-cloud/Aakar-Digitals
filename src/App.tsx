import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBands } from './components/TrustBands';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { WorkSection } from './components/WorkSection';
import { TechnologySection } from './components/TechnologySection';
import { QualitySection } from './components/QualitySection';
import { LaunchSupportSection } from './components/LaunchSupportSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { MissionVisionSection } from './components/MissionVisionSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { QuickQuoteModal } from './components/QuickQuoteModal';
import { LegalModal } from './components/LegalModal';
import { GlobalMagneticButtons } from './components/ui/MotionPrimitives';
import { ProjectItem } from './types';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [modalOrigin, setModalOrigin] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const capturePointer = (e: PointerEvent) => {
      setModalOrigin({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('pointerdown', capturePointer, { capture: true, passive: true });
    return () => window.removeEventListener('pointerdown', capturePointer, { capture: true });
  }, []);

  const handleOpenQuote = (topic = 'Website Design & Development') => {
    setSelectedTopic(topic);
    setIsQuoteModalOpen(true);
  };

  const handleSelectIndustry = (industryName: string) => {
    handleOpenQuote(`${industryName} Website Build`);
  };

  return (
    <MotionConfig reducedMotion="user">
    <GlobalMagneticButtons />
    <div className="relative min-h-screen text-[#17111f] overflow-x-clip">
      {/* Accessible Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* LeadBricks Ambient Animated Background with Drifting Orbs & Masked Grid */}
      <div className="ambient" aria-hidden="true">
        <div className="ambient__orb ambient__orb--purple" />
        <div className="ambient__orb ambient__orb--cyan" />
        <div className="ambient__orb ambient__orb--pink" />
        <div className="ambient__orb ambient__orb--yellow" />
        <div className="ambient__grid" />
      </div>

      {/* Floating Glass Navbar */}
      <Navbar onOpenQuoteModal={() => handleOpenQuote('General Inquiry')} />

      {/* Main Content */}
      <main id="main-content">
        {/* 01. Bento Grid Hero Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuote('New Project Consultation')} />

        {/* 02. Iconic Double-Angled Crossing Marquee Ribbons */}
        <TrustBands />

        {/* 03. About Aakar Digital Bento Grid */}
        <AboutSection onOpenQuoteModal={() => handleOpenQuote('About Consultation')} />

        {/* 04. 12-Column Services Bento Grid */}
        <ServicesSection onSelectService={(service) => handleOpenQuote(`Service: ${service}`)} />

        {/* 05. Transparent Pricing Packages with Filter Tabs */}
        <PricingSection onSelectTier={(tier) => handleOpenQuote(`Pricing Tier: ${tier}`)} />

        {/* 06. 10-Step Disciplined Process Stepper */}
        <ProcessSection />

        {/* 07. Why Choose Us Tinted Bento Cards */}
        <WhyChooseUsSection onOpenQuoteModal={() => handleOpenQuote('Aakar Discovery Session')} />

        {/* 09. Domain Specialization / Industries We Serve */}
        <ExpertiseSection onSelectIndustry={handleSelectIndustry} />

        {/* 10. Selected Portfolio & Concept Demos Bento */}
        <WorkSection
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenQuoteModal={() => handleOpenQuote('Portfolio Inspired Website')}
        />

        {/* 11. Modern Technical Stack Grid */}
        <TechnologySection />

        {/* 13. Quality & Rigorous Testing Standard */}
        <QualitySection />

        {/* 14. Website Launch Stages & Ongoing Care */}
        <LaunchSupportSection />

        {/* 15. Verified Client Feedback */}
        <TestimonialsSection />

        {/* 16. Mission & Long-Term Vision */}
        <MissionVisionSection />

        {/* 17. Frequently Asked Questions Accordion */}
        <FaqSection onOpenQuoteModal={() => handleOpenQuote('FAQ Clarification')} />

        {/* 18. Split Contact & Project Inquiry Bento */}
        <ContactSection />
      </main>

      {/* 20. LeadBricks Night Footer Panel */}
      <Footer
        onOpenPrivacyModal={() => setLegalModalType('privacy')}
        onOpenTermsModal={() => setLegalModalType('terms')}
      />

      {/* Floating WhatsApp Action Pill with Live Pulse */}
      <WhatsAppButton />

      {/* Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenQuoteWithProject={(pName) => handleOpenQuote(`Inquiry regarding ${pName}`)}
        origin={modalOrigin}
      />

      {/* Quick Discovery / Quote Modal */}
      <QuickQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        preselectedTopic={selectedTopic}
        origin={modalOrigin}
      />

      {/* Legal & Compliance Modal */}
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </div>
    </MotionConfig>
  );
}
