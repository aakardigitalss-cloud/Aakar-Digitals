import React from 'react';
import { ArrowRight, Eye, Sparkles, MessageSquare, CheckCircle2 } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface FinalCtaSectionProps {
  onOpenQuoteModal: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenQuoteModal }) => {
  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const cleanWhatsApp = BRAND_DATA.contact.whatsapp.replace(/\D/g, '');

  return (
    <section className="section py-20 md:py-28 relative overflow-hidden">
      <div className="container">
        {/* LeadBricks Deep Night CTA Card */}
        <div className="card card--night p-8 sm:p-14 md:p-16 relative overflow-hidden text-center shadow-2xl border border-white/10">
          {/* Ambient Purple/Gold Shine */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#6e3fa8]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#fdb52b]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Eyebrow */}
            <div className="eyebrow eyebrow--dark inline-flex items-center gap-2 mb-4">
              <span className="brick brick--yellow w-2 h-2 rounded-xs" />
              <span className="font-bold tracking-widest text-[#fdb52b] text-xs uppercase">
                START YOUR DIGITAL JOURNEY
              </span>
            </div>

            {/* Giant Display Headline */}
            <h2 className="display text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase leading-[1.05] mb-6">
              HAVE AN IDEA? <br />
              LET'S GIVE IT <span className="text-[#fdb52b]">FORM.</span>
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-white/80 font-medium max-w-xl mx-auto mb-10 leading-relaxed">
              Tell us what you're building. We'll help turn the idea into a clear, functional digital
              experience that drives real results.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="btn btn--primary py-4 px-8 text-base shadow-xl group w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <span className="arrow-swap" aria-hidden="true">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                onClick={scrollToWork}
                className="btn btn--glass-dark py-4 px-7 text-base text-white border border-white/20 hover:border-white/40 w-full sm:w-auto"
              >
                <Eye className="w-4 h-4 mr-1 text-[#fdb52b]" />
                <span>Explore Our Work</span>
              </button>
            </div>

            {/* Trust Footer Indicators */}
            <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-y-2 gap-x-8 text-xs font-bold text-white/70 uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fdb52b]" />
                <span>Kataka, Odisha Studio</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fdb52b]" />
                <span>Serving Clients Internationally</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#fdb52b]" />
                <span>Production-Grade Quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
