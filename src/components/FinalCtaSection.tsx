import React from 'react';
import { ArrowRight, Clock, ShieldCheck, CheckCircle2, Eye } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenQuoteModal: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenQuoteModal }) => {
  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden">
      {/* Warm ambient studio lighting in background */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] bg-[#FF5A1F]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-3">
          START YOUR DIGITAL JOURNEY
        </span>

        {/* Section 22 Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-heading text-white tracking-[-0.035em] leading-[1.08] mb-4">
          Have an{' '}
          <span className="font-serif italic font-normal text-4xl sm:text-6xl md:text-7xl tracking-tight text-white">
            idea?
          </span>{' '}
          <br />
          Let's give it <span className="text-[#FF5A1F] font-heading font-extrabold">form.</span>
        </h2>

        {/* Section 22 Supporting Copy */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-sans font-normal leading-[1.65] max-w-xl mx-auto mb-10">
          Tell us what you're building. We'll help turn the idea into a clear, functional digital experience.
        </p>

        {/* CTAs (Section 22: Start a Project & Explore Our Work) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenQuoteModal}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF5A1F] hover:bg-[#e04a12] text-white text-sm sm:text-base font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={scrollToWork}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 text-sm sm:text-base font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-orange-400" />
            <span>Explore Our Work</span>
          </button>
        </div>

        {/* Three Trust Footers */}
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs font-semibold text-zinc-400">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>Quick 24h Response</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>Free Scope Consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>Clear Transparent Pricing</span>
          </div>
        </div>
      </div>
    </section>
  );
};
