import React from 'react';
import { Target, Compass, Sparkles, CheckCircle2 } from 'lucide-react';

export const MissionVisionSection: React.FC = () => {
  return (
    <section id="mission-vision" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-zinc-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0E8] text-[#FF5A1F] text-xs font-mono font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Guiding Principles</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12] mb-4">
            <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1.5">
              Mission
            </span>{' '}
            & <span className="text-[#FF5A1F] font-heading font-extrabold">Vision.</span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 font-sans font-normal leading-[1.65]">
            The enduring principles that guide every client interaction, project roadmap, and line
            of code at Aakar Digital.
          </p>
        </div>

        {/* 2 Balanced Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center mb-6">
                <Target className="w-6 h-6" />
              </div>

              <span className="text-xs font-mono font-bold text-[#FF5A1F] uppercase tracking-wider block mb-2">
                Purpose
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mb-5">
                Our Mission
              </h3>

              <p className="text-base text-zinc-700 leading-relaxed mb-6 font-normal">
                Our mission is to help businesses build a strong digital presence through websites
                that are{' '}
                <strong className="text-zinc-950 font-bold">
                  well designed, fully functional, and genuinely useful
                </strong>
                . We aim to make professional web development accessible to businesses of all sizes
                by combining modern technology with careful, human-led quality control, so every
                client receives a website they can rely on.
              </p>
            </div>

            <div className="pt-6 border-t border-zinc-100 flex flex-wrap gap-2 text-xs font-semibold text-zinc-600">
              <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-zinc-200">
                Well Designed
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-zinc-200">
                Fully Functional
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-zinc-200">
                Genuinely Useful
              </span>
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-zinc-200/90 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 text-[#FF5A1F] flex items-center justify-center mb-6">
                <Compass className="w-6 h-6" />
              </div>

              <span className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider block mb-2">
                Long-Term Horizon
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mb-5">
                Our Vision
              </h3>

              <p className="text-base text-zinc-700 leading-relaxed mb-6 font-normal">
                Our vision is to grow into a trusted web development partner for businesses around the
                world, known for a{' '}
                <strong className="text-zinc-950 font-bold">
                  clear process, dependable delivery
                </strong>
                , and websites that genuinely support the goals of the people we build them for.
              </p>
            </div>

            <div className="pt-6 border-t border-zinc-100 flex flex-wrap gap-2 text-xs font-semibold text-zinc-600">
              <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-zinc-200">
                Clear Process
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-zinc-200">
                Dependable Delivery
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-zinc-200">
                Real Business Support
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
