import React from 'react';
import { TrendingUp, ArrowRight, CheckCircle2, Sparkles, Building, Briefcase } from 'lucide-react';
import { CASE_STUDIES_DATA } from '../data/content';

export const CaseStudiesSection: React.FC = () => {
  return (
    <section id="case-studies" className="section case-studies" aria-labelledby="cases-title">
      <div className="container">
        {/* LeadBricks Section Header */}
        <div className="section-head section-head--center mb-12 sm:mb-16">
          <div className="eyebrow inline-flex items-center gap-2 mb-3">
            <span className="brick brick--purple w-2 h-2 rounded-xs" />
            <span className="font-bold tracking-widest text-[#4a2372] text-xs uppercase">
              PROVEN RESULTS & IMPACT
            </span>
          </div>

          <h2 id="cases-title" className="display section-head__title">
            STRUCTURED CASE <br />
            <span className="accent">STUDIES.</span>
          </h2>

          <p className="lead text-[#463f52] max-w-2xl mx-auto text-base sm:text-lg mt-4 leading-relaxed font-medium">
            Real commercial transformation: how we turn architectural challenges into measured
            business results.
          </p>
        </div>

        {/* Case Studies Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CASE_STUDIES_DATA.map((study, idx) => (
            <div
              key={study.id}
              className="card p-6 sm:p-8 flex flex-col justify-between hover:shadow-lift transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="glass-chip text-xs font-bold text-[#4a2372]">
                    {study.industry}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#776f85]">
                    Case 0{idx + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-black uppercase text-[#17111f] mb-2 tracking-tight">
                  {study.client}
                </h3>
                <p className="text-xs font-semibold text-[#776f85] uppercase tracking-wider mb-6">
                  Domain: {study.industry}
                </p>

                {/* Challenge & Solution */}
                <div className="space-y-4 mb-6">
                  <div className="p-4 rounded-xl bg-white border border-[#4a2372]/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#e3196f] block mb-1">
                      The Challenge:
                    </span>
                    <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#4a2372]/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4a2372] block mb-1">
                      Our Technical Solution:
                    </span>
                    <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed">
                      {study.solution}
                    </p>
                  </div>

                  {study.development && (
                    <div className="p-4 rounded-xl bg-white border border-[#4a2372]/10">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#18a7e6] block mb-1">
                        Development Highlights:
                      </span>
                      <p className="text-xs sm:text-sm text-[#463f52] leading-relaxed">
                        {study.development}
                      </p>
                    </div>
                  )}
                </div>

                {/* Outcome */}
                <div className="p-3.5 rounded-xl bg-[#4a2372]/5 border border-[#4a2372]/10 flex items-start gap-2.5 mb-4">
                  <TrendingUp className="w-5 h-5 text-[#4a2372] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4a2372] block mb-0.5">
                      Measured Outcome:
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-[#17111f]">
                      {study.outcome}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Badge footer */}
              <div className="pt-4 border-t border-[#4a2372]/10 flex items-center justify-between">
                <span className="text-xs text-[#776f85] font-semibold">
                  Aakar Digital Client Study
                </span>
                <span className="text-xs font-bold text-[#4a2372] uppercase flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#25d366]" />
                  <span>Production Verified</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
