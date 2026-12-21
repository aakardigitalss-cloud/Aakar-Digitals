import React from 'react';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { BRAND_DATA } from '../data/content';
import teamStudioImage from '../assets/images/aakar_team_studio_1789285405792.jpg';

interface AboutSectionProps {
  onOpenQuoteModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        {/* Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2.5 h-2.5 rounded-full" />
            <span className="font-bold tracking-wide text-[#4a2372] text-xs">
              About Aakar Digital
            </span>
          </div>

          <h2 id="about-title" className="display section-head__title">
            GIVING YOUR IDEAS A <br />
            <span className="accent">DIGITAL FORM.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-normal">
            The word <strong>“Aakar”</strong> means form, shape, or appearance. That is exactly what we
            do: we take a business idea and give it a clear, professional, working digital form.
          </p>
        </div>

        {/* Bento Grid for About */}
        <div className="bento gap-4 sm:gap-6">
          {/* Main Story & Agency Positioning (Col-span 7) */}
          <div className="card col-span-12 lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#efe8f8]/85 border border-[#4a2372]/20 backdrop-blur-md px-3 py-1.5 text-xs font-bold tracking-[0.06em] text-[#4a2372]">
                  Concept & Purpose
                </span>
                <span className="text-xs text-[#776f85]">·</span>
                <span className="text-xs text-[#776f85]">Kataka, Odisha</span>
              </div>

              {/* Natural Title Case without uppercase (Fix Issue 8) */}
              <h3 className="text-2xl sm:text-3xl font-bold text-[#17111f] tracking-tight mb-4">
                Built on Real Commercial Needs Over Empty Trends
              </h3>

              <div className="space-y-4 text-base text-[#463f52] leading-relaxed">
                <p>
                  Aakar is a young, growing digital agency. We design and develop modern websites,
                  build web applications and practical business functionality, and focus on real
                  commercial needs over empty trends. We combine human creativity with modern
                  development tools to build digital solutions that work reliably.
                </p>
                <p>
                  Based in <strong className="text-[#17111f]">Kataka, Odisha, India</strong>, we work
                  with businesses locally and with growing companies across the globe.
                </p>
              </div>
            </div>

            {/* 5 Philosophy Bricks Wall */}
            <div className="mt-8 pt-6 border-t border-[#4a2372]/10">
              <span className="kicker text-xs font-bold tracking-wider text-[#4a2372] block mb-3">
                The 5 Aakar Philosophy Pillars
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {BRAND_DATA.philosophy.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-white/70 border border-[#4a2372]/15 shadow-2xs flex items-center gap-2.5 hover:border-[#4a2372]/40 transition-colors"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#4a2372]/10 text-[#4a2372] font-bold text-xs grid place-items-center flex-shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[#17111f]">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cultural Heritage Card (Col-span 5 - Dark Night Theme) */}
          <div className="card card--dark col-span-12 lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#6e3fa8]/30 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="glass-chip text-xs font-bold text-white">Cultural Roots</span>
                <span className="brick brick--yellow w-2.5 h-2.5 rounded-full" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight mb-3">
                Jagannath-Inspired. <br />
                Odisha-Rooted. <br />
                <span className="text-[#fdb52b]">Digitally Built.</span>
              </h3>

              <p className="text-sm text-white/80 leading-relaxed mt-4">
                {BRAND_DATA.culturalOrigin.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#fdb52b]" />
                <span>Creating with purpose and devotion to craft</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#fdb52b]" />
                <span>Rooted in Odisha, engineered for the global web</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                <CheckCircle2 className="w-4 h-4 text-[#fdb52b]" />
                <span>100% transparent and reliable communication</span>
              </div>
            </div>
          </div>

          {/* Location & Studio Image Card (Col-span 6) */}
          <div className="card col-span-12 md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="kicker text-xs font-bold tracking-wider text-[#4a2372] block mb-1">
                  Global Reach & Kataka Base
                </span>
                <h3 className="text-xl font-bold text-[#17111f]">
                  Kataka, Odisha, India
                </h3>
                <p className="text-xs text-[#776f85] mt-1">
                  Serving clients internationally with modern web standards.
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-[#4a2372]/10 text-[#4a2372] grid place-items-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
            </div>

            {/* Studio Photo */}
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-[#4a2372]/10 aspect-[16/9]">
              <img
                src={teamStudioImage}
                alt="Aakar Digital collaborative studio"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a1245]/70 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-bold text-white tracking-wide">
                  Devoted Craftsmanship • Built for Production
                </span>
              </div>
            </div>
          </div>

          {/* Fast Credentials & Action Card (Col-span 6) */}
          <div className="card card--tint-purple col-span-12 md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="kicker text-xs font-bold tracking-wider text-[#4a2372] block mb-1">
                Our Guarantee
              </span>
              {/* Natural Title Case H3 (Fix Issue 9) */}
              <h3 className="text-xl sm:text-2xl font-bold text-[#17111f] tracking-tight mb-3">
                Stand Behind What We Build
              </h3>
              <p className="text-sm text-[#463f52] leading-relaxed mb-6">
                Every project comes with responsive design verification, speed optimization, and
                continuous post-launch support. We believe a website should be an asset that grows with
                your business, not a one-time project forgotten after release.
              </p>

              {/* 3 Metric Pills with accessible text-xs (Fix Issue 1) */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-white/80 rounded-lg border border-[#4a2372]/15 shadow-2xs">
                  <span className="block text-xl font-bold text-[#4a2372] font-mono">100%</span>
                  <span className="text-xs font-bold text-[#776f85]">Handcrafted</span>
                </div>
                <div className="p-3 bg-white/80 rounded-lg border border-[#4a2372]/15 shadow-2xs">
                  <span className="block text-xl font-bold text-[#4a2372] font-mono">90+</span>
                  <span className="text-xs font-bold text-[#776f85]">Speed Score</span>
                </div>
                <div className="p-3 bg-white/80 rounded-lg border border-[#4a2372]/15 shadow-2xs">
                  <span className="block text-xl font-bold text-[#4a2372] font-mono">24/7</span>
                  <span className="text-xs font-bold text-[#776f85]">Support</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#4a2372]/10 flex items-center justify-between">
              <span className="text-xs font-bold text-[#463f52]">Ready to bring your idea to life?</span>
              <button
                onClick={onOpenQuoteModal}
                className="btn btn--primary btn--sm"
              >
                <span>Consult Our Team</span>
                <ArrowRight className="w-3.5 h-3.5 mr-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
