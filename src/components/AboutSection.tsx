import React from 'react';
import { ArrowRight, Globe, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import teamStudioImage from '../assets/images/aakar_team_studio_1789285405792.jpg';

interface AboutSectionProps {
  onOpenQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Editorial Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Large Typography & Story from Word Document */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-[#FF5A1F] block mb-2">
                ABOUT AAKAR DIGITAL
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[#111111] tracking-[-0.03em] leading-[1.12]">
                Giving Your Ideas a <br />
                <span className="font-serif italic font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-tight text-[#111111] mr-1.5">
                  Digital
                </span>
                <span className="text-[#FF5A1F] font-heading font-extrabold">Form.</span>
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-zinc-600 font-sans font-normal leading-[1.75]">
              <p>
                The word <strong className="text-zinc-950 font-semibold">“Aakar”</strong> means form,
                shape, or appearance. That is exactly what we do: we take a business idea and give
                it a clear, professional, working digital form.
              </p>
              <p>
                Aakar is a young, growing digital agency. We design and develop modern websites,
                build web applications and practical business functionality, and focus on real
                commercial needs over empty trends. We combine human creativity with modern development
                tools to build digital solutions that work reliably.
              </p>
              <p>
                Based in <strong className="text-zinc-950 font-semibold">Kataka, Odisha, India</strong>,
                we work with businesses locally and with growing companies across the globe.
              </p>
            </div>

            {/* Subtle Editorial Cultural Brand-Origin Block (Section 6) */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-zinc-200/90 shadow-2xs space-y-2.5">
              <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-[#FF5A1F] uppercase block">
                Brand Origin & Devotion to Craft
              </span>
              <h3 className="font-serif italic text-2xl sm:text-3xl text-[#111111] leading-tight font-normal">
                Jagannath-inspired. <br className="hidden sm:inline" />
                Odisha-rooted. <br className="hidden sm:inline" />
                Digitally built.
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 font-sans leading-relaxed font-normal">
                Born in Odisha, Aakar carries the spirit of creating with purpose, clarity and devotion
                to craft. Our roots influence who we are, while our work is built for businesses wherever they are.
              </p>
            </div>

            {/* Three Working Principles from Brand Philosophy */}
            <div className="pt-2 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Understand & Give Form</h4>
                  <p className="text-xs text-zinc-600">
                    We understand your business first, then architect clean, modern frameworks around it.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Make It Work & Deliver Properly</h4>
                  <p className="text-xs text-zinc-600">
                    Responsive, fast, tested on real devices, with transparent communication throughout.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FFF0E8] text-[#FF5A1F] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">Stand Behind It</h4>
                  <p className="text-xs text-zinc-600">
                    Active post-launch support and ongoing maintenance to keep your site dependable.
                  </p>
                </div>
              </div>
            </div>

            {/* Origin & CTA */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm shadow-sm transition-all cursor-pointer"
              >
                <span>Work With Our Team</span>
                <ArrowRight className="w-4 h-4 text-[#FF5A1F]" />
              </button>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 bg-white px-3.5 py-2 rounded-full border border-zinc-200">
                <MapPin className="w-3.5 h-3.5 text-[#FF5A1F]" />
                <span>Kataka, Odisha, India</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Large Realistic Image of Creative Team / Studio */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/90 group">
              <img
                src={teamStudioImage}
                alt="Aakar Digital Creative Technology Team in Kataka Studio"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />

              {/* Bottom Editorial Caption */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-zinc-200/80 shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-zinc-900 block">
                      Aakar Digital Studio
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      Crafting digital experiences with precision & care
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#FF5A1F]">
                    Kataka • Odisha
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
