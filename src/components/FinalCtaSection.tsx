import React from 'react';
import { ArrowRight, MessageSquare, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface FinalCtaSectionProps {
  onOpenQuoteModal: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section className="py-20 md:py-28 bg-[#111111] text-white relative overflow-hidden">
      {/* Warm ambient studio lighting in background */}
      <div className="absolute top-1/2 right-1/4 w-[450px] h-[450px] bg-[#FF5A1F]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-3">
          READY TO BRING YOUR IDEA TO LIFE?
        </span>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-[-0.035em] leading-[1.08] mb-4">
          Let's Build Something <br />
          <span className="text-[#FF5A1F]">Amazing Together.</span>
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-normal leading-[1.65] max-w-xl mx-auto mb-10">
          Your ideas. Our expertise. A better tomorrow.
        </p>

        {/* Buttons (matching reference design) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenQuoteModal}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF5A1F] hover:bg-[#e04a12] text-white text-sm sm:text-base font-bold shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer group"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <a
            href="https://wa.me/917008000000?text=Hello%20Aakar%20Digital,%20I'd%20like%20to%20discuss%20a%20website%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 text-sm sm:text-base font-semibold transition-all flex items-center justify-center gap-2.5"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Three Trust Footers (matches reference design) */}
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs font-semibold text-zinc-400">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>Quick Response</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>Free Consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF5A1F]" />
            <span>No Obligation</span>
          </div>
        </div>
      </div>
    </section>
  );
};
