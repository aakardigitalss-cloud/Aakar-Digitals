import React from 'react';
import { ArrowRight, Code, Database, Sparkles, Heart, Zap, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_DATA } from '../data/content';
import { MagneticButton, useMagneticMotion } from './ui/MotionPrimitives';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const startCtaMagnetic = useMagneticMotion(9, 1.5);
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
        {/* 12-Column Hero Bento Grid with clear focal prominence on the primary message */}
        <div className="hero__grid items-stretch">
          {/* Main Hero Card (Dominant Visual Anchor) */}
          <div className="hero__main card p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
            <div>
              {/* Eyebrow badge: Sentence case, no long all-caps (Fix Issue 5) */}
              <div className="eyebrow flex items-center gap-2 mb-6">
                <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
                <span className="brick brick--yellow w-2.5 h-2.5 rounded-full" />
                <span className="font-bold tracking-wide text-[#4a2372] text-xs">
                  Digital Solutions for Real Growth · Kataka, Odisha
                </span>
              </div>

              {/* H1 Headline with explicit whitespace to prevent word-merging (Fix Issue 16) */}
              <h1 id="hero-title" className="hero__title display">
                <span>GIVE YOUR </span>
                <br />
                <span>DREAMS A </span>
                <br />
                <span className="accent">
                  NEW FORM.{' '}
                  <i className="hero__brick-dot brick brick--yellow inline-block ml-1 w-3.5 h-3.5 rounded-full" />
                </span>
              </h1>

              {/* Hero Subtitle */}
              <p className="hero__desc text-[#463f52] text-base sm:text-lg font-normal max-w-2xl leading-relaxed mt-6">
                We design modern websites, web applications, and digital solutions that help
                businesses grow, connect, and create real impact. Based in Kataka, Odisha, serving
                clients worldwide.
              </p>

              {/* Dual Action Buttons with Magnetic Cursor Parallax */}
              <div className="hero__actions flex flex-wrap items-center gap-3.5 mt-8">
                <motion.button
                  ref={startCtaMagnetic.ref}
                  data-magnetic-managed="true"
                  style={{ x: startCtaMagnetic.btnX, y: startCtaMagnetic.btnY }}
                  onPointerMove={startCtaMagnetic.onPointerMove}
                  onPointerLeave={startCtaMagnetic.onPointerLeave}
                  whileTap={{ scale: 0.97 }}
                  id="hero-start-project-cta"
                  onClick={onOpenQuoteModal}
                  className="btn btn--primary"
                >
                  <motion.span style={{ x: startCtaMagnetic.innerX, y: startCtaMagnetic.innerY }}>
                    Start a Project
                  </motion.span>
                  <motion.span
                    style={{ x: startCtaMagnetic.innerX, y: startCtaMagnetic.innerY }}
                    className="arrow-swap"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </motion.button>

                <MagneticButton
                  id="hero-explore-services-cta"
                  onClick={scrollToServices}
                  className="btn btn--ghost"
                  strength={7}
                >
                  <span>Explore Services</span>
                </MagneticButton>
              </div>
            </div>

            {/* Supporting Value Tags: Readable font size text-sm (Fix Issue 6) */}
            <div className="hero__supporting flex flex-wrap items-center gap-3 mt-10 pt-6 border-t border-[#4a2372]/10 text-sm font-semibold text-[#463f52]">
              <span>Web Apps</span>
              <span aria-hidden="true" className="text-[#776f85]">·</span>
              <span>UI/UX Architecture</span>
              <span aria-hidden="true" className="text-[#776f85]">·</span>
              <span>AI-Assisted Workflow</span>
              <span aria-hidden="true" className="text-[#776f85]">·</span>
              <span>Production Performance</span>
            </div>
          </div>

          {/* Performance Card: Softened contrast to prevent competing with H1 (Fix Issue 17) */}
          <div
            onClick={scrollToServices}
            className="hero__perf card p-6 sm:p-8 flex flex-col justify-between cursor-pointer group hover:shadow-lift transition-all"
            role="button"
            tabIndex={0}
            aria-label="View Performance and Custom Development Services"
          >
            <div className="hcard__top flex items-center justify-between">
              <span className="glass-chip flex items-center gap-2">
                <span className="hero__live" aria-hidden="true" />
                <span className="text-xs font-bold text-[#17111f]">Production Ready</span>
              </span>
              <span className="arrow-swap" aria-hidden="true">
                <ArrowRight className="w-4 h-4" />
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>

            <div className="mt-auto pt-6">
              <ul className="hero__perf-tags flex flex-wrap gap-2 mb-3">
                <li className="glass-chip text-xs">React & Next.js</li>
                <li className="glass-chip text-xs">TypeScript</li>
                <li className="glass-chip text-xs">Cloud Scale</li>
              </ul>
              {/* Natural Title Case, No All-Caps (Fix Issue 7) */}
              <h2 className="text-xl sm:text-2xl font-bold text-[#17111f] leading-snug">
                Websites built <br />to perform.
              </h2>
              <p className="text-sm text-[#463f52] mt-1.5">
                Clean architecture, high speed, and real commercial impact.
              </p>
            </div>
          </div>

          {/* Lead / Method Flow Card */}
          <div
            onClick={scrollToProcess}
            className="hero__lead card p-6 sm:p-7 flex flex-col justify-between cursor-pointer group"
            role="button"
            tabIndex={0}
            aria-label="View Aakar 10-Step Process"
          >
            <div>
              <span className="kicker text-xs font-bold tracking-wider text-[#4a2372]">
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
            </div>

            <div>
              <h3 className="text-lg font-bold text-[#17111f]">
                Idea to Reality
              </h3>
              <p className="text-xs text-[#776f85] mt-0.5">
                From Kataka, Odisha to global production.
              </p>
            </div>
          </div>

          {/* Growth Card with curved SVG path */}
          <div
            onClick={scrollToPricing}
            className="hero__growth card card--yellow cursor-pointer group relative p-6 flex flex-col justify-end"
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
            <span className="growth__label text-xl sm:text-2xl font-black text-[#2A1245]">
              GROWTH
            </span>
          </div>

          {/* Interactive Mini-Browser Mockup Card */}
          <div
            onClick={scrollToServices}
            className="hero__web card p-6 cursor-pointer group flex flex-col justify-between"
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
              <h3 className="text-lg font-bold text-[#17111f]">
                Modern Websites
              </h3>
              <p className="text-xs text-[#776f85]">
                Fast. Responsive. Conversion-focused.
              </p>
            </div>
          </div>

          {/* Digital Experiences / Social Stack Card */}
          <div
            onClick={scrollToServices}
            className="hero__social card card--tint-pink p-6 cursor-pointer group flex flex-col justify-between"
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
                <h3 className="text-lg font-bold text-[#17111f]">
                  Digital Experiences
                </h3>
                <p className="text-xs text-[#776f85]">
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
            onClick={scrollToProcess}
            className="hero__auto card card--tint-cyan p-6 cursor-pointer group flex flex-col justify-between"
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
              <h3 className="text-lg font-bold text-[#17111f]">
                AI-Assisted Workflow
              </h3>
              <p className="text-xs text-[#776f85]">
                Rapid prototypes with human polish.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
