import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { AiDevelopmentSection } from './components/AiDevelopmentSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { WorkSection } from './components/WorkSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { TechnologySection } from './components/TechnologySection';
import { QualitySection } from './components/QualitySection';
import { LaunchSupportSection } from './components/LaunchSupportSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { MissionVisionSection } from './components/MissionVisionSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { QuickQuoteModal } from './components/QuickQuoteModal';
import { LegalModal } from './components/LegalModal';
import { ProjectItem } from './types';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);

  const handleOpenQuote = (topic = 'Website Design & Development') => {
    setSelectedTopic(topic);
    setIsQuoteModalOpen(true);
  };

  const handleSelectIndustry = (industryName: string) => {
    handleOpenQuote(`${industryName} Website`);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#111111] antialiased selection:bg-[#FF5A1F]/20 selection:text-[#FF5A1F]">
      {/* Top Sticky Navigation Bar */}
      <Navbar onOpenQuoteModal={() => handleOpenQuote('General Inquiry')} />

      <main>
        {/* 01. Hero Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuote('New Project Consultation')} />

        {/* 02. About Section */}
        <AboutSection onOpenQuoteModal={() => handleOpenQuote('About Consultation')} />

        {/* 03. Services Section */}
        <ServicesSection onSelectService={(service) => handleOpenQuote(`Service: ${service}`)} />

        {/* 04. Pricing Section */}
        <PricingSection onSelectTier={(tier) => handleOpenQuote(`Pricing Tier: ${tier}`)} />

        {/* 05. 10-Step Process Section */}
        <ProcessSection />

        {/* 06. Why Choose Aakar Digital Section */}
        <WhyChooseUsSection onOpenQuoteModal={() => handleOpenQuote('Aakar Discovery Session')} />

        {/* 07. AI-Assisted Development Section */}
        <AiDevelopmentSection />

        {/* 08. Industries We Serve & Technical Expertise */}
        <ExpertiseSection onSelectIndustry={handleSelectIndustry} />

        {/* 09. Our Work & Concept Demos */}
        <WorkSection
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenQuoteModal={() => handleOpenQuote('Portfolio Inspired Website')}
        />

        {/* 10. Structured Case Studies Section */}
        <CaseStudiesSection />

        {/* 11. Technology Stack Section */}
        <TechnologySection />

        {/* 12. Quality & Rigorous Testing Section */}
        <QualitySection />

        {/* 13. Website Launch & Ongoing Support Section */}
        <LaunchSupportSection />

        {/* 14. Testimonials & Client Feedback Standard */}
        <TestimonialsSection />

        {/* 15. Mission & Vision Section */}
        <MissionVisionSection />

        {/* 16. Frequently Asked Questions Section */}
        <FaqSection onOpenQuoteModal={() => handleOpenQuote('FAQ Clarification')} />

        {/* 17. Contact Us & Interactive Inquiry Section */}
        <ContactSection />

        {/* 18. Final Call to Action Section */}
        <FinalCtaSection onOpenQuoteModal={() => handleOpenQuote('Start Website Project')} />
      </main>

      {/* 19. Global Footer */}
      <Footer
        onOpenPrivacyModal={() => setLegalModalType('privacy')}
        onOpenTermsModal={() => setLegalModalType('terms')}
      />

      {/* Interactive Project Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenQuoteWithProject={(pName) => handleOpenQuote(`Inquiry regarding ${pName}`)}
      />

      {/* Quick Discovery / Quote Modal */}
      <QuickQuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        preselectedTopic={selectedTopic}
      />

      {/* Legal & Compliance Modal */}
      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </div>
  );
}
