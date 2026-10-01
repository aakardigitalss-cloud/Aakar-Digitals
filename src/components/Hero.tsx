import React from 'react';
import { ArrowRight, Play, CheckCircle2, ShieldCheck, Sparkles, Layers, Cpu, HeartHandshake, Clock, Headphones } from 'lucide-react';
import heroLaptopImage from '../assets/images/aakar_hero_laptop_1789285389637.jpg';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24 bg-[#FAF9F6] overflow-hidden border-b border-zinc-200/80"
    >
      {/* Subtle warm ambient lighting glow in the background */}
      <div className="absolute top-12 right-1/4 w-96 h-96 bg-[#FFF0E8] rounded-full blur-3xl -z-10 opacity-70 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-orange-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[70vh] lg:min-h-[78vh]">
          {/* LEFT: Editorial Brand Messaging & Conversion Triggers */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 z-10">
            {/* Orange Eyebrow */}
            <div className="inline-flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F]">
                DIGITAL SOLUTIONS FOR REAL GROWTH
              </span>
            </div>

            {/* Main Powerful Editorial Headline */}
            <div className="relative">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-extrabold text-[#111111] tracking-[-0.035em] leading-[1.04]">
                Give Your <br />
                Dreams a <br />
                <span className="text-[#FF5A1F]">New Form.</span>
              </h1>

              {/* Editorial script accent (as seen in reference design) */}
              <div className="hidden sm:block absolute -top-4 right-6 lg:-right-4 rotate-3 text-right">
                <span className="font-serif italic text-lg sm:text-xl text-[#111111] font-semibold tracking-wide block leading-tight">
                  Ideas <br />
                  Shape <br />
                  <span className="text-[#FF5A1F]">Tomorrows.</span>
                </span>
                <svg
                  className="w-12 h-10 text-[#FF5A1F] ml-auto -mt-1 -rotate-12"
                  viewBox="0 0 50 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M 40 5 Q 25 35 8 28" />
                  <path d="M 12 34 L 8 28 L 16 26" />
                </svg>
              </div>
            </div>

            {/* Sub-headline / Agency Proposition with refined editorial readability */}
            <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-normal leading-[1.68] max-w-xl">
              We design modern websites, web applications, and digital solutions that help
              businesses grow, connect, and create real impact. Based in Kataka, Odisha, serving
              clients worldwide.
            </p>

            {/* Primary & Secondary Call to Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                id="hero-start-project-cta"
                onClick={onOpenQuoteModal}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-[#FF5A1F] hover:bg-[#e04a12] active:scale-[0.98] transition-all shadow-md hover:shadow-lg cursor-pointer group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-view-work-cta"
                onClick={scrollToWork}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm sm:text-base font-bold text-[#111111] hover:text-[#FF5A1F] bg-white border border-zinc-200/90 hover:border-zinc-300 transition-all shadow-2xs hover:shadow-xs cursor-pointer"
              >
                <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-800">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>View Our Work</span>
              </button>
            </div>

            {/* Clean Trust / Capability Points (No Fake Stats) */}
            <div className="pt-4 border-t border-zinc-200/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm font-semibold text-zinc-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FF5A1F]" />
                <span>Custom Built</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
                <span>Human Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF5A1F]" />
                <span>Clear Process</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Large Premium Visual (Modern Laptop in Workspace Studio) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* The Main Realistic Laptop Photo */}
            <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/90 group">
              <img
                src={heroLaptopImage}
                alt="Aakar Digital Modern Web Development on Laptop in Creative Studio"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />

              {/* Subtle gradient vignette to blend cleanly with warm ivory */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* Overlay Label on bottom of image */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs backdrop-blur-md bg-black/40 px-4 py-2.5 rounded-xl border border-white/10">
                <span className="font-semibold tracking-wide">
                  Aakar Digital Studio Showcase
                </span>
                <span className="font-mono text-[11px] text-orange-300">
                  Kataka, Odisha
                </span>
              </div>
            </div>

            {/* Three Floating Interface Callouts (as in reference design) */}
            <div className="absolute -left-3 sm:-left-6 top-6 sm:top-12 z-20 flex flex-col gap-2.5">
              <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-zinc-200/90 flex items-center gap-2.5 text-xs font-bold text-zinc-900">
                <div className="w-6 h-6 rounded-lg bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span>Modern Design.</span>
              </div>

              <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-zinc-200/90 flex items-center gap-2.5 text-xs font-bold text-zinc-900">
                <div className="w-6 h-6 rounded-lg bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <span>Better Experience.</span>
              </div>

              <div className="bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-lg border border-zinc-200/90 flex items-center gap-2.5 text-xs font-bold text-zinc-900">
                <div className="w-6 h-6 rounded-lg bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span>Real Growth.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits Directly Under Hero (as in reference image) */}
        <div className="mt-14 sm:mt-16 pt-10 border-t border-zinc-200/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl p-5 border border-zinc-200/80 shadow-2xs flex items-center gap-4 hover:border-orange-300 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900">Creative Solutions</h4>
                <span className="text-[11px] text-zinc-500">Built for your identity</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-zinc-200/80 shadow-2xs flex items-center gap-4 hover:border-orange-300 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900">Client Focused</h4>
                <span className="text-[11px] text-zinc-500">Your goals come first</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-zinc-200/80 shadow-2xs flex items-center gap-4 hover:border-orange-300 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900">On-Time Delivery</h4>
                <span className="text-[11px] text-zinc-500">Milestone accountability</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-zinc-200/80 shadow-2xs flex items-center gap-4 hover:border-orange-300 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-zinc-900">Ongoing Support</h4>
                <span className="text-[11px] text-zinc-500">With you after launch</span>
              </div>
            </div>
          </div>

          {/* Clean Capability Typographic Strip */}
          <div className="mt-8 py-3 px-4 rounded-xl bg-[#FAF9F6] border border-zinc-200/60 overflow-x-auto text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-widest flex items-center justify-between gap-6 whitespace-nowrap">
            <span>CUSTOM DEVELOPMENT</span>
            <span className="text-[#FF5A1F]">•</span>
            <span>RESPONSIVE DESIGN</span>
            <span className="text-[#FF5A1F]">•</span>
            <span>BUSINESS FUNCTIONALITY</span>
            <span className="text-[#FF5A1F]">•</span>
            <span>TESTED BEFORE LAUNCH</span>
            <span className="text-[#FF5A1F]">•</span>
            <span>SEO FOUNDATIONS</span>
            <span className="text-[#FF5A1F]">•</span>
            <span>POST-LAUNCH SUPPORT</span>
          </div>
        </div>
      </div>
    </section>
  );
};
