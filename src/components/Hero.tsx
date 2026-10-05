import React from 'react';
import { ArrowRight, Code, Database, Sparkles, Heart, Zap, Globe, MessageSquare } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToPricing = () => {
    const el = document.getElementById('pricing');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProcess = () => {
    const el = document.getElementById('process');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero section pt-28 sm:pt-32 pb-16" aria-labelledby="hero-title">
      <div className="container">
        {/* LeadBricks 12-Column Hero Bento Grid */}
        <div className="hero__grid">
          {/* Main Hero Card */}
          <div className="hero__main card">
            {/* Eyebrow badge with decorative brick dots */}
            <div className="eyebrow flex items-center gap-2 mb-4">
              <span className="brick brick--purple w-2 h-2 rounded-xs" />
              <span className="brick brick--yellow w-2 h-2 rounded-xs" />
              <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
                DIGITAL SOLUTIONS FOR REAL GROWTH • KATAKA, ODISHA
              </span>
            </div>

            {/* Giant Geometric Display Headline matching LeadBricks */}
            <h1 id="hero-title" className="hero__title display">
              <span>GIVE YOUR</span>
              <br />
              <span>DREAMS A</span>
              <br />
              <span className="accent">
                NEW FORM.
                <i className="hero__brick-dot brick brick--yellow inline-block ml-2 w-3.5 h-3.5 rounded-xs" />
              </span>
            </h1>

            {/* Hero Subtitle & Narrative */}
            <div className="hero__foot mt-6">
              <p className="hero__desc text-[#463f52] text-base sm:text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                We design modern websites, web applications, and digital solutions that help
                businesses grow, connect, and create real impact. Based in Kataka, Odisha, serving
                clients worldwide.
              </p>

              {/* Dual Action Buttons */}
              <div className="hero__actions flex flex-wrap items-center gap-3.5 mt-6">
                <button
                  id="hero-start-project-cta"
                  onClick={onOpenQuoteModal}
                  className="btn btn--primary"
                >
                  <span>Start a Project</span>
                  <span className="arrow-swap" aria-hidden="true">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>

                <button
                  id="hero-explore-services-cta"
                  onClick={scrollToServices}
                  className="btn btn--ghost"
                >
                  <span>Explore Services</span>
                </button>
              </div>

              {/* Supporting Value Tags */}
              <div className="hero__supporting flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-[#4a2372]/10 text-xs font-bold text-[#776f85] uppercase tracking-wider">
                <span>Web Apps</span>
                <span aria-hidden="true">·</span>
                <span>UI/UX Architecture</span>
                <span aria-hidden="true">·</span>
                <span>AI-Assisted Workflow</span>
                <span aria-hidden="true">·</span>
                <span>Production Performance</span>
              </div>
            </div>
          </div>

          {/* Performance Marketing / Delivery Dark Card */}
          <div
            onClick={scrollToServices}
            className="hero__perf card card--dark cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="View Performance and Custom Development Services"
          >
            <div className="hcard__top flex items-center justify-between">
              <span className="glass-chip flex items-center gap-2">
                <span className="hero__live" aria-hidden="true" />
                <span className="text-xs font-bold tracking-wide">Production Ready</span>
              </span>
              <span className="arrow-swap arrow-swap--dark">
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </span>
            </div>

            <div className="mt-auto pt-6">
              <ul className="hero__perf-tags flex flex-wrap gap-2 mb-3">
                <li className="glass-chip text-xs">React & Next.js</li>
                <li className="glass-chip text-xs">TypeScript</li>
                <li className="glass-chip text-xs">Cloud Scale</li>
              </ul>
              <h2 className="hcard__title text-2xl font-black text-white">
                Websites built <br />to perform.
              </h2>
              <p className="hcard__text text-xs text-white/80 mt-1">
                Form, function and clean modern architecture working together.
              </p>
            </div>
          </div>

          {/* Lead / Method Flow Card */}
          <div
            onClick={scrollToProcess}
            className="hero__lead card cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="View Aakar 10-Step Process"
          >
            <span className="kicker text-xs font-bold tracking-widest text-[#4a2372] uppercase">
              Aakar Methodology
            </span>

            {/* Animated Flow Steps */}
            <div className="lead-flow my-4" aria-hidden="true">
              <span className="lead-flow__step" style={{ ['--w' as any]: '100%' }}>
                01. Idea
              </span>
              <span className="lead-flow__step" style={{ ['--w' as any]: '80%' }}>
                02. Form
              </span>
              <span className="lead-flow__step" style={{ ['--w' as any]: '64%' }}>
                03. Code
              </span>
              <span className="lead-flow__step lead-flow__step--end" style={{ ['--w' as any]: '48%' }}>
                04. Launch
              </span>
            </div>

            <div>
              <h2 className="hcard__title hcard__title--sm text-lg font-extrabold text-[#17111f]">
                Idea to Reality
              </h2>
              <p className="hcard__text text-xs text-[#776f85] mt-0.5">
                Clear milestones from Kataka, Odisha to global production.
              </p>
            </div>
          </div>

          {/* Growth Card with curved SVG path */}
          <div
            onClick={scrollToPricing}
            className="hero__growth card card--yellow cursor-pointer group relative"
            role="button"
            tabIndex={0}
            aria-label="View Pricing & Growth Packages"
          >
            <svg className="growth-line" viewBox="0 0 120 80" aria-hidden="true">
              <path d="M4 72 L34 50 L56 58 L86 26 L116 8" />
            </svg>
            <span className="growth__arrow" aria-hidden="true">
              <ArrowRight className="w-5 h-5 text-white stroke-[2.6]" />
            </span>
            <span className="growth__label text-2xl font-black uppercase text-[#2A1245]">
              GROWTH
            </span>
          </div>

          {/* Interactive Mini-Browser Mockup Card */}
          <div
            onClick={scrollToServices}
            className="hero__web card cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="View Modern Web Development"
          >
            <div className="mini-browser mb-4" aria-hidden="true">
              <div className="mini-browser__bar">
                <i /> <i /> <i />
              </div>
              <div className="mini-browser__body">
                <span className="mb-hero" />
                <span className="mb-line" />
                <span className="mb-line mb-line--short" />
                <span className="mb-btn" />
              </div>
            </div>
            <div>
              <h2 className="hcard__title hcard__title--sm text-lg font-extrabold text-[#17111f]">
                Modern Websites
              </h2>
              <p className="hcard__text text-xs text-[#776f85]">
                Fast. Responsive. Conversion-focused.
              </p>
            </div>
          </div>

          {/* Digital Experiences / Social Stack Card */}
          <div
            onClick={scrollToServices}
            className="hero__social card card--tint-pink cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="View Digital Experiences and UI/UX"
          >
            <div className="social-stack" aria-hidden="true">
              <span className="social-stack__post social-stack__post--1" />
              <span className="social-stack__post social-stack__post--2" />
              <span className="social-stack__post social-stack__post--3">
                <Heart className="social-stack__heart text-white fill-white" />
              </span>
            </div>
            <div className="hcard__row flex items-end justify-between mt-3">
              <div>
                <h2 className="hcard__title hcard__title--sm text-lg font-extrabold text-[#17111f]">
                  Digital Experiences
                </h2>
                <p className="hcard__text text-xs text-[#776f85]">
                  Interfaces people love to use.
                </p>
              </div>
              <span className="arrow-swap">
                <ArrowRight className="w-4 h-4 text-[#4a2372]" />
              </span>
            </div>
          </div>

          {/* AI-Assisted Workflow Card */}
          <div
            onClick={() => {
              const el = document.getElementById('ai-development');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hero__auto card card--tint-cyan cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="View AI-Assisted Development Workflow"
          >
            <div className="auto-flow" aria-hidden="true">
              <span className="auto-flow__node" title="Code Scaffolding">
                <Code className="w-5 h-5 text-[#4a2372]" />
              </span>
              <svg className="auto-flow__wire" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 H100" />
              </svg>
              <span className="auto-flow__node auto-flow__node--wa" title="Real-Time Connectivity">
                <Zap className="w-5 h-5 text-white" />
              </span>
              <svg className="auto-flow__wire" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 H100" />
              </svg>
              <span className="auto-flow__node" title="Scalable Deployment">
                <Database className="w-5 h-5 text-[#4a2372]" />
              </span>
            </div>
            <div className="mt-3">
              <h2 className="hcard__title hcard__title--sm text-lg font-extrabold text-[#17111f]">
                AI-Assisted Workflow
              </h2>
              <p className="hcard__text text-xs text-[#776f85]">
                Rapid prototypes accelerated by AI, perfected by humans.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
