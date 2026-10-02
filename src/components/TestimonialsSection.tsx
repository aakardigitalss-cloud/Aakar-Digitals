import React from 'react';
import { Quote, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Section Header */}
        <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
          CLIENT FEEDBACK POLICY
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-3">
          Earned Trust.{' '}
          <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1">
            Real
          </span>
          <span className="text-[#FF5A1F] font-heading font-extrabold">Feedback.</span>
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65] mb-12">
          We believe trust is earned through actual delivery and working software, not fabricated reviews.
        </p>

        {/* Large Tasteful Editorial Placeholder Card (Section 20) */}
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-zinc-200/90 shadow-2xs relative">
          <div className="text-[#FF5A1F] mb-6 flex justify-center">
            <Quote className="w-12 h-12 rotate-180 opacity-90" />
          </div>

          <p className="text-2xl sm:text-3xl font-serif italic text-[#111111] leading-relaxed max-w-2xl mx-auto mb-6 font-normal">
            “Client testimonials will appear here as Aakar completes and launches its first projects.”
          </p>

          <p className="text-xs sm:text-sm text-zinc-500 font-sans max-w-lg mx-auto leading-relaxed">
            As a growing agency, Aakar Digital never publishes invented testimonials, simulated 5-star badges,
            or placeholder logos disguised as enterprise clients. Real client reviews will be published
            here transparently as projects launch.
          </p>

          <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center justify-center gap-2 text-xs font-semibold text-zinc-700">
            <ShieldCheck className="w-4 h-4 text-[#FF5A1F]" />
            <span>Aakar Digital Transparency & Client Verification Standard</span>
          </div>
        </div>
      </div>
    </section>
  );
};
