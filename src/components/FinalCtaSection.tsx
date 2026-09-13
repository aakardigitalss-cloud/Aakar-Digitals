import React from 'react';
import { Sparkles, ArrowRight, Mail, MessageSquare } from 'lucide-react';
import { BRAND_DATA } from '../data/content';

interface FinalCtaSectionProps {
  onOpenQuoteModal: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="py-20 md:py-28 bg-[#18181B] text-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF5A1F]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-[#FF5A1F] text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Start Your Digital Journey</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight mb-6">
          Give Your Dreams a <span className="text-[#FF5A1F]">New Form.</span>
        </h2>

        <p className="text-base sm:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Tell us about your business, and let's discuss what kind of website will actually help it
          grow. From discovery to post-launch support, we're with you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenQuoteModal}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF5A1F] hover:bg-[#e04a12] text-white text-base font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>Start Your Website Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <a
            href={`mailto:${BRAND_DATA.contact.email}`}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-base font-semibold transition-all flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4 text-[#FF5A1F]" />
            <span>Email us at {BRAND_DATA.contact.email}</span>
          </a>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6 text-xs text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Taking on select new projects
          </span>
          <span>•</span>
          <span>Free discovery assessment</span>
        </div>
      </div>
    </section>
  );
};
