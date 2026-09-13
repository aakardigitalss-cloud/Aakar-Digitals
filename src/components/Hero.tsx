import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Laptop, Layers, Zap, Smartphone, Play } from 'lucide-react';
import { BRAND_DATA } from '../data/content';
import { Logo } from './Logo';

interface HeroProps {
  onOpenQuoteModal: () => void;
  onOpenVideoModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal, onOpenVideoModal }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 overflow-hidden bg-[#FAF9F6]"
    >
      {/* Subtle Warm Amber / Peach Ambient Glows */}
      <div className="absolute top-10 right-10 -z-10 w-96 h-96 bg-[#FFF0E8] rounded-full blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 -z-10 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Core Value Proposition & Headings */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Supporting Positioning Label */}
            <div
              id="hero-positioning-pill"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF0E8] border border-orange-200/70 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold tracking-wider text-[#FF5A1F] uppercase">
                {BRAND_DATA.subTagline}
              </span>
            </div>

            {/* Selected Hero Headline */}
            <h1
              id="hero-main-headline"
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#111111] tracking-tight leading-[1.12] mb-4"
            >
              From Idea to a{' '}
              <span className="relative inline-block text-[#FF5A1F]">
                Website That Works.
                <svg
                  className="absolute -bottom-1.5 left-0 w-full h-2 text-[#FF5A1F]/30"
                  viewBox="0 0 200 8"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M1 5.5C50 2 150 2 199 5.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Brand Tagline Callout */}
            <p
              id="hero-tagline-quote"
              className="text-base sm:text-lg font-medium text-zinc-800 tracking-wide mb-5 flex items-center gap-2"
            >
              <span className="text-[#FF5A1F] font-bold">“</span>
              <span className="italic font-semibold text-zinc-900">{BRAND_DATA.tagline}</span>
              <span className="text-[#FF5A1F] font-bold">”</span>
              <span className="text-xs px-2.5 py-0.5 rounded-md bg-zinc-200/70 text-zinc-700 font-medium">
                {BRAND_DATA.location}
              </span>
            </p>

            {/* Hero Description Verbatim from PDF */}
            <p
              id="hero-description"
              className="text-base sm:text-lg text-[#6B6B6B] leading-relaxed max-w-2xl mb-8"
            >
              Aakar Digital is a web development agency that designs, builds, and supports
              professional websites for businesses around the world. We work with startups,
              growing companies, and established brands that want a website built around their
              real goals, not just a template. Every project moves through a clear process, from
              strategy to design, development, testing, and launch, so you always know what stage
              your website is at.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
              <button
                id="hero-primary-cta"
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-[#FF5A1F] hover:bg-[#E04A12] active:scale-[0.98] transition-all shadow-md hover:shadow-lg cursor-pointer group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                id="hero-secondary-quote-cta"
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-[#111111] bg-white border border-zinc-300 hover:border-[#FF5A1F] hover:bg-orange-50/40 transition-all shadow-2xs"
              >
                <span>Get a Quote</span>
              </a>

              <a
                id="hero-process-anchor-cta"
                href="#process"
                className="hidden xl:inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-[#FF5A1F] transition-colors py-2 px-3"
              >
                <span>See Our 10-Step Process ↓</span>
              </a>
            </div>

            {/* Honest Trust Badges (No fake stats, 100% truthful & high craft) */}
            <div
              id="hero-trust-indicators"
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-200/90 w-full max-w-xl"
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#111111]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Custom Built</span>
                </div>
                <span className="text-xs text-[#6B6B6B] mt-0.5">Built for your real goals</span>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#111111]">
                  <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Human Verified</span>
                </div>
                <span className="text-xs text-[#6B6B6B] mt-0.5">Tested before every launch</span>
              </div>

              <div className="flex flex-col col-span-2 sm:col-span-1">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#111111]">
                  <Layers className="w-4 h-4 text-[#FF5A1F]" />
                  <span>Clear Stages</span>
                </div>
                <span className="text-xs text-[#6B6B6B] mt-0.5">10-step predictable delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Realistic Device Mockup Inspired by Reference */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Ambient Backlight Behind Device */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FF5A1F]/20 via-orange-100/30 to-amber-100/20 rounded-3xl blur-2xl -rotate-2 scale-95" />

            {/* Main Laptop / Device Frame */}
            <div
              id="hero-laptop-mockup-container"
              className="relative w-full max-w-lg bg-zinc-900 rounded-2xl p-2.5 shadow-2xl border border-zinc-800 ring-1 ring-white/10"
            >
              {/* Laptop Camera & Top Bezel */}
              <div className="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800/80 mb-1">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-zinc-800/90 text-[10px] text-zinc-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" />
                  <span>aakardigital.com</span>
                </div>
                <div className="w-10" />
              </div>

              {/* Laptop Screen Interface */}
              <div className="relative bg-[#FAF9F6] rounded-xl overflow-hidden shadow-inner p-5 flex flex-col justify-between min-h-[300px] sm:min-h-[340px] border border-zinc-200">
                {/* Mockup Header */}
                <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
                  <Logo size="sm" />
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-zinc-600 hidden sm:inline">
                      Live Preview
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#FF5A1F] font-bold text-[9px] uppercase tracking-wider">
                      V 2.0
                    </span>
                  </div>
                </div>

                {/* Mockup Body Content */}
                <div className="my-auto py-4 text-center flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF0E8] border border-orange-200 flex items-center justify-center mb-3 text-[#FF5A1F]">
                    <Zap className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-[#FF5A1F] uppercase mb-1">
                    Ideas • Design • Develop • Grow
                  </span>
                  <h3 className="text-xl font-black text-[#111111] tracking-tight leading-snug max-w-xs">
                    Transforming Ideas Into <span className="text-[#FF5A1F]">Digital Reality.</span>
                  </h3>
                  <p className="text-xs text-zinc-500 mt-2 max-w-xs">
                    Carefully planned, beautifully designed, and thoroughly tested websites.
                  </p>

                  <div className="flex items-center gap-2 mt-4">
                    <div className="px-3.5 py-1.5 rounded-full bg-[#FF5A1F] text-white text-[11px] font-bold shadow-xs">
                      Start a Project
                    </div>
                    <div className="px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-zinc-700 text-[11px] font-medium">
                      Our Process
                    </div>
                  </div>
                </div>

                {/* Mockup Bottom Pill */}
                <div className="flex items-center justify-between pt-3 border-t border-zinc-200 text-[10px] text-zinc-500 font-mono">
                  <span>Kataka, Odisha</span>
                  <span className="text-[#FF5A1F] font-semibold">100% Tested Quality</span>
                </div>
              </div>

              {/* Laptop Base Stand Simulation */}
              <div className="w-32 h-1.5 bg-zinc-700 rounded-b-md mx-auto mt-1" />
            </div>

            {/* Floating Subtle UI Badges (Abstract / interface elements, NO fake analytics) */}
            <div
              id="hero-floating-badge-1"
              className="absolute -top-4 -right-2 sm:-right-4 bg-white/95 backdrop-blur-sm border border-zinc-200/90 rounded-xl p-3 shadow-lg flex items-center gap-2.5 animate-bounce [animation-duration:4s]"
            >
              <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-[#FF5A1F]">
                <Smartphone className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-zinc-900">Responsive Design</span>
                <span className="text-[10px] text-zinc-500">Mobile • Tablet • Desktop</span>
              </div>
            </div>

            <div
              id="hero-floating-badge-2"
              className="absolute -bottom-6 -left-3 sm:-left-6 bg-white/95 backdrop-blur-sm border border-zinc-200/90 rounded-xl p-3.5 shadow-xl flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-zinc-900 flex items-center justify-center text-[#FF5A1F]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-zinc-900">Digital Experiences</span>
                <span className="text-[10px] text-zinc-500">Modern Websites • Real Growth</span>
              </div>
            </div>

            <div
              id="hero-floating-badge-3"
              className="hidden sm:flex absolute top-1/2 -translate-y-1/2 -right-8 bg-zinc-900 text-white border border-zinc-700 rounded-xl p-2.5 shadow-xl flex-col gap-1 items-start max-w-[130px]"
            >
              <div className="flex items-center gap-1.5 text-[10px] text-[#FF5A1F] font-bold uppercase">
                <Zap className="w-3 h-3" />
                <span>Performance</span>
              </div>
              <span className="text-[11px] font-medium leading-tight text-zinc-200">
                Speed & SEO Foundations
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tech & Modern Workflow Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 pt-8 border-t border-zinc-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Modern Tech & Quality Standards
          </span>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-5 text-xs font-semibold text-zinc-600">
            <span className="flex items-center gap-1.5 hover:text-[#FF5A1F] transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" /> React & Next.js
            </span>
            <span className="flex items-center gap-1.5 hover:text-[#FF5A1F] transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" /> TypeScript & Tailwind
            </span>
            <span className="flex items-center gap-1.5 hover:text-[#FF5A1F] transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" /> Figma UI Systems
            </span>
            <span className="flex items-center gap-1.5 hover:text-[#FF5A1F] transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" /> Google AI Studio
            </span>
            <span className="flex items-center gap-1.5 hover:text-[#FF5A1F] transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F]" /> Antigravity Workflow
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
