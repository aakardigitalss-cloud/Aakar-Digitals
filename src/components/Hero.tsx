import React from 'react';
import { ArrowRight, Play, CheckCircle2, ShieldCheck, Sparkles, HeartHandshake, Clock, Headphones } from 'lucide-react';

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
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center justify-center space-y-6 z-10 py-6 md:py-10">
          {/* Orange Eyebrow */}
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F]">
              DIGITAL SOLUTIONS FOR REAL GROWTH
            </span>
          </div>

          {/* Main Powerful Editorial Headline with Serif Contrast */}
          <div className="relative">
            <h1 className="text-[clamp(2.75rem,7.5vw,5.75rem)] font-extrabold font-heading text-[#111111] tracking-[-0.035em] leading-[1.02]">
              <span className="block font-heading font-extrabold">Give Your</span>
              <span className="block font-serif italic font-normal text-[clamp(3.25rem,8.5vw,6.75rem)] leading-[0.98] text-[#111111] my-1">
                Dreams a
              </span>
              <span className="block font-heading font-extrabold">
                New <span className="text-[#FF5A1F]">Form.</span>
              </span>
            </h1>
          </div>

          {/* Sub-headline / Agency Proposition with refined editorial readability */}
          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.68] max-w-2xl mx-auto">
            We design modern websites, web applications, and digital solutions that help
            businesses grow, connect, and create real impact. Based in Kataka, Odisha, serving
            clients worldwide.
          </p>

          {/* Primary & Secondary Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              id="hero-start-project-cta"
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm sm:text-base font-bold text-white bg-[#FF5A1F] hover:bg-[#e04a12] active:scale-[0.98] transition-all shadow-md hover:shadow-lg cursor-pointer group"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              id="hero-view-work-cta"
              onClick={scrollToWork}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold text-[#111111] hover:text-[#FF5A1F] bg-white border border-zinc-200/90 hover:border-zinc-300 transition-all shadow-2xs hover:shadow-xs cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-800">
                <Play className="w-3 h-3 fill-current ml-0.5" />
              </div>
              <span>View Our Work</span>
            </button>
          </div>

          {/* Clean Trust / Capability Points (No Fake Stats) */}
          <div className="pt-4 border-t border-zinc-200/80 flex flex-wrap items-center justify-center gap-y-2 gap-x-8 text-xs sm:text-sm font-semibold text-zinc-700">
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
