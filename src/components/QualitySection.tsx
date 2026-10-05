import React from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { QUALITY_CHECKLIST } from '../data/content';

export const QualitySection: React.FC = () => {
  return (
    <section id="quality" className="section quality" aria-labelledby="quality-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              ZERO COMPROMISE STANDARDS
            </span>
          </div>

          <h2 id="quality-title" className="display section-head__title">
            RIGOROUS QUALITY & <br />
            <span className="accent">TESTING.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Every website delivered by Aakar Digital undergoes rigorous pre-launch verification
            across real mobile devices, modern browsers, and accessibility audits.
          </p>
        </div>

        {/* 6 QA Standards Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {QUALITY_CHECKLIST.map((item, idx) => (
            <div
              key={item.title}
              className="card p-6 sm:p-7 flex flex-col justify-between hover:border-[#4a2372]/30 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-9 h-9 rounded-xl bg-[#4a2372]/10 text-[#4a2372] grid place-items-center">
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <span className="glass-chip text-xs font-mono font-bold text-[#4a2372]">
                    CHECK 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-black uppercase text-[#17111f] mb-2 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed mb-6">
                  {item.detail}
                </p>
              </div>

              <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between">
                <span className="text-xs font-bold text-[#776f85] uppercase tracking-wider">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#25d366]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mandatory Pass</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
