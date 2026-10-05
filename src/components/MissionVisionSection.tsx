import React from 'react';
import { Target, Compass, Sparkles } from 'lucide-react';

export const MissionVisionSection: React.FC = () => {
  return (
    <section id="mission-vision" className="section mission-vision" aria-labelledby="mv-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              OUR GUIDING PURPOSE
            </span>
          </div>

          <h2 id="mv-title" className="display section-head__title">
            MISSION & <br />
            <span className="accent">VISION.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Building digital foundations that stand the test of time through clarity, craft, and
            steadfast responsibility.
          </p>
        </div>

        {/* 2-Card Split Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission Card */}
          <div className="card p-7 sm:p-10 flex flex-col justify-between hover:shadow-lift transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-2xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center">
                  <Target className="w-6 h-6 stroke-[2.2]" />
                </span>
                <span className="glass-chip text-xs font-bold text-[#4a2372]">
                  Our Daily Mission
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#17111f] mb-4 tracking-tight">
                To Give Ideas A Clear, Reliable Digital Form.
              </h3>

              <p className="text-base text-[#463f52] leading-relaxed mb-6 font-normal">
                To empower ambitious businesses with digital experiences, websites, and applications
                that are meticulously architected, effortlessly usable, and strictly aligned with real
                commercial growth.
              </p>
            </div>

            <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between text-xs font-bold text-[#776f85] uppercase">
              <span>Purposeful Execution</span>
              <span>Devotion to Craft</span>
            </div>
          </div>

          {/* Vision Card */}
          <div className="card card--dark p-7 sm:p-10 flex flex-col justify-between hover:shadow-lift transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 rounded-2xl bg-white/10 text-[#fdb52b] grid place-items-center">
                  <Compass className="w-6 h-6 stroke-[2.2]" />
                </span>
                <span className="glass-chip text-xs font-bold text-white">
                  Long-Term Vision
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black uppercase text-white mb-4 tracking-tight">
                To Be Odisha's Most Trusted Digital Engineering Studio.
              </h3>

              <p className="text-base text-white/80 leading-relaxed mb-6 font-normal">
                To establish a global standard for digital development originating from Kataka,
                Odisha — celebrated for uncompromised engineering quality, transparent client
                relationships, and lasting commercial success.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#fdb52b] uppercase">
              <span>Rooted in Odisha</span>
              <span>Built for the World</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
